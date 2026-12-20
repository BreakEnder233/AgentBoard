import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { createDshBridge, resolveSessionRunState } from '../lib/dsh-bridge.js';
import { createBridgeRouteHandler, createControlRouteHandlers } from '../lib/bridge-routes.js';
import { createBoardRegistrar } from '../lib/board-registrar.js';
import { createMcpStatusTracker } from '../lib/mcp-status.js';
import { createUiProxyHandler, rewriteIndexHtml } from '../lib/ui-proxy.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = path.resolve(__dirname, '..');

/**
 * 启动临时 HTTP 服务器并自动监听本机随机端口。
 * @param {(req: http.IncomingMessage, res: http.ServerResponse) => void} handler
 */
async function startServer(handler) {
  const server = http.createServer(handler);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  const baseUrl = `http://127.0.0.1:${addr.port}`;
  return {
    baseUrl,
    close: () => new Promise((resolve) => server.close(resolve)),
  };
}

function createMockDshContext() {
  let seq = 1;
  const sessions = new Map();
  const calls = {
    create: [],
    rename: [],
    prompt: [],
    cancel: [],
    archive: [],
    unarchive: [],
    modelSelect: [],
    resolveCallConfig: [],
  };

  const sessionController = {
    async modelCatalog() {
      return {
        groups: [
          {
            id: 'deepseek',
            models: [
              { id: 'deepseek-chat', name: 'DeepSeek Chat', description: '通用对话模型' },
              { id: 'deepseek-reasoner', name: 'DeepSeek Reasoner', description: '深度推理模型' },
            ],
          },
          {
            id: 'openai',
            models: [
              { id: 'gpt-5', name: 'GPT-5', description: 'Flagship' },
            ],
          },
        ],
      };
    },
    async create(args) {
      calls.create.push(args);
      const sessionId = `sess-${seq++}`;
      sessions.set(sessionId, {
        sessionId,
        title: '',
        running: true,
        cwd: args.cwd || '',
        archived: false,
        updatedAt: '2026-01-01T00:00:00.000Z',
      });
      return { sessionId };
    },
    async resolveAgent(sessionId) {
      return {
        agent: {
          model: {
            async select(pair) {
              calls.modelSelect.push({ sessionId, ...pair });
            },
          },
        },
      };
    },
    async rename({ sessionId, title }) {
      calls.rename.push({ sessionId, title });
      const item = sessions.get(sessionId);
      if (item) item.title = title;
    },
    async prompt(req) {
      calls.prompt.push(req);
    },
    async state({ sessionId }) {
      const item = sessions.get(sessionId);
      if (!item) {
        const err = new Error(`session/not-found: ${sessionId}`);
        err.code = 'session/not-found';
        throw err;
      }
      return {
        running: item.running,
        title: item.title,
        updatedAt: item.updatedAt,
      };
    },
    async cancel({ sessionId }) {
      calls.cancel.push(sessionId);
      const item = sessions.get(sessionId);
      if (item) item.running = false;
    },
    async list() {
      return Array.from(sessions.values()).map((s) => ({
        sessionId: s.sessionId,
        projections: { values: { title: s.title } },
      }));
    },
  };

  const workspaceRegistry = {
    async archiveSession(sessionId, opts) {
      calls.archive.push({ sessionId, opts });
      const item = sessions.get(sessionId);
      if (item) item.archived = true;
    },
    async unarchiveSession(sessionId) {
      calls.unarchive.push(sessionId);
      const item = sessions.get(sessionId);
      if (item) item.archived = false;
    },
  };

  const llm = {
    async resolveCallConfig(cfg) {
      calls.resolveCallConfig.push(cfg);
      return cfg;
    },
  };

  const services = { sessionController, workspaceRegistry, llm };
  const ctx = {
    get: (k) => services[k] ?? null,
    logger: { info() {}, warn() {}, error() {} },
  };

  return { ctx, sessions, calls };
}

