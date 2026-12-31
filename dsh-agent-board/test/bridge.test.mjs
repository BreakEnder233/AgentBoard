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
import { createCliStatusTracker, findAgentBoardBinary, parseCliVersionOutput } from '../lib/cli-status.js';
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
    assert.deepEqual(await sendMsgResp.json(), {
      accepted: true,
      delivered: true,
      deliveryChannel: 'live_delivered',
      sessionId: 'sess-1',
    });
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

    // 验证控制面 status 与 reconnect 处理器（含 cliAvailable/cliPath/cliVersion/cliError 与显式刷新）
    let refreshedCount = 0;
    let currentCliState = {
      available: false,
      path: null,
      version: null,
      error: 'CLI 未安装',
    };
    const controls = createControlRouteHandlers({
      registrar,
      getCliStatus: () => currentCliState,
      refreshCliStatus: async () => {
        refreshedCount += 1;
        currentCliState = {
          available: true,
          path: 'C:\\Users\\demo\\.agentboard\\bin\\agentboard.exe',
          version: '1.2.3',
          error: null,
        };
      },
    });
    const ctrlServer = await startServer((req, res) => {
      if (req.url === '/api/agent-board/status') return controls.handleStatus(req, res);
      return controls.handleReconnect(req, res);
    });
    try {
      const st = await (await fetch(`${ctrlServer.baseUrl}/api/agent-board/status`)).json();
      assert.equal(st.registered, true);
      assert.equal(st.cliAvailable, false);
      assert.equal(st.cliPath, null);
      assert.equal(st.cliVersion, null);
      assert.equal(st.cliError, 'CLI 未安装');
      assert.equal('mcpRegistered' in st, false);
      assert.ok(st.pluginVersion, '/api/agent-board/status 应返回 pluginVersion');
      assert.ok(st.pluginLoadedAt, '/api/agent-board/status 应返回 pluginLoadedAt');
      assert.equal(typeof st.pendingRestart, 'boolean');

      const reconn = await (await fetch(`${ctrlServer.baseUrl}/api/agent-board/reconnect`, { method: 'POST' })).json();
      assert.equal(refreshedCount, 1);
      assert.equal(reconn.cliAvailable, true);
      assert.equal(reconn.cliVersion, '1.2.3');
      assert.equal(reconn.cliError, null);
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

test('cli-status: 检测 ~/.agentboard/bin 与 PATH、解析版本号、缓存与显式刷新均正确', async () => {
  assert.equal(parseCliVersionOutput('agentboard 1.4.0'), '1.4.0');
  assert.equal(parseCliVersionOutput('v2.0.1-beta.1\nextra'), '2.0.1-beta.1');
  assert.equal(parseCliVersionOutput('{"ok":true,"data":{"version":"3.1.0"}}'), '3.1.0');
  assert.equal(parseCliVersionOutput(''), null);

  // 1. 优先命中 ~/.agentboard/bin
  const winHome = 'C:\\Users\\Demo';
  const homeBinExe = 'C:\\Users\\Demo\\.agentboard\\bin\\agentboard.exe';
  const pathBinExe = 'D:\\Tools\\agentboard.exe';
  const existingFiles = new Set([homeBinExe, pathBinExe]);
  const locatedHome = findAgentBoardBinary({
    homeDir: winHome,
    env: { PATH: 'D:\\Tools;C:\\Windows\\System32' },
    platform: 'win32',
    existsSync: (p) => existingFiles.has(p),
    statSync: () => ({ isFile: () => true }),
  });
  assert.equal(locatedHome, homeBinExe);

  // 2. ~/.agentboard/bin 不存在时回退到 PATH
  existingFiles.delete(homeBinExe);
  const locatedPath = findAgentBoardBinary({
    homeDir: winHome,
    env: { PATH: 'D:\\Tools;C:\\Windows\\System32' },
    platform: 'win32',
    existsSync: (p) => existingFiles.has(p),
    statSync: () => ({ isFile: () => true }),
  });
  assert.equal(locatedPath, pathBinExe);

  // 3. 缓存生效 + 显式 refresh 立即刷新状态 + stop 清理定时器
  let probeCalls = 0;
  let nowMs = 1_000;
  let availableOnDisk = false;
  const tracker = createCliStatusTracker(
    { logger: { info() {}, warn() {}, error() {} } },
    {},
    {
      homeDir: '/home/demo',
      env: { PATH: '/usr/local/bin' },
      platform: 'linux',
      existsSync: (p) => availableOnDisk && p === '/home/demo/.agentboard/bin/agentboard',
      statSync: () => ({ isFile: () => true }),
      runVersionCommand: async () => {
        probeCalls += 1;
        return 'agentboard 0.9.5\n';
      },
      cacheTtlMs: 30_000,
      refreshIntervalMs: 60_000,
      now: () => nowMs,
    },
  );

  const initial = await tracker.refresh();
  assert.equal(initial.available, false);
  assert.equal(initial.path, null);
  assert.equal(initial.version, null);
  assert.match(initial.error || '', /agentboard CLI/);
  assert.equal(probeCalls, 0);

  // 缓存未过期，重复 getStatus 不触发探测
  tracker.start();
  await new Promise((r) => setTimeout(r, 20));
  const callsAfterStart = probeCalls;
  nowMs += 5_000;
  const cached = tracker.getStatus();
  assert.equal(cached.available, false);
  assert.equal(probeCalls, callsAfterStart);

  // 模拟安装完成并调用显式 refresh()
  availableOnDisk = true;
  const refreshed = await tracker.refresh();
  assert.equal(refreshed.available, true);
  assert.equal(refreshed.path, '/home/demo/.agentboard/bin/agentboard');
  assert.equal(refreshed.version, '0.9.5');
  assert.equal(refreshed.error, null);
  assert.equal(probeCalls, 1);

  tracker.stop();
});

test('cordis.patch.yml 与 client.js: 仅保留 dsh-agent-board、移除 mcp-agent-board 且渲染 CLI 状态徽标与纯 SVG 图标', () => {
  const patchText = fs.readFileSync(path.join(PLUGIN_ROOT, 'cordis.patch.yml'), 'utf8');
  assert.match(patchText, /id:\s*dsh-agent-board/);
  assert.doesNotMatch(patchText, /mcp-agent-board/);
  assert.doesNotMatch(patchText, /dsh-mcp-client/);

  // 在隔离 VM 中加载 lib/client.js，校验 sidebar.panellist 契约与 main 视图 CLI 状态徽标
  const clientCode = fs.readFileSync(path.join(PLUGIN_ROOT, 'lib', 'client.js'), 'utf8');
  assert.match(clientCode, /CLI 已就绪/);
  assert.match(clientCode, /CLI 未安装/);
  assert.doesNotMatch(clientCode, /MCP 已挂载/);

  let loadedModule = null;
  let stateSeq = 0;
  const stateValues = [null, false, 0];
  const fakeReact = {
    createElement(type, props, ...children) {
      return { type, props: props || {}, children };
    },
    useCallback: (fn) => fn,
    useEffect: () => {},
    useState: (init) => {
      const idx = stateSeq++;
      return [idx in stateValues ? stateValues[idx] : init, () => {}];
    },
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

  const mainReg = registrations.find((r) => r.meta?.name === 'main');
  assert.ok(mainReg, '应注册 main 插槽');

  stateSeq = 0;
  stateValues[0] = { registered: true, cliAvailable: true, cliVersion: '1.0.0', cliPath: '~/.agentboard/bin/agentboard' };
  const readyTree = JSON.stringify(mainReg.Component());
  assert.ok(readyTree.includes('CLI 已就绪'), 'cliAvailable=true 时应渲染 CLI 已就绪徽标');
  assert.ok(readyTree.includes('"data-state":"ok"'), 'CLI 已就绪徽标应为绿色 ok 状态');

  stateSeq = 0;
  stateValues[0] = { registered: true, cliAvailable: false, cliError: 'not found' };
  const missingTree = JSON.stringify(mainReg.Component());
  assert.ok(missingTree.includes('CLI 未安装'), 'cliAvailable=false 时应渲染 CLI 未安装徽标');
  assert.ok(missingTree.includes('"data-state":"warn"'), 'CLI 未安装徽标应为黄色 warn 状态');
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

    // 双端互认：已自带中文 [只读 前缀（含前导空白）时，createSession 与 sendPromptToSession 均不叠加 [READ-ONLY MODE]
    const zhStrictPrompt = '  [只读审查模式] 严禁修改文件。\n\n请审计改动';
    await reloadedBridge.sendPromptToSession('ro-1', zhStrictPrompt);
    assert.equal(prompts.length, 4);
    assert.equal(prompts[3], zhStrictPrompt.trim());
    assert.equal(prompts[3].includes('[READ-ONLY MODE]'), false);

    const zhInteractivePrompt = '\n[只读模式（InteractiveCli）] 严禁改码。\n\n请调研架构';
    await reloadedBridge.createSession({
      taskId: 602,
      sessionTitle: '[#602][Plan] 中文前缀防重',
      prompt: zhInteractivePrompt,
      readOnlyMode: true,
      readOnlyModeKind: 'InteractiveCli',
    });
    assert.equal(prompts.length, 5);
    assert.equal(prompts[4], zhInteractivePrompt);
    assert.equal(prompts[4].includes('[READ-ONLY MODE]'), false);
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

test('dsh-bridge: getSessionUsage 归一化 Anthropic 互斥字段并恒守 0 <= cachedTokens <= inputTokens', async () => {
  let currentUsagePayload = null;
  const sessionController = {
    async getUsage() {
      return currentUsagePayload;
    },
    async state() {
      return { running: false, model: 'claude-sonnet-4' };
    },
  };
  const ctx = {
    get: (k) => (k === 'sessionController' ? sessionController : null),
    logger: { info() {}, warn() {}, error() {} },
  };
  const bridge = createDshBridge(ctx, { persist: false });

  // 1) Anthropic 原生 snake_case 互斥字段：input = raw(120) + cacheRead(2400) + cacheCreation(600) = 3120
  currentUsagePayload = {
    model: 'claude-sonnet-4',
    input_tokens: 120,
    output_tokens: 150,
    cache_read_input_tokens: 2400,
    cache_creation_input_tokens: 600,
    total_cost_usd: 0.018,
    duration_ms: 2100,
  };
  const anthropicSnake = await bridge.getSessionUsage('u-1');
  assert.equal(anthropicSnake.supported, true);
  assert.equal(anthropicSnake.inputTokens, 3120);
  assert.equal(anthropicSnake.cachedTokens, 2400);
  assert.equal(anthropicSnake.outputTokens, 150);
  assert.equal(anthropicSnake.inputTokensIncludesCached, true);
  assert.ok(anthropicSnake.cachedTokens >= 0 && anthropicSnake.cachedTokens <= anthropicSnake.inputTokens);

  // 2) Anthropic camelCase 含 cacheCreationInputTokens
  currentUsagePayload = {
    model: 'claude-opus-4',
    inputTokens: 80,
    outputTokens: 90,
    cacheReadInputTokens: 1000,
    cacheCreationInputTokens: 200,
  };
  const anthropicCamel = await bridge.getSessionUsage('u-2');
  assert.equal(anthropicCamel.inputTokens, 1280);
  assert.equal(anthropicCamel.cachedTokens, 1000);
  assert.equal(anthropicCamel.inputTokensIncludesCached, true);

  // 3) 显式标记 inputTokensIncludesCached: true 时禁止二次叠加
  currentUsagePayload = {
    model: 'claude-sonnet-4',
    input_tokens: 3120,
    output_tokens: 150,
    cache_read_input_tokens: 2400,
    cache_creation_input_tokens: 600,
    inputTokensIncludesCached: true,
  };
  const preNormalized = await bridge.getSessionUsage('u-3');
  assert.equal(preNormalized.inputTokens, 3120);
  assert.equal(preNormalized.cachedTokens, 2400);
  assert.equal(preNormalized.inputTokensIncludesCached, true);

  // 4) DeepSeek / OpenAI 包含口径保持原值
  currentUsagePayload = {
    model: 'deepseek/deepseek-reasoner',
    inputTokens: 2000,
    outputTokens: 300,
    cachedTokens: 1500,
  };
  const inclusive = await bridge.getSessionUsage('u-4');
  assert.equal(inclusive.inputTokens, 2000);
  assert.equal(inclusive.cachedTokens, 1500);
  assert.equal(inclusive.inputTokensIncludesCached, true);
});

test('dsh-bridge & bridge-routes: /health 暴露 SupportsLiveSteering 能力声明，活跃/非活跃会话原地追发返回准确状态码', async () => {
  const { ctx, sessions, calls } = createMockDshContext();
  const bridge = createDshBridge(ctx, { persist: false });
  const token = 'steer-secret-token';
  const handler = createBridgeRouteHandler({ bridge, authToken: token });
  const server = await startServer(handler);
  const authHeaders = {
    authorization: `Bearer ${token}`,
    'content-type': 'application/json',
  };

  try {
    // 1) /health 声明 supportsLiveSteering: true
    const healthResp = await fetch(`${server.baseUrl}/api/agent-board/bridge/health`, {
      headers: { authorization: `Bearer ${token}` },
    });
    assert.equal(healthResp.status, 200);
    const health = await healthResp.json();
    assert.equal(health.supportsLiveSteering, true);
    assert.equal(health.capabilities.supportsLiveSteering, true);
    assert.equal(health.capabilities.steeringDegradationReason, null);

    // 2) 创建活跃会话并发送 liveSteering 追发 → 200 live_delivered
    const createResp = await fetch(`${server.baseUrl}/api/agent-board/bridge/sessions`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ taskId: 65, title: 'Steer Test', prompt: 'init' }),
    });
    const created = await createResp.json();
    const steerOk = await fetch(`${server.baseUrl}/api/agent-board/bridge/sessions/${created.sessionId}/messages`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ prompt: '补充指令：请保留原接口签名', mode: 'steer', liveSteering: true }),
    });
    assert.equal(steerOk.status, 200);
    const steerOkBody = await steerOk.json();
    assert.equal(steerOkBody.accepted, true);
    assert.equal(steerOkBody.delivered, true);
    assert.equal(steerOkBody.deliveryChannel, 'live_delivered');
    assert.equal(calls.prompt.length, 2);

    // 3) 归档/退出会话执行 liveSteering → 409 STEERING_DEGRADED (accepted: false)
    await fetch(`${server.baseUrl}/api/agent-board/bridge/sessions/${created.sessionId}/archive`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ archived: true }),
    });
    const sessItem = sessions.get(created.sessionId);
    if (sessItem) sessItem.running = false;
    const steerDegraded = await fetch(`${server.baseUrl}/api/agent-board/bridge/sessions/${created.sessionId}/messages`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ prompt: '已退出会话追发应返回 409', mode: 'steer', liveSteering: true }),
    });
    assert.equal(steerDegraded.status, 409);
    const degradedBody = await steerDegraded.json();
    assert.equal(degradedBody.accepted, false);
    assert.equal(degradedBody.code, 'STEERING_DEGRADED');
  } finally {
    await server.close();
  }

  // 4) 缺少 controller.prompt 时 /health 声明 supportsLiveSteering: false 并返回 501 STEERING_UNSUPPORTED
  const noPromptCtx = {
    get: (k) => (k === 'sessionController' ? { async modelCatalog() { return { groups: [] }; } } : null),
    logger: { info() {}, warn() {}, error() {} },
  };
  const noPromptBridge = createDshBridge(noPromptCtx, { persist: false });
  assert.equal(noPromptBridge.getCapabilities().supportsLiveSteering, false);
  assert.ok(noPromptBridge.getCapabilities().steeringDegradationReason);
  const noPromptServer = await startServer(createBridgeRouteHandler({ bridge: noPromptBridge, authToken: token }));
  try {
    const h = await (await fetch(`${noPromptServer.baseUrl}/api/agent-board/bridge/health`, {
      headers: { authorization: `Bearer ${token}` },
    })).json();
    assert.equal(h.supportsLiveSteering, false);
    assert.equal(h.capabilities.supportsLiveSteering, false);

    const unsupResp = await fetch(`${noPromptServer.baseUrl}/api/agent-board/bridge/sessions/s-1/messages`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ prompt: 'test', liveSteering: true }),
    });
    assert.equal(unsupResp.status, 501);
    const unsupBody = await unsupResp.json();
    assert.equal(unsupBody.accepted, false);
    assert.equal(unsupBody.code, 'STEERING_UNSUPPORTED');
  } finally {
    await noPromptServer.close();
  }
});

