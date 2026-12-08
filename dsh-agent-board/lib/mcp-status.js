import {
  MCP_CLIENT_PACKAGE_NAME,
  MCP_CLIENT_PLUGIN_ID,
  MCP_SERVER_NAME,
  PLUGIN_NAME,
} from './config.js';

const AGENT_BOARD_TOOL_MARKERS = ['open_agent_board', 'board_get_snapshot', 'board_list_tasks'];
const MAX_GRAPH_WALK_NODES = 256;

function logMessage(ctx, level, message) {
  try {
    const fn = ctx?.logger?.[level];
    if (typeof fn === 'function') {
      fn.call(ctx.logger, message);
    }
  } catch {
    // 忽略日志输出异常
  }
}

function getServiceSafe(ctx, key) {
  try {
    if (typeof ctx?.get === 'function') {
      return ctx.get(key) ?? null;
    }
    return ctx?.[key] ?? null;
  } catch {
    return null;
  }
}

function iterateCollection(collection) {
  if (!collection || typeof collection !== 'object') return [];
  if (collection instanceof Map) {
    return Array.from(collection.entries());
  }
  if (collection instanceof Set || Array.isArray(collection)) {
    return Array.from(collection).map((value, idx) => [String(idx), value]);
  }
  try {
    return Object.entries(collection);
  } catch {
    return [];
  }
}

function isDisposedStatus(status) {
  return status === 4 || status === 'disposed' || status === 'DISPOSED';
}

function isFailedStatus(status) {
  return status === 3 || status === 'failed' || status === 'FAILED' || status === 'error';
}

function isPendingStatus(status) {
  return status === 0 || status === 1 || status === 'pending' || status === 'loading' || status === 'PENDING' || status === 'LOADING';
}

function formatError(err) {
  if (!err) return '';
  if (typeof err === 'string') return err;
  return String(err?.message || err);
}

function isTargetMcpConfig(cfg, pluginId, pluginName, expectedUrl) {
  if (pluginId === MCP_CLIENT_PLUGIN_ID) return true;
  if (cfg && typeof cfg === 'object') {
    if (cfg.serverName === MCP_SERVER_NAME) return true;
    if (typeof cfg.url === 'string' && expectedUrl && cfg.url.replace(/\/+$/, '') === expectedUrl.replace(/\/+$/, '')) {
      return true;
    }
  }
  if (typeof pluginName === 'string' && pluginName.includes('dsh-mcp-client') && cfg?.serverName === MCP_SERVER_NAME) {
    return true;
  }
  return false;
}

function evaluateForkRecord(fork, configObj, fallbackUrl) {
  const url = typeof configObj?.url === 'string' && configObj.url.trim()
    ? configObj.url.trim()
    : fallbackUrl;
  const status = fork?.status;

  if (isDisposedStatus(status)) {
    return null;
  }

  const errText = formatError(fork?.error);
  if (errText || isFailedStatus(status)) {
    return {
      registered: false,
      state: 'failed',
      mode: 'dsh-mcp-client',
      url,
      error: `MCP 客户端插件 "${MCP_CLIENT_PLUGIN_ID}" 启动失败：${errText || String(status)}`,
    };
  }

  if (isPendingStatus(status)) {
    return {
      registered: false,
      state: 'pending',
      mode: 'dsh-mcp-client',
      url,
      error: `MCP 客户端插件 "${MCP_CLIENT_PLUGIN_ID}" 正在初始化...`,
    };
  }

  if (fork && fork.active === false) {
    return {
      registered: false,
      state: 'failed',
      mode: 'dsh-mcp-client',
      url,
      error: `MCP 客户端插件 "${MCP_CLIENT_PLUGIN_ID}" 未处于活跃状态`,
    };
  }

  return {
    registered: true,
    state: 'connected',
    mode: 'dsh-mcp-client',
    url,
    error: null,
  };
}

/**
 * 从 Cordis loader.entries 中探测 mcp-agent-board 插件实例状态。
 */
