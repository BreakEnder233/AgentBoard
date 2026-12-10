import { DEFAULT_HTTP_TIMEOUT_MS, DEFAULT_REGISTER_INTERVAL_MS } from './config.js';
import { getLivePluginInfo } from './plugin-info.js';

/**
 * 负责向本地 AgentBoard.Server 动态注册本机 DSH 桥接适配器，并定时保活重连。
 * @param {{
 *   serverUrl: string,
 *   adapterName: string,
 *   displayName: string,
 *   getBridgeBaseUrl: () => string,
 *   authToken: string,
 *   openHintTemplate: string,
 *   getModels: () => Promise<Array<{ modelId: string, displayName: string, description?: string }>>,
 *   getPluginInfo?: () => { pluginVersion?: string, codeHash?: string | null, buildTime?: string | null, loadedAt?: string, pendingRestart?: boolean },
 *   intervalMs?: number,
 *   timeoutMs?: number,
 *   fetchImpl?: typeof fetch,
 *   logger?: any,
 * }} options
 */
export function createBoardRegistrar(options) {
  const {
    serverUrl,
    adapterName,
    displayName,
    getBridgeBaseUrl,
    authToken,
    openHintTemplate,
    getModels,
    getPluginInfo = getLivePluginInfo,
    intervalMs = DEFAULT_REGISTER_INTERVAL_MS,
    timeoutMs = DEFAULT_HTTP_TIMEOUT_MS,
    fetchImpl = globalThis.fetch,
    logger = null,
  } = options;

  let timer = null;
  let inFlight = null;
  let stopped = false;

  const state = {
    serverUrl,
    adapterName,
    displayName,
    registered: false,
    lastRegisteredAt: null,
    lastAttemptAt: null,
    lastError: null,
    modelCount: 0,
  };

  function log(level, message) {
    try {
      const fn = logger?.[level];
      if (typeof fn === 'function') fn.call(logger, message);
    } catch {
      // 忽略日志输出异常
    }
  }

  /**
   * 立即执行一次向 AgentBoard 的注册请求。
   */
  async function registerOnce() {
    if (inFlight) return inFlight;

    inFlight = (async () => {
      state.lastAttemptAt = new Date().toISOString();
      const baseUrl = getBridgeBaseUrl();
      let models = [];
      try {
        models = await getModels();
      } catch {
        models = [];
      }

      const targetUrl = `${serverUrl}/api/adapters/${encodeURIComponent(adapterName)}/register`;
      const pluginInfo = getPluginInfo() || {};
      const controller = new AbortController();
      const timeoutHandle = setTimeout(() => controller.abort(), timeoutMs);

      try {
        const response = await fetchImpl(targetUrl, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            displayName,
            baseUrl,
            authToken,
            openHintTemplate,
            models,
            pluginVersion: pluginInfo.pluginVersion ?? null,
            pluginCodeHash: pluginInfo.codeHash ?? null,
            pluginLoadedAt: pluginInfo.loadedAt ?? null,
            pluginBuildTime: pluginInfo.buildTime ?? null,
          }),
          signal: controller.signal,
        });

        if (!response.ok) {
          const detail = await response.text().catch(() => '');
          throw new Error(`HTTP ${response.status}${detail ? `：${detail.slice(0, 200)}` : ''}`);
        }

        const wasRegistered = state.registered;
        state.registered = true;
        state.lastRegisteredAt = new Date().toISOString();
        state.lastError = null;
        state.modelCount = models.length;
        if (!wasRegistered) {
          log('info', `[dsh-agent-board] 已成功向 AgentBoard（${serverUrl}）注册适配器 "${adapterName}"，同步 ${models.length} 个模型`);
        }
        return true;
      } catch (err) {
        const msg = err?.name === 'AbortError'
          ? `连接 ${serverUrl} 超时（${Math.round(timeoutMs / 1000)} 秒）`
          : String(err?.message || err);
        const hadError = state.lastError;
        state.registered = false;
        state.lastError = msg;
        state.modelCount = models.length;
        if (hadError !== msg) {
          log('warn', `[dsh-agent-board] 向 AgentBoard 注册失败（将自动重试）：${msg}`);
        }
        return false;
      } finally {
        clearTimeout(timeoutHandle);
        inFlight = null;
      }
    })();

    return inFlight;
  }

  function start() {
    stopped = false;
    void registerOnce();
    if (timer) clearInterval(timer);
    timer = setInterval(() => {
      if (!stopped) {
        void registerOnce();
      }
    }, intervalMs);
    timer.unref?.();
  }

  function stop() {
    stopped = true;
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function getStatus() {
    const pluginInfo = getPluginInfo() || {};
    return {
      serverUrl: state.serverUrl,
      adapterName: state.adapterName,
      displayName: state.displayName,
      registered: state.registered,
      lastRegisteredAt: state.lastRegisteredAt,
      lastAttemptAt: state.lastAttemptAt,
      lastError: state.lastError,
      bridgeBaseUrl: getBridgeBaseUrl(),
      modelCount: state.modelCount,
      pluginVersion: pluginInfo.pluginVersion ?? null,
      pluginCodeHash: pluginInfo.codeHash ?? null,
      pluginLoadedAt: pluginInfo.loadedAt ?? null,
      pluginBuildTime: pluginInfo.buildTime ?? null,
      pendingRestart: Boolean(pluginInfo.pendingRestart),
    };
  }

  return {
    registerOnce,
    start,
    stop,
    getStatus,
  };
}
