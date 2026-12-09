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
  if (typeof collection[Symbol.iterator] === 'function') {
    try {
      return Array.from(collection).map((value, idx) => [String(idx), value]);
    } catch {
      return [];
    }
  }
  try {
    return Object.entries(collection);
  } catch {
    return [];
  }
}

function isDisposedStatus(status) {
  return status === 4
    || status === 5
    || status === 'disposed'
    || status === 'DISPOSED'
    || status === 'unloading'
    || status === 'UNLOADING';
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

function matchesPluginId(pluginId) {
  if (!pluginId) return false;
  return pluginId === MCP_CLIENT_PLUGIN_ID || pluginId.endsWith(`:${MCP_CLIENT_PLUGIN_ID}`);
}

function isTargetMcpConfig(cfg, pluginId, pluginName, expectedUrl, extraPluginId = '') {
  if (matchesPluginId(pluginId) || matchesPluginId(extraPluginId)) return true;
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

function matchesAgentBoardToolName(name) {
  if (!name) return false;
  if (name.startsWith(`mcp__${MCP_SERVER_NAME}__`)) return true;
  return AGENT_BOARD_TOOL_MARKERS.some(
    (marker) => name === marker || name.endsWith(`__${marker}`) || name.endsWith(`_${marker}`) || name.endsWith(`:${marker}`),
  );
}

function resolveEntryUrl(configObj, fallbackUrl) {
  return typeof configObj?.url === 'string' && configObj.url.trim()
    ? configObj.url.trim()
    : fallbackUrl;
}

/**
 * 若 @deepseek-ai/dsh-mcp-client 模块命名空间暴露了官方 connectionStatusOf(fiber)，
 * 优先读取真实的 MCP 连接状态（connected / connecting / reconnecting / failed / closed）。
 */
function evaluateConnectionStatus(entry, runtimeNode, url) {
  const fn = entry?.moduleNamespace?.connectionStatusOf;
  if (typeof fn !== 'function' || !runtimeNode) return null;

  let conn = null;
  try {
    const handle = fn(runtimeNode);
    conn = typeof handle?.current === 'function' ? handle.current() : null;
  } catch {
    return null;
  }
  if (!conn || typeof conn !== 'object' || typeof conn.state !== 'string') return null;

  switch (conn.state) {
    case 'connected':
      return {
        registered: true,
        state: 'connected',
        mode: 'dsh-mcp-client',
        url,
        error: null,
      };
    case 'connecting':
      return {
        registered: false,
        state: 'pending',
        mode: 'dsh-mcp-client',
        url,
        error: `MCP 客户端插件 "${MCP_CLIENT_PLUGIN_ID}" 正在连接 AgentBoard MCP 服务...`,
      };
    case 'reconnecting': {
      const detail = formatError(conn.lastError);
      return {
        registered: false,
        state: 'pending',
        mode: 'dsh-mcp-client',
        url,
        error: detail
          ? `MCP 客户端插件 "${MCP_CLIENT_PLUGIN_ID}" 正在重连：${detail}`
          : `MCP 客户端插件 "${MCP_CLIENT_PLUGIN_ID}" 正在重连...`,
      };
    }
    case 'waiting-credentials': {
      const detail = formatError(conn.lastError);
      return {
        registered: false,
        state: 'failed',
        mode: 'dsh-mcp-client',
        url,
        error: `MCP 客户端插件 "${MCP_CLIENT_PLUGIN_ID}" 等待凭据${detail ? `：${detail}` : ''}`,
      };
    }
    case 'failed': {
      const detail = formatError(conn.lastError) || String(conn.reason || 'failed');
      return {
        registered: false,
        state: 'failed',
        mode: 'dsh-mcp-client',
        url,
        error: `MCP 客户端插件 "${MCP_CLIENT_PLUGIN_ID}" 连接失败：${detail}`,
      };
    }
    case 'closed':
      return {
        registered: false,
        state: 'unmounted',
        mode: 'dsh-mcp-client',
        url,
        error: `MCP 客户端插件 "${MCP_CLIENT_PLUGIN_ID}" 连接已关闭`,
      };
    default:
      return null;
  }
}

function evaluateRuntimeRecord(node, configObj, fallbackUrl) {
  const url = resolveEntryUrl(configObj, fallbackUrl);
  // Cordis Fiber 使用 state（FiberState: 0..5），旧版或自定义 fork 使用 status
  const status = node?.state ?? node?.status;

  if (isDisposedStatus(status) || (node && node.uid === null)) {
    return null;
  }

  const errText = formatError(node?.error ?? node?._error);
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

  if (node && node.active === false) {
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

function evaluateEntryRecord(entry, key, expectedUrl) {
  if (!entry || typeof entry !== 'object') return null;

  const optionId = String(entry.options?.id || '').trim();
  const fullId = String(entry.id || key || '').trim();
  const pluginName = String(entry.options?.name || entry.name || '').trim();
  const cfg = entry.options?.config
    ?? entry.config
    ?? entry.fiber?.effectiveConfig
    ?? entry.fiber?.config
    ?? entry.fork?.config
    ?? null;

  if (!isTargetMcpConfig(cfg, optionId || fullId, pluginName, expectedUrl, fullId)) {
    return null;
  }

  const url = resolveEntryUrl(cfg, expectedUrl);

  if (entry.disabled === true || entry.options?.disabled === true) {
    return {
      registered: false,
      state: 'unmounted',
      mode: 'dsh-mcp-client',
      url,
      error: `MCP 客户端插件 "${MCP_CLIENT_PLUGIN_ID}" 已被禁用，请在 DSH 插件配置中启用`,
    };
  }

  const runtimeNode = entry.fiber ?? entry.fork ?? null;
  const connEvaluated = evaluateConnectionStatus(entry, runtimeNode, url);
  if (connEvaluated) return connEvaluated;

  if (!runtimeNode && entry._initTask) {
    return {
      registered: false,
      state: 'pending',
      mode: 'dsh-mcp-client',
      url,
      error: `MCP 客户端插件 "${MCP_CLIENT_PLUGIN_ID}" 正在初始化...`,
    };
  }

  return evaluateRuntimeRecord(runtimeNode ?? entry, cfg, expectedUrl);
}

/**
 * 从 DSH 官方 configEditor.entries() 中探测 mcp-agent-board 插件实例状态。
 * 在 DSH 0.2.1-rc.5+ 中 configEditor 是公开宿主服务，返回的 Entry 包含 options / disabled / fiber / moduleNamespace。
 */
function inspectFromConfigEditor(ctx, expectedUrl, probes) {
  const configEditor = getServiceSafe(ctx, 'configEditor');
  if (!configEditor) {
    probes.push('configEditor:不可用');
    return null;
  }

  let rawEntries = null;
  try {
    rawEntries = typeof configEditor.entries === 'function'
      ? configEditor.entries()
      : configEditor.entries ?? null;
  } catch (err) {
    probes.push(`configEditor:异常(${formatError(err) || 'error'})`);
    return null;
  }

  if (!rawEntries) {
    probes.push('configEditor:无entries');
    return null;
  }

  let count = 0;
  for (const [key, entry] of iterateCollection(rawEntries)) {
    count += 1;
    const evaluated = evaluateEntryRecord(entry, key, expectedUrl);
    if (evaluated) return evaluated;
  }

  probes.push(`configEditor:未命中(${count}项)`);
  return null;
}

/**
 * 从 DSH 工具注册表（@deepseek-ai/dsh-tools 的 tools 服务）反查 AgentBoard MCP 工具是否已就绪。
 * 官方公开 API 为 tools.get(name) 与 tools.definitions()，MCP 工具命名规范为 mcp__<serverName>__<rawName>。
 */
function inspectFromHostTools(ctx, expectedUrl, probes) {
  let foundAnyService = false;

  for (const serviceKey of ['tools', 'toolRegistry']) {
    const svc = getServiceSafe(ctx, serviceKey);
    if (!svc) continue;
    foundAnyService = true;

    try {
      // 1. 直接按官方文档 tools.get(name) 探测 mcp__agent-board__<tool> 及裸工具名
      if (typeof svc.get === 'function') {
        for (const marker of AGENT_BOARD_TOOL_MARKERS) {
          if (svc.get(`mcp__${MCP_SERVER_NAME}__${marker}`) || svc.get(marker)) {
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

      // 2. 枚举 tools.definitions() / schemas() 或兼容旧版 list() / getAll() / tools 字段
      const rawTools = typeof svc.definitions === 'function'
        ? svc.definitions()
        : typeof svc.schemas === 'function'
          ? svc.schemas()
          : typeof svc.list === 'function'
            ? svc.list()
            : typeof svc.getAll === 'function'
              ? svc.getAll()
              : svc.tools ?? null;

      if (rawTools) {
        for (const [key, item] of iterateCollection(rawTools)) {
          const name = String(item?.name || item?.id || key || '');
          if (matchesAgentBoardToolName(name)) {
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
    } catch {
      // 忽略只读探测异常
    }
  }

  probes.push(foundAnyService ? 'tools:未发现board_*工具' : 'tools:不可用');
  return null;
}

/**
 * 从 Cordis loader.entries() / loader.entries 中探测 mcp-agent-board 插件实例状态。
 * 兼容 Cordis Loader 的方法形式 loader.entries()（返回迭代器）以及旧版/Mock 的集合属性形式。
 */
function inspectFromLoaderEntries(ctx, expectedUrl, probes) {
  const loader = getServiceSafe(ctx, 'loader') ?? ctx?.root?.loader ?? null;
  if (!loader) {
    probes.push('loader:不可用');
    return null;
  }

  let rawEntries = null;
  try {
    rawEntries = typeof loader.entries === 'function'
      ? loader.entries()
      : loader.entries ?? loader.scopes ?? null;
  } catch (err) {
    probes.push(`loader:异常(${formatError(err) || 'error'})`);
    return null;
  }

  if (!rawEntries) {
    probes.push('loader:无entries');
    return null;
  }

  for (const [key, entry] of iterateCollection(rawEntries)) {
    const evaluated = evaluateEntryRecord(entry, key, expectedUrl);
    if (evaluated) return evaluated;
  }

  probes.push('loader:未命中');
  return null;
}

/**
 * 从 Cordis registry / scope / fiber 树中探测 @deepseek-ai/dsh-mcp-client 实例。
 */
function inspectFromCordisRegistry(ctx, expectedUrl, probes) {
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
  if (root?.fiber) {
    seeds.push(root.fiber);
  }

  if (seeds.length === 0) {
    probes.push('registry:不可用');
    return null;
  }

  const visited = new Set();
  const queue = [...seeds];
  let walked = 0;

  while (queue.length > 0 && walked < MAX_GRAPH_WALK_NODES) {
    const node = queue.shift();
    if (!node || typeof node !== 'object' || visited.has(node)) continue;
    visited.add(node);
    walked += 1;

    if (node.entry && typeof node.entry === 'object') {
      const evaluatedEntry = evaluateEntryRecord(node.entry, '', expectedUrl);
      if (evaluatedEntry) return evaluatedEntry;
    }

    const pluginId = String(node.options?.id || node.id || '').trim();
    const pluginName = String(node.runtime?.name || node.name || node.plugin?.name || '').trim();
    const cfg = node.effectiveConfig ?? node.config ?? node.options?.config ?? null;

    if (isTargetMcpConfig(cfg, pluginId, pluginName, expectedUrl, String(node.id || '').trim())) {
      const evaluated = evaluateRuntimeRecord(node, cfg, expectedUrl);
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

  probes.push('registry:未命中');
  return null;
}

/**
 * 从 MCP 资源注册表反查 AgentBoard MCP 服务是否已就绪（兼容层）。
 */
function inspectFromMcpResources(ctx, expectedUrl, probes) {
  const mcpResources = getServiceSafe(ctx, 'mcpResources');
  if (!mcpResources || typeof mcpResources !== 'object') {
    probes.push('mcpResources:不可用');
    return null;
  }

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

  probes.push('mcpResources:未命中');
  return null;
}

/**
 * 创建 MCP 挂载状态追踪器。
 * 优先按 DSH 标准探测 configEditor.entries() 与 tools 工具注册表，并兼容 Cordis loader / registry 与旧版 mcpManager；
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

  function detectClientMountWithTrace() {
    /** @type {string[]} */
    const probes = [];
    const detected = inspectFromConfigEditor(ctx, expectedUrl, probes)
      || inspectFromHostTools(ctx, expectedUrl, probes)
      || inspectFromLoaderEntries(ctx, expectedUrl, probes)
      || inspectFromCordisRegistry(ctx, expectedUrl, probes)
      || inspectFromMcpResources(ctx, expectedUrl, probes);
    return { detected, probes };
  }

  function formatUnmountedError(probes) {
    const mcpManager = getServiceSafe(ctx, 'mcpManager');
    const summary = [...probes, mcpManager ? 'mcpManager:未注册' : 'mcpManager:不可用'].join('，');
    return `未检测到 MCP 客户端插件 "${MCP_CLIENT_PLUGIN_ID}"（${MCP_CLIENT_PACKAGE_NAME}）（探测结论：${summary}）；请检查 cordis.patch.yml 及 MCP 服务状态`;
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
    const { detected } = detectClientMountWithTrace();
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
      const { detected: lateDetected, probes } = detectClientMountWithTrace();
      if (lateDetected) {
        logDetected(lateDetected);
        return;
      }
      logMessage(ctx, 'warn', `[${PLUGIN_NAME}] ${formatUnmountedError(probes)}`);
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
    const { detected, probes } = detectClientMountWithTrace();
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
      error: formatUnmountedError(probes),
    };
  }

  return {
    start,
    stop,
    getStatus,
  };
}