function inspectFromLoaderEntries(ctx, expectedUrl) {
  const loader = getServiceSafe(ctx, 'loader') ?? ctx?.root?.loader ?? null;
  const entries = loader?.entries ?? loader?.scopes ?? null;
  if (!entries) return null;

  for (const [key, entry] of iterateCollection(entries)) {
    if (!entry || typeof entry !== 'object') continue;
    const pluginId = String(entry.id || entry.options?.id || key || '').trim();
    const pluginName = String(entry.options?.name || entry.name || '').trim();
    const cfg = entry.options?.config ?? entry.config ?? entry.fork?.config ?? null;
    if (!isTargetMcpConfig(cfg, pluginId, pluginName, expectedUrl)) continue;

    if (entry.options?.disabled === true || entry.disabled === true) {
      return {
        registered: false,
        state: 'unmounted',
        mode: 'dsh-mcp-client',
        url: typeof cfg?.url === 'string' ? cfg.url : expectedUrl,
        error: `MCP 客户端插件 "${MCP_CLIENT_PLUGIN_ID}" 已被禁用，请在 DSH 插件配置中启用`,
      };
    }

    const fork = entry.fork ?? entry;
    const evaluated = evaluateForkRecord(fork, cfg, expectedUrl);
    if (evaluated) return evaluated;
  }

  return null;
}

/**
 * 从 Cordis registry / scope 树中探测 @deepseek-ai/dsh-mcp-client 实例。
 */
function inspectFromCordisRegistry(ctx, expectedUrl) {
  const root = ctx?.root ?? ctx;
  const seeds = [];

  if (root?.registry) {
    for (const [, scope] of iterateCollection(root.registry)) {
      seeds.push(scope);
    }
  }
  if (root?.scope) {
    seeds.push(root.scope);
  }

  const visited = new Set();
  const queue = [...seeds];
  let walked = 0;

  while (queue.length > 0 && walked < MAX_GRAPH_WALK_NODES) {
    const node = queue.shift();
    if (!node || typeof node !== 'object' || visited.has(node)) continue;
    visited.add(node);
    walked += 1;

    const pluginId = String(node.id || node.options?.id || '').trim();
    const pluginName = String(node.runtime?.name || node.name || node.plugin?.name || '').trim();
    const cfg = node.config ?? node.options?.config ?? null;

    if (isTargetMcpConfig(cfg, pluginId, pluginName, expectedUrl)) {
      const evaluated = evaluateForkRecord(node, cfg, expectedUrl);
      if (evaluated) return evaluated;
    }

    for (const childList of [node.children, node.forks, node.scopes]) {
      for (const [, child] of iterateCollection(childList)) {
        if (child && typeof child === 'object' && !visited.has(child)) {
          queue.push(child);
        }
      }
    }
  }

  return null;
}

/**
 * 从 DSH 工具目录或 MCP 资源注册表反查 AgentBoard MCP 工具是否已就绪。
 */
function inspectFromHostServices(ctx, expectedUrl) {
  for (const serviceKey of ['toolRegistry', 'tools']) {
    const svc = getServiceSafe(ctx, serviceKey);
    if (!svc) continue;
    try {
      const rawTools = typeof svc.list === 'function'
        ? svc.list()
        : typeof svc.getAll === 'function'
          ? svc.getAll()
          : svc.tools ?? svc;
      for (const [key, item] of iterateCollection(rawTools)) {
        const name = String(item?.name || item?.id || key || '');
        if (AGENT_BOARD_TOOL_MARKERS.some((marker) => name === marker || name.endsWith(`_${marker}`) || name.endsWith(`:${marker}`))) {
          return {
            registered: true,
            state: 'connected',
            mode: 'dsh-mcp-client',
            url: expectedUrl,
            error: null,
          };
        }
      }
    } catch {
      // 忽略只读探测异常
    }
  }

  const mcpResources = getServiceSafe(ctx, 'mcpResources');
  if (mcpResources && typeof mcpResources === 'object') {
    for (const prop of ['servers', 'providers', 'registry']) {
      for (const [key, value] of iterateCollection(mcpResources[prop])) {
        if (key === MCP_SERVER_NAME || value?.serverName === MCP_SERVER_NAME) {
          return {
            registered: true,
            state: 'connected',
            mode: 'dsh-mcp-client',
            url: expectedUrl,
            error: null,
          };
        }
      }
    }
  }

  return null;
}

/**
 * 创建 MCP 挂载状态追踪器。
 * 优先探测由 cordis.patch.yml 插入的 @deepseek-ai/dsh-mcp-client 实例；
 * 仅在宿主实际提供 mcpManager 且未通过 dsh-mcp-client 挂载时才回退调用 mcpManager.register；
 * 绝不通过无反馈的 ctx.inject(['mcpManager']) 静默失效。
 * @param {any} ctx
 * @param {{ serverUrl: string }} config
 */