test('bridge-routes: 鉴权拦截与全部 7 个桥接端点行为正确', async () => {
  const token = 'test-secret-token-123';
  const { ctx, sessions, calls } = createMockDshContext();
  const bridge = createDshBridge(ctx, { persist: false });
  const handler = createBridgeRouteHandler({
    bridge,
    authToken: token,
    getOrigin: () => 'http://127.0.0.1:3080',
  });

  const server = await startServer(handler);
  try {
    const authHeaders = {
      authorization: `Bearer ${token}`,
      'content-type': 'application/json',
    };

    // 未携带令牌应返回 401
    const unauth = await fetch(`${server.baseUrl}/api/agent-board/bridge/health`);
    assert.equal(unauth.status, 401);

    // 1. GET /health
    const healthResp = await fetch(`${server.baseUrl}/api/agent-board/bridge/health`, {
      headers: { authorization: `Bearer ${token}` },
    });
    assert.equal(healthResp.status, 200);
    const health = await healthResp.json();
    assert.equal(health.ok, true);
    assert.equal(health.models.length, 3);
    assert.equal(health.models[0].modelId, 'deepseek/deepseek-chat');
    assert.ok(health.pluginVersion, 'health 应回报插件版本号');
    assert.ok(health.pluginCodeHash, 'health 应回报插件代码指纹');
    assert.ok(health.pluginLoadedAt, 'health 应回报插件加载时间');
    assert.ok(health.statusSummary.includes(`v${health.pluginVersion}`), 'statusSummary 应包含插件版本号');

    // 2. POST /sessions（创建、只传 cwd、选模型、重命名、发 prompt）
    const createResp = await fetch(`${server.baseUrl}/api/agent-board/bridge/sessions`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({
        taskId: 42,
        sessionTitle: '[#42][Dev] 实现功能',
        prompt: '请完成工单 #42',
        model: 'deepseek-reasoner',
        executionMode: 'AutoImplement',
        worktreePath: 'D:\\Worktree\\t42',
        tags: ['dev'],
      }),
    });
    assert.equal(createResp.status, 200);
    const created = await createResp.json();
    assert.equal(created.sessionId, 'sess-1');
    assert.equal(created.openHint, 'dsh://session/sess-1');
    assert.deepEqual(calls.create[0], { cwd: 'D:\\Worktree\\t42' });
    assert.deepEqual(calls.modelSelect[0], {
      sessionId: 'sess-1',
      provider: 'deepseek',
      model: 'deepseek-reasoner',
    });
    assert.equal(calls.rename[0].title, '[#42][Dev] 实现功能');
    assert.equal(calls.prompt[0].mode, 'queue');
    assert.equal(calls.prompt[0].content[0].text, '请完成工单 #42');

    // 2.5 POST /sessions/<id>/messages（向已有设计师会话追发指令）
    const sendMsgResp = await fetch(`${server.baseUrl}/api/agent-board/bridge/sessions/sess-1/messages`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ prompt: '请评估子工单 #391 的扩范围申请' }),
    });
    assert.equal(sendMsgResp.status, 200);
    assert.deepEqual(await sendMsgResp.json(), { accepted: true, sessionId: 'sess-1' });
    assert.equal(calls.prompt.length, 2);
    assert.equal(calls.prompt[1].sessionId, 'sess-1');
    assert.equal(calls.prompt[1].mode, 'queue');
    assert.equal(calls.prompt[1].content[0].text, '请评估子工单 #391 的扩范围申请');

    const badMsgResp = await fetch(`${server.baseUrl}/api/agent-board/bridge/sessions/sess-1/messages`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ prompt: '   ' }),
    });
    assert.equal(badMsgResp.status, 400);

    // 3. GET /sessions?taskId=42（同时验证内存记录 + DSH list 标题反查）
    sessions.set('sess-ext', {
      sessionId: 'sess-ext',
      title: '[#42][Fix-1] 外部修复会话',
      running: false,
      updatedAt: '2026-01-01T00:00:00.000Z',
    });
    const listResp = await fetch(`${server.baseUrl}/api/agent-board/bridge/sessions?taskId=42`, {
      headers: { authorization: `Bearer ${token}` },
    });
    assert.equal(listResp.status, 200);
    const listed = await listResp.json();
    assert.deepEqual(listed.sessionIds.sort(), ['sess-1', 'sess-ext']);

    // 4. GET /sessions/<id>（存在 Running / 不存在 404）
    const statusResp = await fetch(`${server.baseUrl}/api/agent-board/bridge/sessions/sess-1`, {
      headers: { authorization: `Bearer ${token}` },
    });
    assert.equal(statusResp.status, 200);
    const statusData = await statusResp.json();
    assert.equal(statusData.runState, 'Running');
    assert.equal(statusData.title, '[#42][Dev] 实现功能');

    const missingResp = await fetch(`${server.baseUrl}/api/agent-board/bridge/sessions/non-existent`, {
      headers: { authorization: `Bearer ${token}` },
    });
    assert.equal(missingResp.status, 404);

    // 4.5 GET /sessions/<id>/usage（无统计字段时安全降级；存在 usage 字段时准确提取）
    const noUsageResp = await fetch(`${server.baseUrl}/api/agent-board/bridge/sessions/sess-1/usage`, {
      headers: { authorization: `Bearer ${token}` },
    });
    assert.equal(noUsageResp.status, 200);
    const noUsageData = await noUsageResp.json();
    assert.equal(noUsageData.supported, false);
    assert.equal(noUsageData.inputTokens, 0);

    const sessionCtrl = ctx.get('sessionController');
    const origState = sessionCtrl.state;
    sessionCtrl.state = async ({ sessionId }) => {
      const base = await origState({ sessionId });
      return {
        ...base,
        model: 'deepseek-reasoner',
        usage: {
          inputTokens: 1200,
          outputTokens: 340,
          cachedTokens: 600,
          estimatedCostUsd: 0.0125,
          durationMs: 4200,
        },
      };
    };
    const withUsageResp = await fetch(`${server.baseUrl}/api/agent-board/bridge/sessions/sess-1/usage`, {
      headers: { authorization: `Bearer ${token}` },
    });
    assert.equal(withUsageResp.status, 200);
    const withUsageData = await withUsageResp.json();
    assert.equal(withUsageData.supported, true);
    assert.equal(withUsageData.model, 'deepseek-reasoner');
    assert.equal(withUsageData.inputTokens, 1200);
    assert.equal(withUsageData.outputTokens, 340);
    assert.equal(withUsageData.cachedTokens, 600);
    assert.equal(withUsageData.estimatedCostUsd, 0.0125);
    assert.equal(withUsageData.durationMs, 4200);
    sessionCtrl.state = origState;

    // 5. POST /sessions/<id>/cancel -> 状态变为 Idle
    const cancelResp = await fetch(`${server.baseUrl}/api/agent-board/bridge/sessions/sess-1/cancel`, {
      method: 'POST',
      headers: authHeaders,
    });
    assert.equal(cancelResp.status, 200);
    assert.deepEqual(await cancelResp.json(), { cancelled: true });
    const idleResp = await fetch(`${server.baseUrl}/api/agent-board/bridge/sessions/sess-1`, {
      headers: { authorization: `Bearer ${token}` },
    });
    assert.equal((await idleResp.json()).runState, 'Idle');

    // 6. POST /sessions/<id>/archive（归档与取消归档）
    const archResp = await fetch(`${server.baseUrl}/api/agent-board/bridge/sessions/sess-1/archive`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ archived: true }),
    });
    assert.equal(archResp.status, 200);
    assert.deepEqual(await archResp.json(), { archived: true });
    assert.deepEqual(calls.archive[0], { sessionId: 'sess-1', opts: { stopActivity: true } });

    const unarchResp = await fetch(`${server.baseUrl}/api/agent-board/bridge/sessions/sess-1/archive`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ archived: false }),
    });
    assert.equal(unarchResp.status, 200);
    assert.deepEqual(await unarchResp.json(), { archived: false });
    assert.equal(calls.unarchive[0], 'sess-1');

    // 7. POST /sessions/<id>/merged（追加 [已合入] 前缀且幂等）
    const mergedResp = await fetch(`${server.baseUrl}/api/agent-board/bridge/sessions/sess-1/merged`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({
        taskId: 42,
        currentTitle: '[#42][Dev] 实现功能',
        mergedCommitHash: 'abc1234',
      }),
    });
    assert.equal(mergedResp.status, 200);
    const mergedData = await mergedResp.json();
    assert.equal(mergedData.merged, true);
    assert.equal(sessions.get('sess-1').title, '[已合入] [#42][Dev] 实现功能');
  } finally {
    await server.close();
  }
});

