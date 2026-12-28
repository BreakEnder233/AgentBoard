import { BRIDGE_PREFIX } from './config.js';
import { isAuthorizedBearer, parseRequestUrl, readJsonBody, sendJson } from './http-utils.js';
import { formatPluginTag, getLivePluginInfo } from './plugin-info.js';

/**
 * 去除前缀得到桥接子路径（始终以 "/" 开头）。
 * @param {string} pathname
 * @param {string} prefix
 * @returns {string}
 */
function extractSubPath(pathname, prefix) {
  if (pathname === prefix) return '/';
  if (pathname.startsWith(`${prefix}/`)) {
    return pathname.slice(prefix.length) || '/';
  }
  return pathname;
}

/**
 * 创建 /api/agent-board/bridge/* 路由处理器（覆盖全部 8 个远程桥接端点）。
 * @param {{
 *   bridge: ReturnType<import('./dsh-bridge.js').createDshBridge>,
 *   authToken: string,
 *   prefix?: string,
 *   getOrigin?: () => string,
 *   getPluginInfo?: () => ReturnType<typeof getLivePluginInfo>,
 * }} options
 */
export function createBridgeRouteHandler(options) {
  const {
    bridge,
    authToken,
    prefix = BRIDGE_PREFIX,
    getOrigin = () => 'http://127.0.0.1',
    getPluginInfo = getLivePluginInfo,
  } = options;

  return async function handleBridgeRequest(req, res) {
    if (!isAuthorizedBearer(req, authToken)) {
      sendJson(res, 401, { error: '未授权：缺少或无效的 Bearer 令牌' });
      return;
    }

    const method = String(req.method || 'GET').toUpperCase();
    const url = parseRequestUrl(req);
    const subPath = extractSubPath(url.pathname, prefix).replace(/\/+$/, '') || '/';

    try {
      // 1. GET /health
      if (method === 'GET' && subPath === '/health') {
        const models = await bridge.listModels();
        const pluginInfo = getPluginInfo() || {};
        const tag = formatPluginTag(pluginInfo);
        const capabilities = typeof bridge.getCapabilities === 'function'
          ? bridge.getCapabilities()
          : { supportsLiveSteering: true, steeringDegradationReason: null };
        sendJson(res, 200, {
          ok: true,
          statusSummary: `已连接 DeepSeek Harness Desktop（${getOrigin()}，${models.length} 个模型，${tag}）`,
          pluginVersion: pluginInfo.pluginVersion ?? null,
          pluginCodeHash: pluginInfo.codeHash ?? null,
          pluginLoadedAt: pluginInfo.loadedAt ?? null,
          pluginBuildTime: pluginInfo.buildTime ?? null,
          pendingRestart: Boolean(pluginInfo.pendingRestart),
          supportsLiveSteering: Boolean(capabilities.supportsLiveSteering),
          steeringDegradationReason: capabilities.steeringDegradationReason ?? null,
          capabilities,
          models,
        });
        return;
      }

      // 2. POST /sessions
      if (method === 'POST' && subPath === '/sessions') {
        const body = await readJsonBody(req);
        const result = await bridge.createSession(body);
        sendJson(res, 200, result);
        return;
      }

      // 3. GET /sessions?taskId=<id> 或 GET /sessions?delegationRunId=<wfdId>
      if (method === 'GET' && subPath === '/sessions') {
        const delegationRunId = (url.searchParams.get('delegationRunId') || '').trim();
        if (delegationRunId) {
          const result = typeof bridge.listDelegationSessions === 'function'
            ? await bridge.listDelegationSessions(delegationRunId)
            : { sessionIds: [] };
          sendJson(res, 200, result);
          return;
        }

        const taskId = url.searchParams.get('taskId') || '';
        const result = await bridge.listTaskSessions(taskId);
        sendJson(res, 200, result);
        return;
      }

      // 匹配 /sessions/<sessionId> 及其子动作
      if (subPath.startsWith('/sessions/')) {
        const rest = subPath.slice('/sessions/'.length);
        const segments = rest.split('/').filter(Boolean);
        if (segments.length === 0) {
          sendJson(res, 404, { error: '未找到匹配的桥接接口' });
          return;
        }

        let sessionId;
        try {
          sessionId = decodeURIComponent(segments[0]);
        } catch {
          sendJson(res, 400, { error: '无效的 sessionId 编码' });
          return;
        }

        // 4. GET /sessions/<sessionId>
        if (method === 'GET' && segments.length === 1) {
          const status = await bridge.getSessionStatus(sessionId);
          sendJson(res, 200, status);
          return;
        }

        // 4.5 GET /sessions/<sessionId>/usage
        if (method === 'GET' && segments.length === 2 && segments[1] === 'usage') {
          const usage = await bridge.getSessionUsage(sessionId);
          sendJson(res, 200, usage);
          return;
        }

        // 5. POST /sessions/<sessionId>/cancel
        if (method === 'POST' && segments.length === 2 && segments[1] === 'cancel') {
          const result = await bridge.cancelSession(sessionId);
          sendJson(res, 200, result);
          return;
        }

        // 6. POST /sessions/<sessionId>/archive
        if (method === 'POST' && segments.length === 2 && segments[1] === 'archive') {
          const body = await readJsonBody(req);
          const archived = body?.archived !== undefined ? Boolean(body.archived) : true;
          const result = await bridge.archiveSession(sessionId, archived);
          sendJson(res, 200, result);
          return;
        }

        // 7. POST /sessions/<sessionId>/merged
        if (method === 'POST' && segments.length === 2 && segments[1] === 'merged') {
          const body = await readJsonBody(req);
          const result = await bridge.markSessionMerged(sessionId, body || {});
          sendJson(res, 200, result);
          return;
        }

        // 8. POST /sessions/<sessionId>/messages
        if (method === 'POST' && segments.length === 2 && segments[1] === 'messages') {
          const body = await readJsonBody(req);
          const liveSteering = Boolean(body?.liveSteering || body?.mode === 'steer');
          const result = await bridge.sendPromptToSession(
            sessionId,
            body?.prompt ?? body?.text ?? '',
            { liveSteering },
          );
          sendJson(res, 200, result);
          return;
        }
      }

      sendJson(res, 404, { error: `未找到桥接路由：${method} ${subPath}` });
    } catch (err) {
      const statusCode = Number.isInteger(err?.statusCode) ? err.statusCode : 500;
      const errPayload = {
        error: err?.message || '桥接请求执行失败',
      };
      if (err?.code) {
        errPayload.code = err.code;
        if (statusCode === 409 || statusCode === 501 || statusCode === 404) {
          errPayload.accepted = false;
        }
      }
      sendJson(res, statusCode, errPayload);
    }
  };
}