export function createMcpStatusTracker(ctx, config) {
  const expectedUrl = `${config.serverUrl}/mcp`;
  let legacyUnregister = null;
  let deferredCheckTimer = null;
  let disposed = false;
  /** @type {{ registered: boolean, state: string, mode: string, url: string, error: string | null } | null} */
  let legacyState = null;

  function detectClientMount() {
    return inspectFromLoaderEntries(ctx, expectedUrl)
      || inspectFromCordisRegistry(ctx, expectedUrl)
      || inspectFromHostServices(ctx, expectedUrl);
  }

  function logDetected(detected) {
    if (detected.registered) {
      logMessage(ctx, 'info', `[${PLUGIN_NAME}] 检测到 MCP 客户端已挂载（${detected.mode} -> ${detected.url}）`);
      if (detected.url && detected.url.replace(/\/+$/, '') !== expectedUrl.replace(/\/+$/, '')) {
        logMessage(
          ctx,
          'warn',
          `[${PLUGIN_NAME}] MCP 客户端地址（${detected.url}）与当前 AGENTBOARD_SERVER_URL（${expectedUrl}）不一致，如需自定义端口请在 DSH Profile 的 cordis.patch.yml 中覆盖 ${MCP_CLIENT_PLUGIN_ID} 的 config.url`,
        );
      }
    } else {
      logMessage(ctx, 'warn', `[${PLUGIN_NAME}] MCP 客户端状态异常：${detected.error}`);
    }
  }

  function start() {
    disposed = false;
    const detected = detectClientMount();
    if (detected) {
      logDetected(detected);
      return;
    }

    // 仅在宿主同步存在 mcpManager 时才尝试回退注册，避免 ctx.inject 永久静默挂起
    const mcpManager = getServiceSafe(ctx, 'mcpManager');
    if (mcpManager && typeof mcpManager.register === 'function') {
      try {
        legacyUnregister = mcpManager.register(MCP_SERVER_NAME, {
          transport: 'streamable-http',
          url: expectedUrl,
          headers: {},
          enabled: true,
          toolCallTimeoutMs: 600000,
          startupTimeoutMs: 30000,
          closeTimeoutMs: 5000,
        });
        legacyState = {
          registered: true,
          state: 'connected',
          mode: 'mcp-manager',
          url: expectedUrl,
          error: null,
        };
        logMessage(ctx, 'info', `[${PLUGIN_NAME}] 已通过宿主 mcpManager 注册 MCP 服务 "${MCP_SERVER_NAME}"（${expectedUrl}）`);
      } catch (err) {
        const message = formatError(err) || '未知异常';
        legacyState = {
          registered: false,
          state: 'failed',
          mode: 'mcp-manager',
          url: expectedUrl,
          error: `通过 mcpManager 注册 MCP 失败：${message}`,
        };
        logMessage(ctx, 'warn', `[${PLUGIN_NAME}] ${legacyState.error}`);
      }
      return;
    }

    // 同批 cordis.patch.yml 中的 mcp-agent-board 可能在本插件之后初始化，延迟复检再输出诊断日志
    deferredCheckTimer = setTimeout(() => {
      deferredCheckTimer = null;
      if (disposed) return;
      const lateDetected = detectClientMount();
      if (lateDetected) {
        logDetected(lateDetected);
        return;
      }
      logMessage(
        ctx,
        'warn',
        `[${PLUGIN_NAME}] 未检测到 ${MCP_CLIENT_PACKAGE_NAME}（id: ${MCP_CLIENT_PLUGIN_ID}）挂载且宿主无 mcpManager 服务；请确认 cordis.patch.yml 已生效并完整重启 DeepSeek Harness Desktop`,
      );
    }, 1500);
    if (typeof deferredCheckTimer.unref === 'function') {
      deferredCheckTimer.unref();
    }
  }

  function stop() {
    disposed = true;
    if (deferredCheckTimer !== null) {
      clearTimeout(deferredCheckTimer);
      deferredCheckTimer = null;
    }
    if (typeof legacyUnregister === 'function') {
      try {
        legacyUnregister();
      } catch {
        // 忽略卸载清理异常
      }
      legacyUnregister = null;
    }
    if (legacyState) {
      legacyState = {
        ...legacyState,
        registered: false,
        state: 'unmounted',
      };
    }
  }

  function getStatus() {
    const detected = detectClientMount();
    if (detected) {
      return detected;
    }
    if (legacyState) {
      return { ...legacyState };
    }
    return {
      registered: false,
      state: 'unmounted',
      mode: 'none',
      url: expectedUrl,
      error: `未检测到 MCP 客户端插件 "${MCP_CLIENT_PLUGIN_ID}"（${MCP_CLIENT_PACKAGE_NAME}），请确认 cordis.patch.yml 已生效并完整重启 DSH`,
    };
  }

  return {
    start,
    stop,
    getStatus,
  };
}