test('board-registrar: 向 mock AgentBoard 注册并在首次失败后自动恢复', async () => {
  let attempt = 0;
  let receivedPayload = null;
  let receivedPath = null;

  const mockBoard = await startServer(async (req, res) => {
    attempt += 1;
    receivedPath = req.url;
    const chunks = [];
    for await (const c of req) chunks.push(c);
    receivedPayload = JSON.parse(Buffer.concat(chunks).toString('utf8'));

    if (attempt === 1) {
      res.writeHead(503, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ error: 'starting' }));
      return;
    }
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ registered: true }));
  });

  try {
    const registrar = createBoardRegistrar({
      serverUrl: mockBoard.baseUrl,
      adapterName: 'deepseek-harness',
      displayName: 'DeepSeek Harness',
      getBridgeBaseUrl: () => 'http://127.0.0.1:3080/api/agent-board/bridge',
      authToken: 'tok-abc',
      openHintTemplate: 'dsh://session/{sessionId}',
      getModels: async () => [{ modelId: 'deepseek/deepseek-chat', displayName: 'DeepSeek Chat', description: '' }],
      intervalMs: 60_000,
    });

    const firstOk = await registrar.registerOnce();
    assert.equal(firstOk, false);
    assert.equal(registrar.getStatus().registered, false);
    assert.match(registrar.getStatus().lastError, /503/);

    const secondOk = await registrar.registerOnce();
    assert.equal(secondOk, true);
    const status = registrar.getStatus();
    assert.equal(status.registered, true);
    assert.equal(status.lastError, null);
    assert.equal(status.modelCount, 1);
    assert.equal(receivedPath, '/api/adapters/deepseek-harness/register');
    assert.equal(receivedPayload.authToken, 'tok-abc');
    assert.equal(receivedPayload.baseUrl, 'http://127.0.0.1:3080/api/agent-board/bridge');
    assert.ok(receivedPayload.pluginVersion, '注册请求应包含 pluginVersion');
    assert.ok(receivedPayload.pluginCodeHash, '注册请求应包含 pluginCodeHash');
    assert.ok(receivedPayload.pluginLoadedAt, '注册请求应包含 pluginLoadedAt');

    // 验证控制面 status 与 reconnect 处理器
    const controls = createControlRouteHandlers({
      registrar,
      getMcpStatus: () => ({ registered: true, error: null }),
    });
    const ctrlServer = await startServer((req, res) => {
      if (req.url === '/api/agent-board/status') return controls.handleStatus(req, res);
      return controls.handleReconnect(req, res);
    });
    try {
      const st = await (await fetch(`${ctrlServer.baseUrl}/api/agent-board/status`)).json();
      assert.equal(st.registered, true);
      assert.equal(st.mcpRegistered, true);
      assert.ok(st.pluginVersion, '/api/agent-board/status 应返回 pluginVersion');
      assert.ok(st.pluginLoadedAt, '/api/agent-board/status 应返回 pluginLoadedAt');
      assert.equal(typeof st.pendingRestart, 'boolean');
    } finally {
      await ctrlServer.close();
    }
  } finally {
    await mockBoard.close();
  }
});

test('ui-proxy: 重写 index.html 路径、透明转发 SSE 并在上游离线时返回中文提示页', async () => {
  // 纯函数路径重写检查
  const sampleHtml = '<!DOCTYPE html><html><head><title>Board</title></head><body><script src="/app.js"></script></body></html>';
  const rewritten = rewriteIndexHtml(sampleHtml);
  assert.ok(rewritten.includes('src="/api/agent-board/ui/app.js"'));
  assert.ok(rewritten.includes('data-dsh-agent-board-proxy="1"'));
  assert.ok(rewritten.includes('window.EventSource'));

  // 上游在线代理检查
  const upstream = await startServer((req, res) => {
    if (req.url === '/') {
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      res.end(sampleHtml);
      return;
    }
    if (req.url === '/app.js') {
      res.writeHead(200, { 'content-type': 'application/javascript' });
      res.end('console.log("board");');
      return;
    }
    if (req.url === '/api/events') {
      res.writeHead(200, { 'content-type': 'text/event-stream' });
      res.write('event: board\ndata: {"ok":true}\n\n');
      res.end();
      return;
    }
    res.writeHead(404);
    res.end();
  });

  const proxyOnline = await startServer(createUiProxyHandler({ serverUrl: upstream.baseUrl }));
  try {
    const htmlResp = await fetch(`${proxyOnline.baseUrl}/api/agent-board/ui/`);
    assert.equal(htmlResp.status, 200);
    const htmlText = await htmlResp.text();
    assert.ok(htmlText.includes('src="/api/agent-board/ui/app.js"'));

    const jsResp = await fetch(`${proxyOnline.baseUrl}/api/agent-board/ui/app.js`);
    assert.equal(jsResp.status, 200);
    assert.equal(await jsResp.text(), 'console.log("board");');

    const sseResp = await fetch(`${proxyOnline.baseUrl}/api/agent-board/ui/api/events`);
    assert.equal(sseResp.status, 200);
    assert.match(sseResp.headers.get('content-type') || '', /text\/event-stream/);
    assert.match(await sseResp.text(), /event: board/);
  } finally {
    await proxyOnline.close();
    await upstream.close();
  }

  // 上游离线降级页面检查（使用已关闭的端口）
  const proxyOffline = await startServer(createUiProxyHandler({ serverUrl: upstream.baseUrl }));
  try {
    const offlineResp = await fetch(`${proxyOffline.baseUrl}/api/agent-board/ui/`);
    assert.equal(offlineResp.status, 503);
    const offlineHtml = await offlineResp.text();
    assert.ok(offlineHtml.includes('无法连接到本地 AgentBoard 服务'));
    assert.ok(offlineHtml.includes('立即重试'));
  } finally {
    await proxyOffline.close();
  }
});

