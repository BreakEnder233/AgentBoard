import crypto from 'node:crypto';
import {
  BRIDGE_PREFIX,
  MCP_SERVER_NAME,
  PLUGIN_NAME,
  RECONNECT_PATH,
  STATUS_PATH,
  UI_PROXY_PREFIX,
  resolveConfig,
} from './config.js';
import { createBoardRegistrar } from './board-registrar.js';
import { createBridgeRouteHandler, createControlRouteHandlers } from './bridge-routes.js';
import { createDshBridge } from './dsh-bridge.js';
import { resolveWebServerOrigin } from './http-utils.js';
import { createUiProxyHandler } from './ui-proxy.js';

export const name = PLUGIN_NAME;
export const inject = ['webServer'];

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

/**
 * DeepSeek Harness Desktop Host 侧插件入口。
 * @param {any} ctx
 */
export function apply(ctx) {
  const config = resolveConfig();
  const authToken = crypto.randomBytes(32).toString('hex');
  const getOrigin = () => resolveWebServerOrigin(ctx.webServer);
  const getBridgeBaseUrl = () => `${getOrigin()}${BRIDGE_PREFIX}`;

  const mcpStatus = {
    registered: false,
    error: null,
  };

  const bridge = createDshBridge(ctx, {
    openHintTemplate: config.openHintTemplate,
  });

  const registrar = createBoardRegistrar({
    serverUrl: config.serverUrl,
    adapterName: config.adapterName,
    displayName: config.displayName,
    getBridgeBaseUrl,
    authToken,
    openHintTemplate: config.openHintTemplate,
    getModels: () => bridge.listModels(),
    intervalMs: config.registerIntervalMs,
    logger: ctx.logger,
  });

  const handleBridge = createBridgeRouteHandler({
    bridge,
    authToken,
    prefix: BRIDGE_PREFIX,
    getOrigin,
  });

  const { handleStatus, handleReconnect } = createControlRouteHandlers({
    registrar,
    getMcpStatus: () => ({ ...mcpStatus }),
  });

  const handleUiProxy = createUiProxyHandler({
    serverUrl: config.serverUrl,
    proxyPrefix: UI_PROXY_PREFIX,
  });

  // 1. 注册全部 HTTP 路由并启动定时注册保活，插件卸载/热重载时自动清理
  ctx.effect(() => {
    const disposers = [];
    const registerRoute = (route) => {
      const off = ctx.webServer.register(route);
      if (typeof off === 'function') {
        disposers.push(off);
      }
    };

    registerRoute({ kind: 'prefix', path: BRIDGE_PREFIX, handler: handleBridge });
    registerRoute({ kind: 'exact', path: STATUS_PATH, handler: handleStatus });
    registerRoute({ kind: 'exact', path: RECONNECT_PATH, handler: handleReconnect });
    registerRoute({ kind: 'exact', path: UI_PROXY_PREFIX, handler: handleUiProxy });
    registerRoute({ kind: 'prefix', path: `${UI_PROXY_PREFIX}/`, handler: handleUiProxy });

    registrar.start();
    logMessage(
      ctx,
      'info',
      `[${PLUGIN_NAME}] 已挂载桥接路由 ${getBridgeBaseUrl()} 与看板代理 ${getOrigin()}${UI_PROXY_PREFIX}/`,
    );

    return () => {
      registrar.stop();
      for (const dispose of disposers) {
        try {
          dispose();
        } catch {
          // 忽略卸载清理异常
        }
      }
    };
  }, `${PLUGIN_NAME}: web routes and board registrar`);

  // 2. 通过子作用域自动注册 AgentBoard Streamable HTTP MCP，不阻塞主插件初始化
  if (typeof ctx.inject === 'function') {
    ctx.inject(['mcpManager'], (scoped) => {
      try {
        const mcpUrl = `${config.serverUrl}/mcp`;
        const unregister = scoped.mcpManager.register(MCP_SERVER_NAME, {
          transport: 'streamable-http',
          url: mcpUrl,
          headers: {},
          enabled: true,
          toolCallTimeoutMs: 30000,
          startupTimeoutMs: 30000,
          closeTimeoutMs: 5000,
        });
        mcpStatus.registered = true;
        mcpStatus.error = null;
        logMessage(ctx, 'info', `[${PLUGIN_NAME}] 已自动注册 MCP 服务 "${MCP_SERVER_NAME}"（${mcpUrl}）`);

        if (typeof unregister === 'function' && typeof scoped.effect === 'function') {
          scoped.effect(() => () => {
            mcpStatus.registered = false;
            try {
              unregister();
            } catch {
              // 忽略 MCP 卸载异常
            }
          }, `${PLUGIN_NAME}: mcp cleanup`);
        }
      } catch (err) {
        mcpStatus.registered = false;
        mcpStatus.error = String(err?.message || err);
        logMessage(ctx, 'warn', `[${PLUGIN_NAME}] 自动注册 MCP 失败（不影响桥接与看板面板）：${mcpStatus.error}`);
      }
    });
  }
}
