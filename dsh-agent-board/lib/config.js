import os from 'node:os';
import path from 'node:path';

export const PLUGIN_NAME = 'dsh-agent-board';
export const DEFAULT_SERVER_URL = 'http://127.0.0.1:18490';
export const DEFAULT_ADAPTER_NAME = 'deepseek-harness';
export const DEFAULT_DISPLAY_NAME = 'DeepSeek Harness';
export const DEFAULT_OPEN_HINT_TEMPLATE = 'dsh://session/{sessionId}';

export const BRIDGE_PREFIX = '/api/agent-board/bridge';
export const UI_PROXY_PREFIX = '/api/agent-board/ui';
export const STATUS_PATH = '/api/agent-board/status';
export const RECONNECT_PATH = '/api/agent-board/reconnect';
export const MCP_SERVER_NAME = 'agent-board';
export const MCP_CLIENT_PLUGIN_ID = 'mcp-agent-board';
export const MCP_CLIENT_PACKAGE_NAME = '@deepseek-ai/dsh-mcp-client';

export const DEFAULT_REGISTER_INTERVAL_MS = 30_000;
export const DEFAULT_HTTP_TIMEOUT_MS = 8_000;
export const MERGED_TITLE_PREFIX = '[已合入] ';
export const DEFAULT_STATE_FILE_NAME = 'session-state.json';

/**
 * 解析默认插件状态数据目录。
 * @param {Record<string, string | undefined>} [env]
 * @returns {string}
 */
export function resolveDefaultStateDir(env = process.env) {
  const custom = typeof env?.AGENTBOARD_DSH_STATE_DIR === 'string' ? env.AGENTBOARD_DSH_STATE_DIR.trim() : '';
  if (custom) {
    return custom;
  }
  return path.join(os.homedir(), '.agentboard', PLUGIN_NAME);
}

/**
 * 去掉 URL 末尾斜杠，保证路径拼接一致。
 * @param {string} rawUrl
 * @param {string} fallback
 * @returns {string}
 */
export function normalizeBaseUrl(rawUrl, fallback = DEFAULT_SERVER_URL) {
  const value = typeof rawUrl === 'string' && rawUrl.trim() ? rawUrl.trim() : fallback;
  return value.replace(/\/+$/, '');
}

/**
 * 从环境变量解析插件运行时配置。
 * @param {Record<string, string | undefined>} [env]
 */
export function resolveConfig(env = process.env) {
  const intervalParsed = Number.parseInt(env?.AGENTBOARD_REGISTER_INTERVAL_MS || '', 10);
  const registerIntervalMs = Number.isFinite(intervalParsed) && intervalParsed >= 5_000
    ? intervalParsed
    : DEFAULT_REGISTER_INTERVAL_MS;

  return {
    serverUrl: normalizeBaseUrl(env?.AGENTBOARD_SERVER_URL, DEFAULT_SERVER_URL),
    adapterName: (env?.AGENTBOARD_ADAPTER_NAME || DEFAULT_ADAPTER_NAME).trim() || DEFAULT_ADAPTER_NAME,
    displayName: (env?.AGENTBOARD_DISPLAY_NAME || DEFAULT_DISPLAY_NAME).trim() || DEFAULT_DISPLAY_NAME,
    openHintTemplate: DEFAULT_OPEN_HINT_TEMPLATE,
    registerIntervalMs,
    stateDir: resolveDefaultStateDir(env),
  };
}