test('ui-proxy: 透明转发带 body 的 POST/PUT 请求并返回真实业务响应（201/400）', async () => {
  const upstream = await startServer(async (req, res) => {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const bodyText = Buffer.concat(chunks).toString('utf8');

    // 模拟真实上游在读完请求体后异步处理，确保代理侧 req 'close' 已先触发
    await new Promise((r) => setTimeout(r, 10));

    if (req.method === 'POST' && req.url === '/api/repos') {
      const payload = JSON.parse(bodyText);
      if (!payload.path) {
        res.writeHead(400, { 'content-type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: '仓库路径不能为空' }));
        return;
      }
      res.writeHead(201, { 'content-type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ id: 'repo-1', path: payload.path }));
      return;
    }

    if (req.method === 'PUT' && req.url === '/api/preferences') {
      res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
      res.end(bodyText);
      return;
    }

    res.writeHead(404);
    res.end();
  });

  const proxy = await startServer(createUiProxyHandler({ serverUrl: upstream.baseUrl }));
  try {
    // 1. POST 返回 201 业务成功
    const okResp = await fetch(`${proxy.baseUrl}/api/agent-board/ui/api/repos`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: 'D:\\Workspace\\Demo' }),
    });
    assert.equal(okResp.status, 201);
    assert.deepEqual(await okResp.json(), { id: 'repo-1', path: 'D:\\Workspace\\Demo' });

    // 2. POST 返回 400 业务错误（修前此处会被误断成 502 socket hang up）
    const errResp = await fetch(`${proxy.baseUrl}/api/agent-board/ui/api/repos`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: '' }),
    });
    assert.equal(errResp.status, 400);
    assert.deepEqual(await errResp.json(), { error: '仓库路径不能为空' });

    // 3. PUT 带 body 请求透传
    const putResp = await fetch(`${proxy.baseUrl}/api/agent-board/ui/api/preferences`, {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ theme: 'dark', compact: true }),
    });
    assert.equal(putResp.status, 200);
    assert.deepEqual(await putResp.json(), { theme: 'dark', compact: true });
  } finally {
    await proxy.close();
    await upstream.close();
  }
});

test('index: 路由遵循 DSH 无尾斜杠 prefix 匹配规则且卸载自动清理', async () => {
  const plugin = await import('../lib/index.js');
  assert.equal(plugin.name, 'dsh-agent-board');
  assert.deepEqual(plugin.inject, ['webServer']);

  const registeredRoutes = [];
  let disposedRouteCount = 0;
  const cleanups = [];

  // 模拟 DSH webServer 真实路由匹配逻辑：prefix 为 pathname === p || pathname.startsWith(p + '/')
  const matchDshRoute = (pathname) => registeredRoutes.find((route) => {
    if (route.kind === 'exact') return pathname === route.path;
    return pathname === route.path || pathname.startsWith(`${route.path}/`);
  });

  const mockCtx = {
    webServer: {
      getOrigin: () => 'http://127.0.0.1:3080',
      register(route) {
        registeredRoutes.push(route);
        return () => {
          disposedRouteCount += 1;
        };
      },
    },
    logger: { info() {}, warn() {}, error() {} },
    get: () => null,
    effect(fn) {
      const dispose = fn();
      if (typeof dispose === 'function') cleanups.push(dispose);
    },
  };

  plugin.apply(mockCtx);
  assert.equal(registeredRoutes.length, 4);

  // 所有 prefix 路由严禁以斜杠结尾，避免 DSH 拼出 "...//" 导致子资源 401
  for (const route of registeredRoutes.filter((r) => r.kind === 'prefix')) {
    assert.ok(!route.path.endsWith('/'), `prefix 路由不应带尾斜杠：${route.path}`);
  }

  for (const targetPath of [
    '/api/agent-board/ui',
    '/api/agent-board/ui/',
    '/api/agent-board/ui/app.js',
    '/api/agent-board/ui/api/board',
    '/api/agent-board/ui/api/events',
    '/api/agent-board/bridge/health',
    '/api/agent-board/status',
    '/api/agent-board/reconnect',
  ]) {
    assert.ok(matchDshRoute(targetPath), `路径应命中插件路由：${targetPath}`);
  }

  for (const fn of cleanups) fn();
  assert.equal(disposedRouteCount, 4);
});

