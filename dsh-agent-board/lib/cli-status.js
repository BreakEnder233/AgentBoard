import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { CLI_BIN_NAME, PLUGIN_NAME } from './config.js';

const DEFAULT_CACHE_TTL_MS = 30_000;
const DEFAULT_REFRESH_INTERVAL_MS = 60_000;
const DEFAULT_COMMAND_TIMEOUT_MS = 3_000;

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

function formatError(err) {
  if (!err) return '未知错误';
  if (typeof err === 'string') return err;
  return String(err?.message || err);
}

/**
 * 解析 `agentboard --version` 输出（兼容纯文本与 JSON）。
 * @param {string} stdout
 * @returns {string | null}
 */
export function parseCliVersionOutput(stdout) {
  const raw = typeof stdout === 'string' ? stdout.trim() : '';
  if (!raw) return null;

  if (raw.startsWith('{')) {
    try {
      const parsed = JSON.parse(raw);
      const candidate = parsed?.data?.version ?? parsed?.version ?? parsed?.text;
      if (typeof candidate === 'string' && candidate.trim()) {
        return candidate.trim().replace(/^v(?=\d)/i, '');
      }
    } catch {
      // 非合法 JSON 时按纯文本继续解析
    }
  }

  const firstLine = raw.split(/\r?\n/, 1)[0]?.trim() || '';
  if (!firstLine) return null;

  const semverMatch = /v?(\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?)/.exec(firstLine);
  if (semverMatch) {
    return semverMatch[1];
  }
  return firstLine.slice(0, 80);
}

function getCandidateBinaryNames(platform) {
  return platform === 'win32'
    ? [`${CLI_BIN_NAME}.exe`, `${CLI_BIN_NAME}.cmd`, `${CLI_BIN_NAME}.bat`, CLI_BIN_NAME]
    : [CLI_BIN_NAME];
}

function isRegularFileSafe(filePath, existsSyncFn, statSyncFn) {
  try {
    if (!existsSyncFn(filePath)) return false;
    const stat = statSyncFn(filePath);
    return typeof stat?.isFile === 'function' ? stat.isFile() : Boolean(stat);
  } catch {
    return false;
  }
}

/**
 * 按优先级在 `~/.agentboard/bin` 与 `PATH` 中查找 `agentboard` 可执行文件。
 * @param {{
 *   homeDir?: string,
 *   env?: Record<string, string | undefined>,
 *   platform?: string,
 *   existsSync?: (p: string) => boolean,
 *   statSync?: (p: string) => { isFile?: () => boolean },
 * }} [options]
 * @returns {string | null}
 */
export function findAgentBoardBinary(options = {}) {
  const platform = options.platform || process.platform;
  const env = options.env || process.env;
  const homeDir = (options.homeDir || os.homedir() || env.USERPROFILE || env.HOME || '').trim();
  const existsSyncFn = options.existsSync || fs.existsSync;
  const statSyncFn = options.statSync || fs.statSync;
  const pathApi = platform === 'win32' ? path.win32 : path.posix;
  const pathSep = platform === 'win32' ? ';' : ':';
  const candidates = getCandidateBinaryNames(platform);

  const searchDirs = [];
  const seenDirs = new Set();
  const addSearchDir = (dir) => {
    const trimmed = typeof dir === 'string' ? dir.trim() : '';
    if (!trimmed) return;
    const norm = platform === 'win32' ? trimmed.toLowerCase() : trimmed;
    if (seenDirs.has(norm)) return;
    seenDirs.add(norm);
    searchDirs.push(trimmed);
  };

  if (homeDir) {
    addSearchDir(pathApi.join(homeDir, '.agentboard', 'bin'));
  }

  const rawPath = env.PATH || env.Path || '';
  for (const segment of rawPath.split(pathSep)) {
    addSearchDir(segment);
  }

  for (const dir of searchDirs) {
    for (const fileName of candidates) {
      const fullPath = pathApi.join(dir, fileName);
      if (isRegularFileSafe(fullPath, existsSyncFn, statSyncFn)) {
        return fullPath;
      }
    }
  }

  return null;
}

function defaultRunVersionCommand(cliPath, platform, timeoutMs) {
  return new Promise((resolve, reject) => {
    const isBatch = platform === 'win32' && /\.(cmd|bat)$/i.test(cliPath);
    const cmd = isBatch ? 'cmd.exe' : cliPath;
    const args = isBatch ? ['/d', '/s', '/c', `""${cliPath}" --version"`] : ['--version'];
    const execOptions = isBatch
      ? { timeout: timeoutMs, windowsHide: true, windowsVerbatimArguments: true }
      : { timeout: timeoutMs, windowsHide: true };
    execFile(cmd, args, execOptions, (err, stdout, stderr) => {
      if (err) {
        const detail = String(stderr || err.message || err).trim();
        reject(new Error(detail || '执行 --version 失败'));
        return;
      }
      resolve(String(stdout || ''));
    });
  });
}