test('dsh-bridge: 缺失 updatedAt 时 updateTimeUtc 返回 null（不假在线）、按 lastSeenAt 保持 1000 条 LRU 顺序并区分普通追发与 liveSteering', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-bridge-t77-'));
  try {
    const stateFilePath = path.join(tempDir, 'session-state.json');

    // 1) 缺失 updatedAt / updateTimeUtc 时严禁伪造当前时间，即使存在本地缓存或旧版持久化 updatedAt 也必须返回 null
    const sessions = new Map();
    const prompts = [];
    const sessionController = {
      async create() {
        const sid = `no-ts-${sessions.size + 1}`;
        sessions.set(sid, {
          sessionId: sid,
          title: '[#77] 无时间戳会话',
          running: true,
          archived: false,
        });
        return { sessionId: sid };
      },
      async prompt(req) {
        prompts.push(req);
      },
      async state({ sessionId }) {
        const item = sessions.get(sessionId);
        if (!item) {
          const err = new Error('session/not-found');
          err.code = 'session/not-found';
          throw err;
        }
        return {
          running: item.running,
          archived: item.archived,
          cancelling: item.cancelling,
          title: item.title,
          updatedAt: item.updatedAt,
          updateTimeUtc: item.updateTimeUtc,
        };
      },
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
        if (item) item.archived = false;
      },
    };
    const ctx = {
      get: (k) => (k === 'sessionController' ? sessionController : k === 'workspaceRegistry' ? workspaceRegistry : null),
      logger: { info() {}, warn() {}, error() {} },
    };

    const bridge = createDshBridge(ctx, { stateDir: tempDir });
    const created = await bridge.createSession({ taskId: 77, sessionTitle: '[#77] 无时间戳会话', prompt: 'start' });
    const statusMissingTs = await bridge.getSessionStatus(created.sessionId);
    assert.equal(statusMissingTs.runState, 'Running');
    assert.equal(statusMissingTs.updateTimeUtc, null, '缺失 state.updatedAt/updateTimeUtc 时必须返回 null 避免假在线');

    // 验证落盘结构拆分为 sourceUpdatedAt(null) 与 lastSeenAt(ISO 字符串)
    const persistedAfterCreate = JSON.parse(fs.readFileSync(stateFilePath, 'utf8'));
    const savedMeta = persistedAfterCreate.sessionMeta[created.sessionId];
    assert.equal(savedMeta.sourceUpdatedAt, null);
    assert.equal(typeof savedMeta.lastSeenAt, 'string');
    assert.equal('updatedAt' in savedMeta, false);

    // DSH 后续返回真实 state.updateTimeUtc 时透出真实值；再度缺失时仍返回 null
    sessions.get(created.sessionId).updateTimeUtc = '2026-05-01T12:00:00.000Z';
    assert.equal((await bridge.getSessionStatus(created.sessionId)).updateTimeUtc, '2026-05-01T12:00:00.000Z');
    sessions.get(created.sessionId).updateTimeUtc = undefined;
    assert.equal((await bridge.getSessionStatus(created.sessionId)).updateTimeUtc, null);

    // 2) 归档/退出/取消中会话无论是否带 liveSteering 均稳定返回 HTTP 409（以便触发透明冷启动），取消归档后恢复正常追发
    await bridge.archiveSession(created.sessionId, true);
    await assert.rejects(
      () => bridge.sendPromptToSession(created.sessionId, '即时纠偏', { liveSteering: true }),
      (err) => err?.statusCode === 409 && err?.code === 'STEERING_DEGRADED',
    );
    await assert.rejects(
      () => bridge.sendPromptToSession(created.sessionId, '普通追发续跑'),
      (err) => err?.statusCode === 409 && err?.code === 'SESSION_NOT_ACTIVE',
    );

    // 取消中（Cancelling）且不带 liveSteering 时同样返回 409
    sessions.get(created.sessionId).archived = false;
    sessions.get(created.sessionId).running = true;
    sessions.get(created.sessionId).cancelling = true;
    await assert.rejects(
      () => bridge.sendPromptToSession(created.sessionId, '取消中普通追发', { liveSteering: false }),
      (err) => err?.statusCode === 409 && err?.code === 'SESSION_NOT_ACTIVE',
    );

    // 恢复活跃/空闲状态后可正常追发
    sessions.get(created.sessionId).cancelling = false;
    sessions.get(created.sessionId).running = false;
    await bridge.archiveSession(created.sessionId, false);
    const normalFollowUp = await bridge.sendPromptToSession(created.sessionId, '普通追发续跑');
    assert.equal(normalFollowUp.accepted, true);
    assert.equal(normalFollowUp.delivered, true);
    assert.equal(prompts.at(-1).content[0].text, '普通追发续跑');

    // 3) 兼容旧版仅含 updatedAt 的持久化文件：恢复 lastSeenAt 保序 LRU，且不把旧 updatedAt 误当 sourceUpdatedAt
    const lruDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-bridge-lru-'));
    try {
      const lruFile = path.join(lruDir, 'session-state.json');
      const seededMeta = {};
      const seededTasks = {};
      const baseMs = Date.parse('2026-01-01T00:00:00.000Z');
      for (let i = 0; i < 1002; i += 1) {
        const sid = `sess-${String(i).padStart(4, '0')}`;
        const iso = new Date(baseMs + i * 1000).toISOString();
        // 混合旧版 updatedAt 与新版 lastSeenAt（sourceUpdatedAt 全部缺失/null）
        seededMeta[sid] = i < 500
          ? { taskId: String(i), title: sid, updatedAt: iso, archived: false, cancelling: false }
          : { taskId: String(i), title: sid, sourceUpdatedAt: null, lastSeenAt: iso, archived: false, cancelling: false };
        seededTasks[String(i)] = [sid];
      }
      fs.writeFileSync(lruFile, JSON.stringify({
        version: 1,
        updatedAt: new Date(baseMs + 2_000_000).toISOString(),
        taskSessions: seededTasks,
        sessionMeta: seededMeta,
      }), 'utf8');

      sessions.set('sess-0999', { sessionId: 'sess-0999', title: 'sess-0999', running: true, archived: false });
      const lruBridge = createDshBridge(ctx, { stateDir: lruDir });

      // 旧版加载的 sess-0999 无真实 state.updatedAt 时仍返回 null
      assert.equal((await lruBridge.getSessionStatus('sess-0999')).updateTimeUtc, null);

      // 新增第 1003 条触发 1000 条 LRU 裁剪：应按 lastSeenAt 淘汰最旧的 sess-0000..sess-0002，保留最新的 sess-1001 与新建会话
      const newest = await lruBridge.createSession({ taskId: 9999, sessionTitle: 'newest', prompt: 'hi' });
      const afterPrune = JSON.parse(fs.readFileSync(lruFile, 'utf8'));
      const remainingIds = Object.keys(afterPrune.sessionMeta);
      assert.equal(remainingIds.length, 1000);
      assert.equal('sess-0000' in afterPrune.sessionMeta, false);
      assert.equal('sess-0001' in afterPrune.sessionMeta, false);
      assert.equal('sess-0002' in afterPrune.sessionMeta, false);
      assert.equal('sess-0003' in afterPrune.sessionMeta, true);
      assert.equal('sess-1001' in afterPrune.sessionMeta, true);
      assert.equal(newest.sessionId in afterPrune.sessionMeta, true);
    } finally {
      fs.rmSync(lruDir, { recursive: true, force: true });
    }
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

test('dsh-bridge & bridge-routes: Delegation 会话使用独立 delegationRunId 桶与 taskId 桶隔离并支持跨重载持久化恢复', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-bridge-wfd-'));
  const token = 'wfd-secret-token';
  try {
    const { ctx, calls } = createMockDshContext();
    const bridge = createDshBridge(ctx, { stateDir: tempDir });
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

      // 1) 创建常规 Task 会话（归入 taskSessions 桶）
      const taskResp = await fetch(`${server.baseUrl}/api/agent-board/bridge/sessions`, {
        method: 'POST',
        headers: authHeaders,
        body: JSON.stringify({
          ownerKind: 'Task',
          taskId: 42,
          sessionTitle: '[#42][Dev] 常规工单会话',
          prompt: '执行工单 #42',
          worktreePath: 'D:\\Worktree\\t42',
        }),
      });
      assert.equal(taskResp.status, 200);
      const taskCreated = await taskResp.json();
      assert.equal(taskCreated.sessionId, 'sess-1');

      // 2) 创建 Depth 1 & Depth 2 Delegation 只读委派会话（归入独立 delegationSessions 桶）
      const d1Resp = await fetch(`${server.baseUrl}/api/agent-board/bridge/sessions`, {
        method: 'POST',
        headers: authHeaders,
        body: JSON.stringify({
          ownerKind: 'Delegation',
          delegationRunId: 'wfd_root_001',
          rootRunId: 'wfd_root_001',
          delegationDepth: 1,
          sessionTitle: '[WFD:wfd_root_001] explore',
          prompt: '只读探索代码架构',
          worktreePath: 'D:\\Workspace\\AgentBoard',
          readOnlyMode: true,
          readOnlyModeKind: 'InteractiveCli',
        }),
      });
      assert.equal(d1Resp.status, 200);
      const d1Created = await d1Resp.json();
      assert.equal(d1Created.sessionId, 'sess-2');
      assert.equal(d1Created.ownerKind, 'Delegation');
      assert.equal(d1Created.delegationRunId, 'wfd_root_001');
      assert.equal(d1Created.rootRunId, 'wfd_root_001');
      assert.equal(d1Created.delegationDepth, 1);
      assert.equal(d1Created.readOnlyMode, true);
      assert.match(calls.prompt[1].content[0].text, /\[READ-ONLY MODE\].*InteractiveCli/);

      const d2Resp = await fetch(`${server.baseUrl}/api/agent-board/bridge/sessions`, {
        method: 'POST',
        headers: authHeaders,
        body: JSON.stringify({
          ownerKind: 'Delegation',
          delegationRunId: 'wfd_child_002',
          rootRunId: 'wfd_root_001',
          parentRunId: 'wfd_root_001',
          delegationDepth: 2,
          sessionTitle: '[WFD:wfd_child_002] critic',
          prompt: '异构模型对抗评审',
          worktreePath: 'D:\\Workspace\\AgentBoard',
          readOnlyMode: true,
          readOnlyModeKind: 'InteractiveCli',
        }),
      });
      assert.equal(d2Resp.status, 200);
      const d2Created = await d2Resp.json();
      assert.equal(d2Created.sessionId, 'sess-3');
      assert.equal(d2Created.delegationDepth, 2);

      // 3) 桶严格隔离：delegationRunId 与 taskId 查询互不串桶
      const listTask42 = await (await fetch(`${server.baseUrl}/api/agent-board/bridge/sessions?taskId=42`, {
        headers: { authorization: `Bearer ${token}` },
      })).json();
      assert.deepEqual(listTask42.sessionIds, ['sess-1']);

      const listTask0 = await (await fetch(`${server.baseUrl}/api/agent-board/bridge/sessions?taskId=0`, {
        headers: { authorization: `Bearer ${token}` },
      })).json();
      assert.deepEqual(listTask0.sessionIds, []);

      const listD1 = await (await fetch(`${server.baseUrl}/api/agent-board/bridge/sessions?delegationRunId=wfd_root_001`, {
        headers: { authorization: `Bearer ${token}` },
      })).json();
      assert.deepEqual(listD1.sessionIds, ['sess-2']);

      const listD2 = await (await fetch(`${server.baseUrl}/api/agent-board/bridge/sessions?delegationRunId=wfd_child_002`, {
        headers: { authorization: `Bearer ${token}` },
      })).json();
      assert.deepEqual(listD2.sessionIds, ['sess-3']);

      // 4) 取消并归档 Delegation 会话后，保留 delegationRunId 元数据且不污染 taskSessions
      const cancelResp = await fetch(`${server.baseUrl}/api/agent-board/bridge/sessions/sess-3/cancel`, {
        method: 'POST',
        headers: authHeaders,
      });
      assert.equal(cancelResp.status, 200);
      const archiveResp = await fetch(`${server.baseUrl}/api/agent-board/bridge/sessions/sess-3/archive`, {
        method: 'POST',
        headers: authHeaders,
        body: JSON.stringify({ archived: true }),
      });
      assert.equal(archiveResp.status, 200);

      // 5) 核验持久化 JSON 结构与跨重载恢复
      const stateFile = path.join(tempDir, 'session-state.json');
      const persisted = JSON.parse(fs.readFileSync(stateFile, 'utf8'));
      assert.deepEqual(persisted.taskSessions, { '42': ['sess-1'] });
      assert.deepEqual(persisted.delegationSessions, {
        wfd_root_001: ['sess-2'],
        wfd_child_002: ['sess-3'],
      });
      assert.equal('taskId' in persisted.sessionMeta['sess-2'], false);
      assert.equal(persisted.sessionMeta['sess-2'].delegationRunId, 'wfd_root_001');
      assert.equal(persisted.sessionMeta['sess-3'].parentRunId, 'wfd_root_001');
      assert.equal(persisted.sessionMeta['sess-3'].archived, true);

      const reloadedBridge = createDshBridge(ctx, { stateDir: tempDir });
      assert.deepEqual((await reloadedBridge.listTaskSessions(42)).sessionIds, ['sess-1']);
      assert.deepEqual((await reloadedBridge.listTaskSessions(0)).sessionIds, []);
      assert.deepEqual((await reloadedBridge.listDelegationSessions('wfd_root_001')).sessionIds, ['sess-2']);
      assert.deepEqual((await reloadedBridge.listDelegationSessions('wfd_child_002')).sessionIds, ['sess-3']);
    } finally {
      await server.close();
    }
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

test('dsh-bridge: sendPromptToSession 并发期间保留 archived 与 cancelling 状态不被覆盖', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-bridge-race-'));
  try {
    const { ctx } = createMockDshContext();
    const controller = ctx.get('sessionController');
    const bridge = createDshBridge(ctx, { stateDir: tempDir });

    const created1 = await bridge.createSession({
      taskId: 101,
      sessionTitle: '[#101] 并发归档保护',
      prompt: '首轮提示词',
    });
    const created2 = await bridge.createSession({
      taskId: 102,
      sessionTitle: '[#102] 并发取消保护',
      prompt: '首轮提示词',
    });

    // 1) 在 sendPromptToSession 的 controller.prompt 挂起期间并发执行 archiveSession(true)
    let releasePrompt1;
    let prompt1Entered;
    const prompt1EnteredPromise = new Promise((resolve) => { prompt1Entered = resolve; });
    const origPrompt = controller.prompt;
    controller.prompt = async (req) => {
      if (req.sessionId === created1.sessionId) {
        prompt1Entered();
        await new Promise((resolve) => { releasePrompt1 = resolve; });
        return;
      }
      return origPrompt(req);
    };

    const send1Promise = bridge.sendPromptToSession(created1.sessionId, '追发消息1', { liveSteering: true });
    await prompt1EnteredPromise;
    await bridge.archiveSession(created1.sessionId, true);
    releasePrompt1();
    const send1Res = await send1Promise;
    assert.equal(send1Res.delivered, true);

    const stateAfterArchive = JSON.parse(fs.readFileSync(path.join(tempDir, 'session-state.json'), 'utf8'));
    assert.equal(stateAfterArchive.sessionMeta[created1.sessionId].archived, true, '并发归档标志不得被 sendPromptToSession 抹平');

    // 2) 在 sendPromptToSession 的 controller.prompt 挂起期间并发执行 cancelSession
    let releasePrompt2;
    let prompt2Entered;
    const prompt2EnteredPromise = new Promise((resolve) => { prompt2Entered = resolve; });
    controller.prompt = async (req) => {
      if (req.sessionId === created2.sessionId) {
        prompt2Entered();
        await new Promise((resolve) => { releasePrompt2 = resolve; });
        return;
      }
      return origPrompt(req);
    };

    const send2Promise = bridge.sendPromptToSession(created2.sessionId, '追发消息2', { liveSteering: true });
    await prompt2EnteredPromise;
    await bridge.cancelSession(created2.sessionId);
    releasePrompt2();
    const send2Res = await send2Promise;
    assert.equal(send2Res.delivered, true);

    const stateAfterCancel = JSON.parse(fs.readFileSync(path.join(tempDir, 'session-state.json'), 'utf8'));
    assert.equal(stateAfterCancel.sessionMeta[created2.sessionId].cancelling, true, '并发取消标志不得被 sendPromptToSession 抹平');
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

test('dsh-bridge: createSession 首轮 prompt 失败时自动归档孤儿会话并清理内存与磁盘元数据', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-bridge-orphan-'));
  try {
    const { ctx, calls } = createMockDshContext();
    const controller = ctx.get('sessionController');
    controller.prompt = async () => {
      throw new Error('simulated initial prompt failure');
    };

    const bridge = createDshBridge(ctx, { stateDir: tempDir });
    await assert.rejects(
      () => bridge.createSession({
        taskId: 88,
        sessionTitle: '[#88] 首轮失败孤儿清理',
        prompt: '触发首轮异常',
      }),
      /simulated initial prompt failure/,
    );

    assert.equal(calls.archive.length, 1, '首轮 prompt 失败应尝试归档孤儿会话');
    assert.deepEqual(calls.archive[0], { sessionId: 'sess-1', opts: { stopActivity: true } });

    const listed = await bridge.listTaskSessions(88);
    // mock list() 仍包含未删除的远端条目，这里重点验证桥接自身元数据与持久化文件已清零
    const stateFile = path.join(tempDir, 'session-state.json');
    const persisted = JSON.parse(fs.readFileSync(stateFile, 'utf8'));
    assert.equal('sess-1' in persisted.sessionMeta, false, '孤儿会话元数据应被清理');
    assert.equal('88' in persisted.taskSessions, false, '孤儿工单会话索引桶应被清理');
    assert.ok(Array.isArray(listed.sessionIds));

    // 当 workspaceRegistry 不可用时降级调用 controller.cancel
    const noRegistryCtx = {
      get: (k) => (k === 'sessionController' ? controller : null),
      logger: { info() {}, warn() {}, error() {} },
    };
    const fallbackBridge = createDshBridge(noRegistryCtx, { stateDir: tempDir });
    await assert.rejects(
      () => fallbackBridge.createSession({
        ownerKind: 'Delegation',
        delegationRunId: 'wfd_orphan_1',
        sessionTitle: '[WFD:wfd_orphan_1] 孤儿委派',
        prompt: '触发首轮异常',
      }),
      /simulated initial prompt failure/,
    );

    assert.ok(calls.cancel.includes('sess-2'), '无 workspaceRegistry 时应降级调用 controller.cancel 清理孤儿会话');
    const persistedAfterDelegation = JSON.parse(fs.readFileSync(stateFile, 'utf8'));
    assert.equal('sess-2' in persistedAfterDelegation.sessionMeta, false);
    assert.equal('wfd_orphan_1' in persistedAfterDelegation.delegationSessions, false);
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});