test('mcp-status: 识别 dsh-mcp-client、失败诊断与无 mcpManager 时显式报错不静默', () => {
  const cfg = { serverUrl: 'http://127.0.0.1:18490' };

  // 1. 宿主既无 dsh-mcp-client 也无 mcpManager：不得静默返回 error=null，且列出各探测途径结论
  const missingCtx = {
    get: () => null,
    logger: { info() {}, warn() {}, error() {} },
  };
  const missingTracker = createMcpStatusTracker(missingCtx, cfg);
  missingTracker.start();
  const missingStatus = missingTracker.getStatus();
  assert.equal(missingStatus.registered, false);
  assert.equal(missingStatus.state, 'unmounted');
  assert.ok(typeof missingStatus.error === 'string' && missingStatus.error.includes('mcp-agent-board'));
  assert.ok(missingStatus.error.includes('configEditor:不可用'));
  assert.ok(missingStatus.error.includes('tools:不可用'));
  assert.ok(missingStatus.error.includes('loader:不可用'));
  missingTracker.stop();

  // 2. DSH 0.2.1-rc.5 真实宿主形态：无 loader、无 mcpManager，仅提供 configEditor.entries()（id 为 include:mcp-agent-board，使用 fiber.state）
  const dshConfigEditorCtx = {
    get: (key) => (key === 'configEditor'
      ? {
          entries() {
            return [
              {
                id: 'include:dsh-agent-board',
                disabled: false,
                options: { id: 'dsh-agent-board', name: 'dsh-agent-board' },
                fiber: { state: 2, uid: 10 },
              },
              {
                id: 'include:mcp-agent-board',
                disabled: false,
                options: {
                  id: 'mcp-agent-board',
                  name: '@deepseek-ai/dsh-mcp-client',
                  config: { serverName: 'agent-board', url: 'http://127.0.0.1:18490/mcp' },
                },
                fiber: { state: 2, uid: 11 },
                moduleNamespace: {
                  connectionStatusOf: () => ({ current: () => ({ state: 'connected', toolCount: 25 }) }),
                },
              },
            ];
          },
        }
      : null),
    logger: { info() {}, warn() {}, error() {} },
  };
  const dshTracker = createMcpStatusTracker(dshConfigEditorCtx, cfg);
  dshTracker.start();
  const dshStatus = dshTracker.getStatus();
  assert.equal(dshStatus.registered, true);
  assert.equal(dshStatus.state, 'connected');
  assert.equal(dshStatus.mode, 'dsh-mcp-client');
  assert.equal(dshStatus.url, 'http://127.0.0.1:18490/mcp');
  assert.equal(dshStatus.error, null);

  // 2b. configEditor 命中但 dsh-mcp-client 连接状态为 reconnecting / failed / disabled 时准确反映
  const makeConnCtx = (connState, extraEntry = {}) => ({
    get: (key) => (key === 'configEditor'
      ? {
          entries: () => [
            {
              id: 'include:mcp-agent-board',
              disabled: false,
              options: {
                id: 'mcp-agent-board',
                name: '@deepseek-ai/dsh-mcp-client',
                config: { serverName: 'agent-board', url: 'http://127.0.0.1:18490/mcp' },
              },
              fiber: { state: 2, uid: 12 },
              moduleNamespace: connState
                ? { connectionStatusOf: () => ({ current: () => connState }) }
                : undefined,
              ...extraEntry,
            },
          ],
        }
      : null),
    logger: { info() {}, warn() {}, error() {} },
  });

  const reconnectingStatus = createMcpStatusTracker(
    makeConnCtx({ state: 'reconnecting', attempt: 2, maxAttempts: 5, lastError: 'ECONNREFUSED' }),
    cfg,
  ).getStatus();
  assert.equal(reconnectingStatus.registered, false);
  assert.equal(reconnectingStatus.state, 'pending');
  assert.match(reconnectingStatus.error || '', /ECONNREFUSED/);

  const connFailedStatus = createMcpStatusTracker(
    makeConnCtx({ state: 'failed', reason: 'gave-up', lastError: 'HTTP 503' }),
    cfg,
  ).getStatus();
  assert.equal(connFailedStatus.registered, false);
  assert.equal(connFailedStatus.state, 'failed');
  assert.match(connFailedStatus.error || '', /HTTP 503/);

  const disabledStatus = createMcpStatusTracker(
    makeConnCtx(null, { disabled: true }),
    cfg,
  ).getStatus();
  assert.equal(disabledStatus.registered, false);
  assert.equal(disabledStatus.state, 'unmounted');
  assert.match(disabledStatus.error || '', /已被禁用/);

  // 2c. 通过 DSH 官方 tools 服务（tools.get / tools.definitions）反查已注册的 MCP 工具
  const toolsByGetCtx = {
    get: (key) => (key === 'tools'
      ? {
          get: (name) => (name === 'mcp__agent-board__board_get_snapshot' ? { name } : undefined),
          definitions: () => [],
        }
      : null),
    logger: { info() {}, warn() {}, error() {} },
  };
  const toolsByGetStatus = createMcpStatusTracker(toolsByGetCtx, cfg).getStatus();
  assert.equal(toolsByGetStatus.registered, true);
  assert.equal(toolsByGetStatus.state, 'connected');
  assert.equal(toolsByGetStatus.mode, 'dsh-mcp-client');

  const toolsByDefsCtx = {
    get: (key) => (key === 'tools'
      ? {
          get: () => undefined,
          definitions: () => [{ name: 'mcp__agent-board__open_agent_board' }],
        }
      : null),
    logger: { info() {}, warn() {}, error() {} },
  };
  const toolsByDefsStatus = createMcpStatusTracker(toolsByDefsCtx, cfg).getStatus();
  assert.equal(toolsByDefsStatus.registered, true);
  assert.equal(toolsByDefsStatus.state, 'connected');

  // 2d. 兼容 Cordis loader.entries() 为生成器方法，以及旧版 loader.entries 为 Map
  const activeLoaderMethodCtx = {
    get: (key) => (key === 'loader'
      ? {
          *entries() {
            yield {
              id: 'include:mcp-agent-board',
              disabled: false,
              options: {
                id: 'mcp-agent-board',
                name: '@deepseek-ai/dsh-mcp-client',
                config: { serverName: 'agent-board', url: 'http://127.0.0.1:18490/mcp' },
              },
              fiber: { state: 2, uid: 21 },
            };
          },
        }
      : null),
    logger: { info() {}, warn() {}, error() {} },
  };
  const loaderMethodStatus = createMcpStatusTracker(activeLoaderMethodCtx, cfg).getStatus();
  assert.equal(loaderMethodStatus.registered, true);
  assert.equal(loaderMethodStatus.state, 'connected');

  const activeCtx = {
    get: (key) => (key === 'loader'
      ? {
          entries: new Map([
            ['mcp-agent-board', {
              id: 'mcp-agent-board',
              options: {
                name: '@deepseek-ai/dsh-mcp-client',
                config: { serverName: 'agent-board', url: 'http://127.0.0.1:18490/mcp' },
              },
              fork: { status: 2, active: true },
            }],
          ]),
        }
      : null),
    logger: { info() {}, warn() {}, error() {} },
  };
  const activeTracker = createMcpStatusTracker(activeCtx, cfg);
  activeTracker.start();
  const activeStatus = activeTracker.getStatus();
  assert.equal(activeStatus.registered, true);
  assert.equal(activeStatus.state, 'connected');
  assert.equal(activeStatus.mode, 'dsh-mcp-client');
  assert.equal(activeStatus.error, null);

  // 3. dsh-mcp-client 启动失败时清晰暴露失败状态与原因
  const failedCtx = {
    root: {
      registry: new Map([
        [{}, {
          children: [
            {
              id: 'mcp-agent-board',
              config: { serverName: 'agent-board', url: 'http://127.0.0.1:18490/mcp' },
              status: 3,
              error: new Error('ECONNREFUSED'),
            },
          ],
        }],
      ]),
    },
    get: () => null,
    logger: { info() {}, warn() {}, error() {} },
  };
  const failedTracker = createMcpStatusTracker(failedCtx, cfg);
  const failedStatus = failedTracker.getStatus();
  assert.equal(failedStatus.registered, false);
  assert.equal(failedStatus.state, 'failed');
  assert.match(failedStatus.error || '', /ECONNREFUSED/);

  // 4. 仅在同步存在 mcpManager 时才回退注册并支持卸载清理
  let unregistered = false;
  const legacyCalls = [];
  const legacyCtx = {
    get: (key) => (key === 'mcpManager'
      ? {
          register(serverName, opts) {
            legacyCalls.push({ serverName, opts });
            return () => { unregistered = true; };
          },
        }
      : null),
    logger: { info() {}, warn() {}, error() {} },
  };
  const legacyTracker = createMcpStatusTracker(legacyCtx, cfg);
  legacyTracker.start();
  assert.equal(legacyCalls.length, 1);
  assert.equal(legacyTracker.getStatus().registered, true);
  assert.equal(legacyTracker.getStatus().mode, 'mcp-manager');
  legacyTracker.stop();
  assert.equal(unregistered, true);
});

