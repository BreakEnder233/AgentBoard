import crypto from 'node:crypto';
import {
  BRIDGE_PREFIX,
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
import { createCliStatusTracker } from './cli-status.js';
import { formatPluginTag } from './plugin-info.js';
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

  const cliTracker = createCliStatusTracker(ctx, config);

  const bridge = createDshBridge(ctx, {
    openHintTemplate: config.openHintTemplate,
    stateDir: config.stateDir,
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
    getCliStatus: () => cliTracker.getStatus(),
    refreshCliStatus: () => cliTracker.refresh(),
  });

  const handleUiProxy = createUiProxyHandler({
    serverUrl: config.serverUrl,
    proxyPrefix: UI_PROXY_PREFIX,
  });

  // 注册全部 HTTP 路由、启动定时注册保活与 CLI 状态追踪，插件卸载/热重载时自动清理
  ctx.effect(() => {
    const disposers = [];
    const registerRoute = (route) => {
      const off = ctx.webServer.register(route);
      if (typeof off === 'function') {
        disposers.push(off);
      }
    };

    // 注意：DSH webServer 的 prefix 匹配规则为 pathname === p || pathname.startsWith(p + '/')，
    // 因此 prefix 路径严禁带尾斜杠，否则会拼成 "...//" 导致子资源全部 401。
    registerRoute({ kind: 'prefix', path: BRIDGE_PREFIX, handler: handleBridge });
    registerRoute({ kind: 'exact', path: STATUS_PATH, handler: handleStatus });
    registerRoute({ kind: 'exact', path: RECONNECT_PATH, handler: handleReconnect });
    registerRoute({ kind: 'prefix', path: UI_PROXY_PREFIX, handler: handleUiProxy });

    registrar.start();
    cliTracker.start();
    logMessage(
      ctx,
      'info',
      `[${PLUGIN_NAME}] (${formatPluginTag()}) 已挂载桥接路由 ${getBridgeBaseUrl()} 与看板代理 ${getOrigin()}${UI_PROXY_PREFIX}/`,
    );

    return () => {
      cliTracker.stop();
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
}