/**
 * 创建 /api/agent-board/status 与 /api/agent-board/reconnect 处理器。
 * @param {{
 *   registrar: any,
 *   getCliStatus: () => { available: boolean, path: string | null, version: string | null, error: string | null },
 *   refreshCliStatus?: () => Promise<unknown>,
 *   getPluginInfo?: () => ReturnType<typeof getLivePluginInfo>,
 * }} options
 */
export function createControlRouteHandlers({ registrar, getCliStatus, refreshCliStatus, getPluginInfo = getLivePluginInfo }) {
  function buildSnapshot() {
    const reg = registrar.getStatus();
    const cli = typeof getCliStatus === 'function' ? getCliStatus() : null;
    const fallbackPlugin = getPluginInfo() || {};
    return {
      pluginVersion: fallbackPlugin.pluginVersion ?? null,
      pluginCodeHash: fallbackPlugin.codeHash ?? null,
      pluginLoadedAt: fallbackPlugin.loadedAt ?? null,
      pluginBuildTime: fallbackPlugin.buildTime ?? null,
      pendingRestart: Boolean(fallbackPlugin.pendingRestart),
      ...reg,
      cliAvailable: Boolean(cli?.available),
      cliPath: cli?.path ?? null,
      cliVersion: cli?.version ?? null,
      cliError: cli?.error ?? null,
    };
  }

  return {
    handleStatus: async (_req, res) => {
      sendJson(res, 200, buildSnapshot());
    },
    handleReconnect: async (_req, res) => {
      await Promise.all([
        registrar.registerOnce(),
        typeof refreshCliStatus === 'function' ? refreshCliStatus() : Promise.resolve(),
      ]);
      sendJson(res, 200, buildSnapshot());
    },
  };
}