test('cordis.patch.yml 与 client.js: 声明 dsh-mcp-client 且 sidebar.panellist 仅注册纯 16px SVG 图标', () => {
  const patchText = fs.readFileSync(path.join(PLUGIN_ROOT, 'cordis.patch.yml'), 'utf8');
  assert.match(patchText, /id:\s*mcp-agent-board/);
  assert.match(patchText, /name:\s*['"]@deepseek-ai\/dsh-mcp-client['"]/);
  assert.match(patchText, /serverName:\s*agent-board/);
  assert.match(patchText, /transport:\s*streamable-http/);
  assert.match(patchText, /url:\s*['"]http:\/\/127\.0\.0\.1:18490\/mcp['"]/);
  assert.match(patchText, /failOnStartupError:\s*false/);

  // 在隔离 VM 中加载 lib/client.js，校验 sidebar.panellist 契约（纯 SVG 图标、无嵌套 button、无重复文字）
  const clientCode = fs.readFileSync(path.join(PLUGIN_ROOT, 'lib', 'client.js'), 'utf8');
  let loadedModule = null;
  const fakeReact = {
    createElement(type, props, ...children) {
      return { type, props: props || {}, children };
    },
    useCallback: (fn) => fn,
    useEffect: () => {},
    useState: (init) => [init, () => {}],
  };

  const sandbox = {
    window: {
      __ModuleLoader__: {
        load(spec) {
          loadedModule = spec.factory((id) => {
            if (id === 'react') return fakeReact;
            throw new Error(`unexpected require: ${id}`);
          });
        },
      },
      setInterval: () => 0,
      clearInterval: () => {},
    },
    document: undefined,
    URL,
  };

  vm.runInNewContext(clientCode, sandbox);
  assert.ok(loadedModule && typeof loadedModule.apply === 'function');

  const registrations = [];
  loadedModule.apply({
    slots: {
      inject(_name, fn) { fn(); },
      register(meta, Component) {
        registrations.push({ meta, Component });
      },
    },
  });

  const sidebarReg = registrations.find((r) => r.meta?.name === 'sidebar.panellist');
  assert.ok(sidebarReg, '应注册 sidebar.panellist 插槽');
  assert.equal(sidebarReg.meta.label, 'AgentBoard');
  assert.equal(sidebarReg.meta.icon, sidebarReg.Component);

  const renderedIcon = sidebarReg.Component();
  assert.equal(renderedIcon.type, 'svg', 'sidebar.panellist 组件必须为纯 svg 图标而非 button');
  assert.equal(renderedIcon.props.width, 16);
  assert.equal(renderedIcon.props.height, 16);
  assert.equal(renderedIcon.props.stroke, 'currentColor');
  assert.ok(!JSON.stringify(renderedIcon).includes('AgentBoard'), '图标组件内部不得重复绘制 AgentBoard 文字');
});

test('dsh-bridge: 严格契约（prompt/list 强校验 signal.throwIfAborted 且无 controller.state）全链路正常', async () => {
  const sessions = new Map();
  let seq = 1;
  const signalChecks = { prompt: 0, list: 0 };

  // 严格模拟真实 DSH sessionController：无 state() 方法，且 prompt/list 第一行就调 signal.throwIfAborted()
  const strictController = {
    async modelCatalog() {
      return { groups: [] };
    },
    async create(args) {
      const sessionId = `strict-${seq++}`;
      sessions.set(sessionId, {
        sessionId,
        running: true,
        updatedAt: 1796888000123,
        cwd: args?.cwd || '',
        projections: { values: { title: '' } },
      });
      return { sessionId };
    },
    async rename({ sessionId, title }) {
      const row = sessions.get(sessionId);
      if (row) row.projections.values.title = title;
    },
    async prompt(request, signal) {
      signal.throwIfAborted();
      signalChecks.prompt += 1;
      const row = sessions.get(request.sessionId);
      if (!row) {
        const err = new Error(`session/not-found: ${request.sessionId}`);
        err.code = 'session/not-found';
        throw err;
      }
      row.lastPrompt = request.content?.[0]?.text || '';
    },
    async list(_filter, signal) {
      signal.throwIfAborted();
      signalChecks.list += 1;
      return { items: Array.from(sessions.values()) };
    },
    async cancel({ sessionId }) {
      const row = sessions.get(sessionId);
      if (row) row.running = false;
    },
  };

  const ctx = {
    get: (k) => (k === 'sessionController' ? strictController : null),
    logger: { info() {}, warn() {}, error() {} },
  };
  const bridge = createDshBridge(ctx, { persist: false });

  // 1. 开工创建会话并发送 prompt
  const created = await bridge.createSession({
    taskId: 99,
    sessionTitle: '[#99][Dev] 修复信号校验',
    prompt: '请执行工单 #99',
  });
  assert.equal(created.sessionId, 'strict-1');
  assert.equal(signalChecks.prompt, 1);

  // 2. 追发消息同样传入有效 AbortSignal
  const sent = await bridge.sendPromptToSession('strict-1', '继续检查');
  assert.equal(sent.accepted, true);
  assert.equal(signalChecks.prompt, 2);

  // 3. 无 controller.state() 时回退 list({}, signal)，正确转换数字 updatedAt 与运行态
  const runningStatus = await bridge.getSessionStatus('strict-1');
  assert.equal(runningStatus.runState, 'Running');
  assert.equal(runningStatus.title, '[#99][Dev] 修复信号校验');
  assert.equal(runningStatus.updateTimeUtc, new Date(1796888000123).toISOString());

  await bridge.cancelSession('strict-1');
  const idleStatus = await bridge.getSessionStatus('strict-1');
  assert.equal(idleStatus.runState, 'Idle');

  // 4. 不存在会话返回 404
  await assert.rejects(
    () => bridge.getSessionStatus('not-exist'),
    (err) => err?.statusCode === 404,
  );

  // 5. listTaskSessions 与无缓存场景下 markSessionMerged 也能走 list({}, signal)
  sessions.set('strict-ext', {
    sessionId: 'strict-ext',
    running: false,
    updatedAt: 1796888001000,
    projections: { values: { title: '[#99][Fix-1] 外部会话' } },
  });
  const listed = await bridge.listTaskSessions(99);
  assert.deepEqual(listed.sessionIds.sort(), ['strict-1', 'strict-ext']);

  const merged = await bridge.markSessionMerged('strict-ext', { taskId: 99 });
  assert.equal(merged.title, '[已合入] [#99][Fix-1] 外部会话');
  assert.ok(signalChecks.list >= 4);
});

test('createSession honours readOnlyMode safe downgrade prompt banner and returns flag', async () => {
  const { ctx, calls } = createMockDshContext();
  const bridge = createDshBridge(ctx, { persist: false });

  const ro = await bridge.createSession({
    taskId: 101,
    sessionTitle: '[#101][DiffReview]',
    prompt: '请审查改动 Diff',
    worktreePath: '/tmp/wt-101',
    readOnlyMode: true,
  });
  assert.equal(ro.readOnlyMode, true);
  assert.equal(calls.prompt.length, 1);
  assert.match(calls.prompt[0].content[0].text, /\[READ-ONLY MODE\]/);
  assert.match(calls.prompt[0].content[0].text, /请审查改动 Diff/);

  const rw = await bridge.createSession({
    taskId: 102,
    sessionTitle: '[#102][Dev]',
    prompt: '正常开发指令',
    readOnlyMode: false,
  });
  assert.equal(rw.readOnlyMode, false);
  assert.equal(calls.prompt[1].content[0].text, '正常开发指令');
});

test('dsh-bridge: /health 模型列表透传并规范化可选 tier 字段（未标注时安全省略）', async () => {
  const token = 'tier-test-token';
  const sessionController = {
    async modelCatalog() {
      return {
        groups: [
          {
            id: 'deepseek',
            models: [
              { id: 'deepseek-reasoner', name: 'DeepSeek Reasoner', description: '高阶推理', tier: 'PRO' },
              { id: 'deepseek-chat', name: 'DeepSeek Chat', description: '均衡模型', tier: 'flash' },
              { id: 'deepseek-lite', name: 'DeepSeek Lite', description: '轻量模型', modelTier: 'flash_lite' },
              { id: 'deepseek-custom', name: 'DeepSeek Custom', description: '未标注档位' },
            ],
          },
        ],
      };
    },
  };
  const ctx = {
    get: (k) => (k === 'sessionController' ? sessionController : null),
    logger: { info() {}, warn() {}, error() {} },
  };
  const bridge = createDshBridge(ctx, { persist: false });
  const handler = createBridgeRouteHandler({
    bridge,
    authToken: token,
    getOrigin: () => 'http://127.0.0.1:3081',
  });

  const server = await startServer(handler);
  try {
    const resp = await fetch(`${server.baseUrl}/api/agent-board/bridge/health`, {
      headers: { authorization: `Bearer ${token}` },
    });
    assert.equal(resp.status, 200);
    const body = await resp.json();
    assert.equal(body.models.length, 4);
    assert.equal(body.models[0].modelId, 'deepseek/deepseek-reasoner');
    assert.equal(body.models[0].tier, 'pro');
    assert.equal(body.models[1].tier, 'flash');
    assert.equal(body.models[2].tier, 'lite');
    assert.equal('tier' in body.models[3], false);
  } finally {
    await server.close();
  }
});

test('dsh-bridge: taskSessions 与 sessionMeta 原子持久化跨重载恢复，损坏/缺失文件安全降级', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-bridge-state-'));
  try {
    const stateFilePath = path.join(tempDir, 'session-state.json');

    // 1. 首次创建会话并标记合入与归档，应原子落盘
    const { ctx: ctx1, sessions } = createMockDshContext();
    const bridge1 = createDshBridge(ctx1, { stateDir: tempDir });
    const created = await bridge1.createSession({
      taskId: 401,
      sessionTitle: '[#401][Dev] 持久化追踪',
      prompt: '开始执行',
      readOnlyMode: true,
    });
    assert.equal(created.sessionId, 'sess-1');
    assert.equal(fs.existsSync(stateFilePath), true);

    await bridge1.markSessionMerged('sess-1', {
      taskId: 401,
      currentTitle: '[#401][Dev] 持久化追踪',
    });

    // 2. 模拟插件重载：构造全新的 bridge2 实例，且 DSH list() 返回空列表时仍能从磁盘恢复 taskSessions 与标题元数据
    const emptyListCtx = {
      get: (k) => {
        if (k === 'sessionController') {
          return {
            async list() { return { items: [] }; },
            async state({ sessionId }) {
              const row = sessions.get(sessionId);
              if (!row) {
                const err = new Error('session/not-found');
                err.code = 'session/not-found';
                throw err;
              }
              return { running: false, updatedAt: row.updatedAt };
            },
          };
        }
        return null;
      },
      logger: { info() {}, warn() {}, error() {} },
    };

    const bridge2 = createDshBridge(emptyListCtx, { stateDir: tempDir });
    const listed = await bridge2.listTaskSessions(401);
    assert.deepEqual(listed.sessionIds, ['sess-1']);

    const status = await bridge2.getSessionStatus('sess-1');
    assert.equal(status.title, '[已合入] [#401][Dev] 持久化追踪');
    assert.equal(status.runState, 'Idle');

    // 3. 损坏 JSON 文件时安全降级为空映射且不抛异常
    const corruptDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-bridge-corrupt-'));
    try {
      fs.writeFileSync(path.join(corruptDir, 'session-state.json'), '{not-valid-json!!!', 'utf8');
      const warnings = [];
      const warnCtx = {
        get: () => null,
        logger: { info() {}, warn(msg) { warnings.push(msg); }, error() {} },
      };
      const corruptBridge = createDshBridge(warnCtx, { stateDir: corruptDir });
      const emptyListed = await corruptBridge.listTaskSessions(401);
      assert.deepEqual(emptyListed.sessionIds, []);
      assert.ok(warnings.length >= 1, '损坏持久化文件应记录告警日志并安全降级');
    } finally {
      fs.rmSync(corruptDir, { recursive: true, force: true });
    }

    // 4. 缺失状态目录时安全降级为空映射
    const missingDir = path.join(tempDir, 'non-existent-sub');
    const missingBridge = createDshBridge(emptyListCtx, { stateDir: missingDir });
    assert.deepEqual((await missingBridge.listTaskSessions(401)).sessionIds, []);
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

test('dsh-bridge: getSessionStatus 准确区分 Running / Idle / Cancelling / Exited 全生命周期状态', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-bridge-status-'));
  try {
    // 1. 纯函数状态映射矩阵检查
    assert.equal(resolveSessionRunState({ running: true }), 'Running');
    assert.equal(resolveSessionRunState({ running: false }), 'Idle');
    assert.equal(resolveSessionRunState({ running: true, cancelling: true }), 'Cancelling');
    assert.equal(resolveSessionRunState({ running: false, status: 'stopping' }), 'Cancelling');
    assert.equal(resolveSessionRunState({ running: true }, { cancelling: true }), 'Cancelling');
    assert.equal(resolveSessionRunState({ running: false }, { cancelling: true }), 'Idle');
    assert.equal(resolveSessionRunState({ running: false, archived: true }), 'Exited');
    assert.equal(resolveSessionRunState({ running: false, archivedAt: '2026-01-01T00:00:00Z' }), 'Exited');
    assert.equal(resolveSessionRunState({ running: false, status: 'closed' }), 'Exited');
    assert.equal(resolveSessionRunState({ running: false, status: 'exited' }), 'Exited');
    assert.equal(resolveSessionRunState({ running: false, status: 'failed' }), 'Exited');
    assert.equal(resolveSessionRunState({ running: false }, { archived: true }), 'Exited');
    assert.equal(resolveSessionRunState({ running: false, archived: false }, { archived: true }), 'Idle');

    // 2. 端到端生命周期转换（Running -> Cancelling -> Idle -> Exited(archived) -> Idle(unarchived) -> Exited(closed)）
    const sessions = new Map();
    const sessionController = {
      async create() {
        const sessionId = 'life-1';
        sessions.set(sessionId, {
          sessionId,
          title: '[#501][Dev] 状态机验证',
          running: true,
          archived: false,
          status: undefined,
          updatedAt: '2026-01-01T00:00:00.000Z',
        });
        return { sessionId };
      },
      async rename({ sessionId, title }) {
        const item = sessions.get(sessionId);
        if (item) item.title = title;
      },
      async prompt() {},
      async state({ sessionId }) {
        const item = sessions.get(sessionId);
        if (!item) {
          const err = new Error('session/not-found');
          err.code = 'session/not-found';
          throw err;
        }
        return {
          running: item.running,
          status: item.status,
          archived: item.archived,
          title: item.title,
          updatedAt: item.updatedAt,
        };
      },
      // 模拟 DSH cancel 为异步排空：cancel 调用瞬间 running 仍为 true
      async cancel() {},
    };
    const workspaceRegistry = {
      async archiveSession(sessionId) {
        const item = sessions.get(sessionId);
        if (item) {
          item.running = false;
          item.archived = true;
        }
      },
      async unarchiveSession(sessionId) {
        const item = sessions.get(sessionId);
        if (item) {
          item.archived = false;
        }
      },
    };
    const ctx = {
      get: (k) => (k === 'sessionController' ? sessionController : k === 'workspaceRegistry' ? workspaceRegistry : null),
      logger: { info() {}, warn() {}, error() {} },
    };

    const bridge = createDshBridge(ctx, { stateDir: tempDir });
    await bridge.createSession({ taskId: 501, sessionTitle: '[#501][Dev] 状态机验证', prompt: 'run' });

    assert.equal((await bridge.getSessionStatus('life-1')).runState, 'Running');

    // 发起 cancel 但底层仍未停稳（running 仍为 true）=> Cancelling
    await bridge.cancelSession('life-1');
    const cancellingStatus = await bridge.getSessionStatus('life-1');
    assert.equal(cancellingStatus.runState, 'Cancelling');
    assert.match(cancellingStatus.summary, /取消/);

    // 底层停稳后 running 变 false => 自动收敛为 Idle 并清除 cancelling 标记
    sessions.get('life-1').running = false;
    assert.equal((await bridge.getSessionStatus('life-1')).runState, 'Idle');

    // 归档后 => Exited（且持久化到磁盘，重载后仍为 Exited）
    await bridge.archiveSession('life-1', true);
    const archivedStatus = await bridge.getSessionStatus('life-1');
    assert.equal(archivedStatus.runState, 'Exited');
    assert.match(archivedStatus.summary, /退出|归档/);

    const reloadedBridge = createDshBridge(ctx, { stateDir: tempDir });
    // 即使底层 state() 未显式回传 archived 字段，仅凭持久化 cached.archived 也能准确返回 Exited
    sessions.get('life-1').archived = undefined;
    assert.equal((await reloadedBridge.getSessionStatus('life-1')).runState, 'Exited');

    // 取消归档后恢复为 Idle
    await reloadedBridge.archiveSession('life-1', false);
    assert.equal((await reloadedBridge.getSessionStatus('life-1')).runState, 'Idle');

    // 底层显式回报 closed / exited 状态 => Exited
    sessions.get('life-1').status = 'exited';
    assert.equal((await reloadedBridge.getSessionStatus('life-1')).runState, 'Exited');
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

test('dsh-bridge: 只读会话追发消息（含重启重载持久化后）自动前置只读约束且不重复叠加', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-bridge-ro-followup-'));
  try {
    const prompts = [];
    const sessionController = {
      async create() {
        return { sessionId: 'ro-1' };
      },
      async prompt(req) {
        prompts.push(req.content[0].text);
      },
      async state() {
        return { running: false, title: '[#601][Plan] 只读会话' };
      },
    };
    const ctx = {
      get: (k) => (k === 'sessionController' ? sessionController : null),
      logger: { info() {}, warn() {}, error() {} },
    };

    const bridge = createDshBridge(ctx, { stateDir: tempDir });
    await bridge.createSession({
      taskId: 601,
      sessionTitle: '[#601][Plan] 只读会话',
      prompt: '请先调研',
      readOnlyMode: true,
    });
    assert.equal(prompts.length, 1);
    assert.match(prompts[0], /^\[READ-ONLY MODE\]/);

    // 模拟进程重启后重新创建 bridge，从持久化状态恢复 readOnlyMode=true
    const reloadedBridge = createDshBridge(ctx, { stateDir: tempDir });
    await reloadedBridge.sendPromptToSession('ro-1', '请补充评估模块 B');
    assert.equal(prompts.length, 2);
    assert.match(prompts[1], /^\[READ-ONLY MODE\]/);
    assert.match(prompts[1], /请补充评估模块 B/);

    // 已自带 [READ-ONLY MODE] 前缀时不重复叠加
    await reloadedBridge.sendPromptToSession('ro-1', '[READ-ONLY MODE] 复查结果');
    assert.equal(prompts.length, 3);
    assert.equal(prompts[2].match(/\[READ-ONLY MODE\]/g)?.length, 1);
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});