/**
 * 创建 `agentboard` CLI 可用性与版本状态追踪器（带安全缓存与显式刷新）。
 * @param {any} ctx
 * @param {any} [_config]
 * @param {{
 *   homeDir?: string,
 *   env?: Record<string, string | undefined>,
 *   platform?: string,
 *   existsSync?: (p: string) => boolean,
 *   statSync?: (p: string) => { isFile?: () => boolean },
 *   runVersionCommand?: (cliPath: string) => Promise<string>,
 *   cacheTtlMs?: number,
 *   refreshIntervalMs?: number,
 *   commandTimeoutMs?: number,
 *   now?: () => number,
 * }} [options]
 */
export function createCliStatusTracker(ctx, _config = {}, options = {}) {
  const platform = options.platform || process.platform;
  const cacheTtlMs = Number.isFinite(options.cacheTtlMs) && options.cacheTtlMs >= 0
    ? options.cacheTtlMs
    : DEFAULT_CACHE_TTL_MS;
  const refreshIntervalMs = Number.isFinite(options.refreshIntervalMs) && options.refreshIntervalMs >= 1_000
    ? options.refreshIntervalMs
    : DEFAULT_REFRESH_INTERVAL_MS;
  const commandTimeoutMs = Number.isFinite(options.commandTimeoutMs) && options.commandTimeoutMs > 0
    ? options.commandTimeoutMs
    : DEFAULT_COMMAND_TIMEOUT_MS;
  const now = typeof options.now === 'function' ? options.now : () => Date.now();
  const runVersionCommand = typeof options.runVersionCommand === 'function'
    ? options.runVersionCommand
    : (cliPath) => defaultRunVersionCommand(cliPath, platform, commandTimeoutMs);

  let timer = null;
  let inFlight = null;
  let started = false;
  let stopped = false;

  const state = {
    available: false,
    path: null,
    version: null,
    error: '正在检测 agentboard CLI 状态…',
    checkedAt: 0,
  };

  async function probeOnce() {
    const cliPath = findAgentBoardBinary({
      homeDir: options.homeDir,
      env: options.env,
      platform,
      existsSync: options.existsSync,
      statSync: options.statSync,
    });

    if (!cliPath) {
      return {
        available: false,
        path: null,
        version: null,
        error: '未在 PATH 或 ~/.agentboard/bin 中检测到 agentboard CLI，请运行 Install.ps1 或 HotUpdate.ps1 安装',
        checkedAt: now(),
      };
    }

    try {
      const stdout = await runVersionCommand(cliPath);
      const version = parseCliVersionOutput(stdout);
      return {
        available: true,
        path: cliPath,
        version,
        error: null,
        checkedAt: now(),
      };
    } catch (err) {
      return {
        available: false,
        path: cliPath,
        version: null,
        error: `agentboard CLI 执行失败（${cliPath}）：${formatError(err)}`,
        checkedAt: now(),
      };
    }
  }

  async function refresh() {
    if (inFlight) {
      return inFlight;
    }

    inFlight = (async () => {
      const prevAvailable = state.available;
      const prevError = state.error;
      const next = await probeOnce();

      state.available = next.available;
      state.path = next.path;
      state.version = next.version;
      state.error = next.error;
      state.checkedAt = next.checkedAt;

      if (next.available && !prevAvailable) {
        logMessage(
          ctx,
          'info',
          `[${PLUGIN_NAME}] 检测到 agentboard CLI 就绪：${next.path}${next.version ? ` (v${next.version})` : ''}`,
        );
      } else if (!next.available && next.error && next.error !== prevError) {
        logMessage(ctx, 'warn', `[${PLUGIN_NAME}] ${next.error}`);
      }

      return {
        available: state.available,
        path: state.path,
        version: state.version,
        error: state.error,
      };
    })().finally(() => {
      inFlight = null;
    });

    return inFlight;
  }

  function start() {
    started = true;
    stopped = false;
    void refresh();
    if (timer) {
      clearInterval(timer);
    }
    timer = setInterval(() => {
      if (!stopped) {
        void refresh();
      }
    }, refreshIntervalMs);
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
    const expired = state.checkedAt === 0 || (cacheTtlMs > 0 && now() - state.checkedAt >= cacheTtlMs);
    if (!stopped && started && expired && !inFlight) {
      void refresh();
    }
    return {
      available: state.available,
      path: state.path,
      version: state.version,
      error: state.error,
    };
  }

  return {
    start,
    stop,
    refresh,
    getStatus,
  };
}
