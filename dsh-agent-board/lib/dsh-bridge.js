import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {
  DEFAULT_OPEN_HINT_TEMPLATE,
  DEFAULT_STATE_FILE_NAME,
  MERGED_TITLE_PREFIX,
  resolveDefaultStateDir,
} from './config.js';

const MAX_PERSISTED_SESSIONS = 1000;
const READ_ONLY_PROMPT_MARKER = '[READ-ONLY MODE]';
const CHINESE_READ_ONLY_PROMPT_MARKER = '[只读';
const READ_ONLY_PROMPT_PREFIX = `${READ_ONLY_PROMPT_MARKER} 当前处于只读审查模式：严禁修改、新建或删除工作区内的任何文件，严禁执行写入或提交命令。`;
const INTERACTIVE_CLI_READ_ONLY_PROMPT_PREFIX = `${READ_ONLY_PROMPT_MARKER} 当前处于只读规划/交互模式（InteractiveCli）：严禁修改、新建或删除代码仓库内的任何源码文件，仅允许读取代码及通过 \`agentboard\` CLI 与看板通信（服务端将强校验工作区零改动）。`;

/**
 * 为只读会话统一前置只读约束（避免重复叠加，双端互认 [READ-ONLY MODE] 与 [只读）。
 * @param {string} prompt
 * @param {boolean} isReadOnly
 * @param {string} [readOnlyModeKind]
 */
function applyReadOnlyPromptGuard(prompt, isReadOnly, readOnlyModeKind) {
  const normalizedKind = typeof readOnlyModeKind === 'string' ? readOnlyModeKind.trim() : '';
  const effectiveReadOnly = Boolean(isReadOnly) || (normalizedKind !== '' && normalizedKind !== 'None');
  if (!effectiveReadOnly || typeof prompt !== 'string' || !prompt.trim()) {
    return prompt;
  }
  const trimmedPrompt = prompt.trimStart();
  if (trimmedPrompt.startsWith(READ_ONLY_PROMPT_MARKER) || trimmedPrompt.startsWith(CHINESE_READ_ONLY_PROMPT_MARKER)) {
    return prompt;
  }
  const prefix = normalizedKind === 'InteractiveCli'
    ? INTERACTIVE_CLI_READ_ONLY_PROMPT_PREFIX
    : READ_ONLY_PROMPT_PREFIX;
  return `${prefix}\n\n${prompt}`;
}
const EXITED_STATUS_SET = new Set([
  'archived',
  'closed',
  'exited',
  'stopped',
  'completed',
  'terminated',
  'failed',
  'error',
  'disposed',
]);
const CANCELLING_STATUS_SET = new Set([
  'cancelling',
  'canceling',
  'stopping',
  'aborting',
  'interrupting',
]);
const RUNNING_STATUS_SET = new Set([
  'running',
  'working',
  'busy',
  'starting',
  'pending',
  'initializing',
  'active',
  'streaming',
  'thinking',
]);

/**
 * 安全获取 DSH 运行时服务（避免顶层 inject 强依赖导致插件启动阻塞）。
 * @param {any} ctx
 * @param {string} key
 */
function getService(ctx, key) {
  try {
    if (typeof ctx?.get === 'function') {
      return ctx.get(key) ?? null;
    }
    return ctx?.[key] ?? null;
  } catch {
    return null;
  }
}

/**
 * 写入日志，兼容不同 DSH 版本的 logger 结构。
 * @param {any} ctx
 * @param {'info'|'warn'|'error'|'debug'} level
 * @param {string} message
 */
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
 * 判断错误是否代表“会话不存在”。
 * @param {any} err
 * @returns {boolean}
 */
export function isSessionNotFoundError(err) {
  if (!err) return false;
  if (err.code === 'session/not-found' || err.statusCode === 404) return true;
  const msg = String(err.message || err).toLowerCase();
  return msg.includes('session/not-found') || msg.includes('not found');
}

/**
 * 规范化可选模型档位字段（pro / flash / lite；兼容 flash_lite / flash-lite）。
 * @param {unknown} rawTier
 * @returns {'pro' | 'flash' | 'lite' | undefined}
 */
export function normalizeModelTier(rawTier) {
  if (typeof rawTier !== 'string') return undefined;
  const normalized = rawTier.trim().toLowerCase();
  if (normalized === 'pro') return 'pro';
  if (normalized === 'flash') return 'flash';
  if (normalized === 'lite' || normalized === 'flash_lite' || normalized === 'flash-lite') return 'lite';
  return undefined;
}

/**
 * 将 DSH modelCatalog() 返回值展平为去重后的模型列表。
 * @param {any} catalog
 * @returns {Array<{ modelId: string, displayName: string, description: string, provider: string, model: string, tier?: 'pro' | 'flash' | 'lite' }>}
 */
export function flattenModelCatalog(catalog) {
  const results = [];
  const seen = new Set();

  const groups = Array.isArray(catalog?.groups)
    ? catalog.groups
    : Array.isArray(catalog)
      ? catalog
      : [];

  for (const group of groups) {
    if (!group || typeof group !== 'object') continue;
    const providerId = String(group.id || group.provider || '').trim();
    const models = Array.isArray(group.models) ? group.models : [];

    for (const item of models) {
      if (!item || typeof item !== 'object') continue;
      const rawModelId = String(item.id || item.model || '').trim();
      if (!rawModelId) continue;

      const fullId = providerId && !rawModelId.startsWith(`${providerId}/`)
        ? `${providerId}/${rawModelId}`
        : rawModelId;

      if (seen.has(fullId)) continue;
      seen.add(fullId);

      const slashIdx = fullId.indexOf('/');
      const resolvedProvider = providerId || (slashIdx > 0 ? fullId.slice(0, slashIdx) : '');
      const resolvedModel = slashIdx > 0 ? fullId.slice(slashIdx + 1) : rawModelId;
      const tier = normalizeModelTier(item.tier ?? item.modelTier);

      const entry = {
        modelId: fullId,
        displayName: String(item.name || item.displayName || rawModelId).trim(),
        description: String(item.description || '').trim(),
        provider: resolvedProvider,
        model: resolvedModel,
      };
      if (tier) {
        entry.tier = tier;
      }
      results.push(entry);
    }
  }

  return results;
}

/**
 * 根据请求的模型标识（支持 "provider/model" 或裸 "modelId"）从目录匹配目标模型。
 * @param {string} requested
 * @param {Array<{ modelId: string, displayName: string, provider: string, model: string }>} flattenedModels
 * @returns {{ provider: string, model: string } | null}
 */
export function resolveRequestedModel(requested, flattenedModels) {
  const trimmed = typeof requested === 'string' ? requested.trim() : '';
  if (!trimmed) return null;

  const exact = flattenedModels.find((m) => m.modelId === trimmed);
  if (exact && exact.provider && exact.model) {
    return { provider: exact.provider, model: exact.model };
  }

  const slashIdx = trimmed.indexOf('/');
  if (slashIdx > 0) {
    const reqProvider = trimmed.slice(0, slashIdx).trim();
    const reqModel = trimmed.slice(slashIdx + 1).trim();
    const byPair = flattenedModels.find(
      (m) => m.provider === reqProvider && (m.model === reqModel || m.modelId === trimmed),
    );
    if (byPair) {
      return { provider: byPair.provider, model: byPair.model };
    }
    if (reqProvider && reqModel) {
      return { provider: reqProvider, model: reqModel };
    }
  }

  const byBareId = flattenedModels.find((m) => m.model === trimmed || m.displayName === trimmed);
  if (byBareId && byBareId.provider && byBareId.model) {
    return { provider: byBareId.provider, model: byBareId.model };
  }

  return null;
}

/**
 * 构建会话打开提示链接。
 * @param {string} sessionId
 * @param {string} [template]
 * @returns {string}
 */
export function buildOpenHint(sessionId, template = DEFAULT_OPEN_HINT_TEMPLATE) {
  return template.replace('{sessionId}', String(sessionId || '').trim());
}

/**
 * 为桥接调用准备 AbortSignal：DSH 的 sessionController.prompt / list 把 signal 声明为必填，
 * 传入 undefined 会在其内部 signal.throwIfAborted() 处抛 TypeError。
 * 桥接层不承接上游取消，这里给一个不会取消的信号。
 * @returns {AbortSignal}
 */
function createBridgeSignal() {
  return new AbortController().signal;
}

/**
 * 兼容 DSH 不同版本的 sessionController.list() 返回结构并提取数组项。
 * @param {any} listed
 * @returns {any[]}
 */
function extractSessionListItems(listed) {
  if (Array.isArray(listed)) return listed;
  if (Array.isArray(listed?.items)) return listed.items;
  if (Array.isArray(listed?.sessions)) return listed.sessions;
  return [];
}

/**
 * 将数字毫秒时间戳或 ISO 字符串统一转换为 ISO-8601 字符串。
 * @param {unknown} value
 * @returns {string | undefined}
 */
function normalizeTimestamp(value) {
  if (typeof value === 'number' && Number.isFinite(value) && value > 0) {
    return new Date(value).toISOString();
  }
  if (typeof value === 'string' && value.trim()) {
    return value.trim();
  }
  return undefined;
}

/**
 * 统一读取会话状态：优先调 state()，若当前 DSH 未提供 state 方法则回退到 list({}, signal)。
 * @param {any} controller
 * @param {string} sessionId
 */
async function readSessionState(controller, sessionId) {
  if (typeof controller.state === 'function') {
    return await controller.state({ sessionId });
  }
  if (typeof controller.list === 'function') {
    const listed = await controller.list({}, createBridgeSignal());
    const items = extractSessionListItems(listed);
    const row = items.find((item) => item && String(item.sessionId || item.id || '').trim() === sessionId) || null;
    if (!row) return null;
    return {
      running: Boolean(row.running),
      status: row.runState ?? row.status ?? row.state,
      cancelling: Boolean(row.cancelling ?? row.stopping ?? row.aborting),
      archived: Boolean(row.archived || row.archivedAt),
      archivedAt: row.archivedAt,
      closed: Boolean(row.closed || row.exited || row.disposed),
      title: row.projections?.values?.title || row.title,
      updatedAt: normalizeTimestamp(row.updatedAt),
      summary: row.summary,
    };
  }
  const err = new Error('当前 DSH sessionController 不支持查询会话状态');
  err.statusCode = 501;
  throw err;
}

/**
 * 结合 DSH 原始会话态与桥接生命周期缓存，准确映射为 Running / Idle / Cancelling / Exited。
 * @param {any} state
 * @param {any} [cached]
 * @returns {'Running' | 'Idle' | 'Cancelling' | 'Exited'}
 */
export function resolveSessionRunState(state, cached = null) {
  const rawStatus = String(state?.runState ?? state?.status ?? state?.state ?? '').trim().toLowerCase();
  const explicitlyUnarchived = state?.archived === false;

  if (
    state?.archived === true
    || Boolean(state?.archivedAt)
    || state?.closed === true
    || state?.exited === true
    || state?.disposed === true
    || EXITED_STATUS_SET.has(rawStatus)
    || (cached?.archived === true && !explicitlyUnarchived && !state?.running)
  ) {
    return 'Exited';
  }

  if (
    state?.cancelling === true
    || state?.stopping === true
    || state?.aborting === true
    || CANCELLING_STATUS_SET.has(rawStatus)
    || (cached?.cancelling === true && Boolean(state?.running))
  ) {
    return 'Cancelling';
  }

  if (RUNNING_STATUS_SET.has(rawStatus) || state?.running === true) {
    return 'Running';
  }

  return 'Idle';
}

function defaultSummaryForRunState(runState) {
  switch (runState) {
    case 'Running':
      return 'DeepSeek Harness 正在执行中';
    case 'Cancelling':
      return 'DeepSeek Harness 正在取消中';
    case 'Exited':
      return 'DeepSeek Harness 会话已退出或已归档';
    default:
      return 'DeepSeek Harness 空闲';
  }
}

function resolveStateFilePath(options) {
  if (options?.persist === false || options?.stateFilePath === null || options?.stateDir === null) {
    return null;
  }
  if (typeof options?.stateFilePath === 'string' && options.stateFilePath.trim()) {
    return path.resolve(options.stateFilePath.trim());
  }
  if (typeof options?.stateDir === 'string' && options.stateDir.trim()) {
    return path.join(path.resolve(options.stateDir.trim()), DEFAULT_STATE_FILE_NAME);
  }
  return path.join(path.resolve(resolveDefaultStateDir()), DEFAULT_STATE_FILE_NAME);
}

/**
 * 创建 DeepSeek Harness 运行时桥接服务。
 * @param {any} ctx
 * @param {{ openHintTemplate?: string, stateDir?: string | null, stateFilePath?: string | null, persist?: boolean }} [options]
 */
export function createDshBridge(ctx, options = {}) {
  const openHintTemplate = options.openHintTemplate || DEFAULT_OPEN_HINT_TEMPLATE;
  const stateFilePath = resolveStateFilePath(options);
  /** @type {Map<string, Set<string>>} */
  const taskSessions = new Map();
  /** @type {Map<string, Set<string>>} */
  const delegationSessions = new Map();
  /** @type {Map<string, { ownerKind?: 'Task' | 'Delegation', taskId?: string, delegationRunId?: string, rootRunId?: string, parentRunId?: string, delegationDepth?: number, title?: string, sourceUpdatedAt: string | null, lastSeenAt: string, readOnlyMode?: boolean, readOnlyModeKind?: string, archived?: boolean, cancelling?: boolean }>} */
  const sessionMeta = new Map();

  function addTaskSessionLink(taskKey, sessionId) {
    if (!taskKey || !sessionId) return;
    let bucket = taskSessions.get(taskKey);
    if (!bucket) {
      bucket = new Set();
      taskSessions.set(taskKey, bucket);
    }
    bucket.add(sessionId);
  }

  function addDelegationSessionLink(delegationRunId, sessionId) {
    if (!delegationRunId || !sessionId) return;
    let bucket = delegationSessions.get(delegationRunId);
    if (!bucket) {
      bucket = new Set();
      delegationSessions.set(delegationRunId, bucket);
    }
    bucket.add(sessionId);
  }

  function loadPersistedState() {
    if (!stateFilePath || !fs.existsSync(stateFilePath)) {
      return;
    }

    try {
      const rawText = fs.readFileSync(stateFilePath, 'utf8');
      const parsed = JSON.parse(rawText);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return;
      }

      if (parsed.taskSessions && typeof parsed.taskSessions === 'object' && !Array.isArray(parsed.taskSessions)) {
        for (const [taskKey, sids] of Object.entries(parsed.taskSessions)) {
          const normalizedTaskKey = String(taskKey || '').trim();
          if (!normalizedTaskKey || !Array.isArray(sids)) continue;
          for (const rawSid of sids) {
            if (typeof rawSid !== 'string' || !rawSid.trim()) continue;
            addTaskSessionLink(normalizedTaskKey, rawSid.trim());
          }
        }
      }

      if (parsed.delegationSessions && typeof parsed.delegationSessions === 'object' && !Array.isArray(parsed.delegationSessions)) {
        for (const [runKey, sids] of Object.entries(parsed.delegationSessions)) {
          const normalizedRunKey = String(runKey || '').trim();
          if (!normalizedRunKey || !Array.isArray(sids)) continue;
          for (const rawSid of sids) {
            if (typeof rawSid !== 'string' || !rawSid.trim()) continue;
            addDelegationSessionLink(normalizedRunKey, rawSid.trim());
          }
        }
      }

      if (parsed.sessionMeta && typeof parsed.sessionMeta === 'object' && !Array.isArray(parsed.sessionMeta)) {
        for (const [sid, meta] of Object.entries(parsed.sessionMeta)) {
          const normalizedSid = String(sid || '').trim();
          if (!normalizedSid || !meta || typeof meta !== 'object' || Array.isArray(meta)) continue;
          const delegationRunKey = typeof meta.delegationRunId === 'string' && meta.delegationRunId.trim()
            ? meta.delegationRunId.trim()
            : undefined;
          const rootRunKey = typeof meta.rootRunId === 'string' && meta.rootRunId.trim()
            ? meta.rootRunId.trim()
            : delegationRunKey;
          const parentRunKey = typeof meta.parentRunId === 'string' && meta.parentRunId.trim()
            ? meta.parentRunId.trim()
            : undefined;
          const delegationDepth = Number.isInteger(meta.delegationDepth) && meta.delegationDepth > 0
            ? meta.delegationDepth
            : (delegationRunKey ? 1 : undefined);
          const taskKey = !delegationRunKey && meta.taskId !== undefined && meta.taskId !== null && String(meta.taskId).trim() !== ''
            ? String(meta.taskId).trim()
            : undefined;
          const normalizedMeta = {
            ownerKind: delegationRunKey ? 'Delegation' : (meta.ownerKind === 'Delegation' ? 'Delegation' : 'Task'),
            taskId: taskKey,
            ...(delegationRunKey ? {
              delegationRunId: delegationRunKey,
              rootRunId: rootRunKey,
              ...(parentRunKey ? { parentRunId: parentRunKey } : {}),
              delegationDepth,
            } : {}),
            title: typeof meta.title === 'string' ? meta.title : '',
            sourceUpdatedAt: normalizeTimestamp(meta.sourceUpdatedAt) || null,
            lastSeenAt: normalizeTimestamp(meta.lastSeenAt) || normalizeTimestamp(meta.updatedAt) || new Date().toISOString(),
            readOnlyMode: Boolean(meta.readOnlyMode),
            ...(typeof meta.readOnlyModeKind === 'string' && meta.readOnlyModeKind.trim()
              ? { readOnlyModeKind: meta.readOnlyModeKind.trim() }
              : {}),
            archived: Boolean(meta.archived),
            cancelling: Boolean(meta.cancelling),
          };
          sessionMeta.set(normalizedSid, normalizedMeta);
          if (delegationRunKey) {
            addDelegationSessionLink(delegationRunKey, normalizedSid);
          } else if (taskKey) {
            addTaskSessionLink(taskKey, normalizedSid);
          }
        }
      }
    } catch (err) {
      taskSessions.clear();
      delegationSessions.clear();
      sessionMeta.clear();
      logMessage(ctx, 'warn', `[dsh-agent-board] 读取持久化会话状态失败，已降级为空映射：${err?.message || err}`);
    }
  }

  function persistState() {
    if (!stateFilePath) {
      return;
    }

    let tmpPath = null;
    try {
      if (sessionMeta.size > MAX_PERSISTED_SESSIONS) {
        const sortedEntries = Array.from(sessionMeta.entries())
          .reverse()
          .sort((a, b) => String(b[1]?.lastSeenAt || '').localeCompare(String(a[1]?.lastSeenAt || '')));
        const keepIds = new Set(sortedEntries.slice(0, MAX_PERSISTED_SESSIONS).map(([sid]) => sid));
        for (const sid of Array.from(sessionMeta.keys())) {
          if (!keepIds.has(sid)) {
            sessionMeta.delete(sid);
          }
        }
        for (const [taskKey, bucket] of Array.from(taskSessions.entries())) {
          for (const sid of Array.from(bucket)) {
            if (!keepIds.has(sid)) {
              bucket.delete(sid);
            }
          }
          if (bucket.size === 0) {
            taskSessions.delete(taskKey);
          }
        }
        for (const [runKey, bucket] of Array.from(delegationSessions.entries())) {
          for (const sid of Array.from(bucket)) {
            if (!keepIds.has(sid)) {
              bucket.delete(sid);
            }
          }
          if (bucket.size === 0) {
            delegationSessions.delete(runKey);
          }
        }
      }

      const serializedTaskSessions = {};
      for (const [taskKey, bucket] of taskSessions.entries()) {
        if (bucket.size > 0) {
          serializedTaskSessions[taskKey] = Array.from(bucket);
        }
      }

      const serializedDelegationSessions = {};
      for (const [runKey, bucket] of delegationSessions.entries()) {
        if (bucket.size > 0) {
          serializedDelegationSessions[runKey] = Array.from(bucket);
        }
      }

      const serializedSessionMeta = {};
      for (const [sid, meta] of sessionMeta.entries()) {
        serializedSessionMeta[sid] = meta;
      }

      fs.mkdirSync(path.dirname(stateFilePath), { recursive: true });
      tmpPath = `${stateFilePath}.${process.pid}.${crypto.randomBytes(6).toString('hex')}.tmp`;
      const payload = JSON.stringify(
        {
          version: 1,
          updatedAt: new Date().toISOString(),
          taskSessions: serializedTaskSessions,
          delegationSessions: serializedDelegationSessions,
          sessionMeta: serializedSessionMeta,
        },
        null,
        2,
      );
      fs.writeFileSync(tmpPath, payload, 'utf8');
      fs.renameSync(tmpPath, stateFilePath);
      tmpPath = null;
    } catch (err) {
      logMessage(ctx, 'warn', `[dsh-agent-board] 写入持久化会话状态失败：${err?.message || err}`);
    } finally {
      if (tmpPath) {
        try {
          if (fs.existsSync(tmpPath)) {
            fs.unlinkSync(tmpPath);
          }
        } catch {
          // 忽略临时文件清理失败
        }
      }
    }
  }

  loadPersistedState();

  function requireSessionController() {
    const controller = getService(ctx, 'sessionController');
    if (!controller) {
      const err = new Error('DSH sessionController 服务尚未就绪');
      err.statusCode = 503;
      throw err;
    }
    return controller;
  }

  function removeSessionMetadata(sessionId) {
    const sid = String(sessionId || '').trim();
    if (!sid) return;
    sessionMeta.delete(sid);
    for (const [taskKey, bucket] of Array.from(taskSessions.entries())) {
      bucket.delete(sid);
      if (bucket.size === 0) {
        taskSessions.delete(taskKey);
      }
    }
    for (const [runKey, bucket] of Array.from(delegationSessions.entries())) {
      bucket.delete(sid);
      if (bucket.size === 0) {
        delegationSessions.delete(runKey);
      }
    }
    persistState();
  }

  function recordTaskSession(taskId, sessionId, title, extraMeta = {}) {
    const sid = String(sessionId || '').trim();
    if (!sid) return;
    const prev = sessionMeta.get(sid);
    const rawDelegationRunId = Object.prototype.hasOwnProperty.call(extraMeta, 'delegationRunId')
      ? extraMeta.delegationRunId
      : prev?.delegationRunId;
    const delegationRunKey = typeof rawDelegationRunId === 'string' && rawDelegationRunId.trim()
      ? rawDelegationRunId.trim()
      : null;

    let key = null;
    if (delegationRunKey) {
      // Delegation 会话严格归入独立 delegationSessions 桶，与 taskSessions 彻底隔离。
      addDelegationSessionLink(delegationRunKey, sid);
    } else {
      key = taskId !== undefined && taskId !== null && String(taskId).trim() !== ''
        ? String(taskId).trim()
        : null;
      if (key) {
        addTaskSessionLink(key, sid);
      }
    }

    const hasExplicitSourceUpdatedAt = Object.prototype.hasOwnProperty.call(extraMeta, 'sourceUpdatedAt');
    const nextSourceUpdatedAt = hasExplicitSourceUpdatedAt
      ? (normalizeTimestamp(extraMeta.sourceUpdatedAt) || null)
      : (normalizeTimestamp(prev?.sourceUpdatedAt) || null);
    const nextLastSeenAt = Object.prototype.hasOwnProperty.call(extraMeta, 'lastSeenAt')
      ? (normalizeTimestamp(extraMeta.lastSeenAt) || new Date().toISOString())
      : new Date().toISOString();
    const nextMeta = {
      ...prev,
      ...extraMeta,
      ownerKind: delegationRunKey ? 'Delegation' : (extraMeta.ownerKind || prev?.ownerKind || 'Task'),
      taskId: delegationRunKey ? undefined : (key ?? prev?.taskId),
      ...(delegationRunKey ? {
        delegationRunId: delegationRunKey,
        rootRunId: (typeof extraMeta.rootRunId === 'string' && extraMeta.rootRunId.trim())
          ? extraMeta.rootRunId.trim()
          : (prev?.rootRunId || delegationRunKey),
        ...(typeof extraMeta.parentRunId === 'string' && extraMeta.parentRunId.trim()
          ? { parentRunId: extraMeta.parentRunId.trim() }
          : (prev?.parentRunId ? { parentRunId: prev.parentRunId } : {})),
        delegationDepth: Number.isInteger(extraMeta.delegationDepth) && extraMeta.delegationDepth > 0
          ? extraMeta.delegationDepth
          : (prev?.delegationDepth || 1),
      } : {}),
      title: title || prev?.title || '',
      sourceUpdatedAt: nextSourceUpdatedAt,
      lastSeenAt: nextLastSeenAt,
    };
    if (delegationRunKey) {
      delete nextMeta.taskId;
    }
    delete nextMeta.updatedAt;
    sessionMeta.delete(sid);
    sessionMeta.set(sid, nextMeta);
    persistState();
  }

  /**
   * 查询可用模型列表，用于注册和健康检查。
   */
  async function listModels() {
    const controller = getService(ctx, 'sessionController');
    if (!controller || typeof controller.modelCatalog !== 'function') {
      return [];
    }
    try {
      const catalog = await controller.modelCatalog();
      return flattenModelCatalog(catalog).map(({ modelId, displayName, description, tier }) => (
        tier
          ? { modelId, displayName, description, tier }
          : { modelId, displayName, description }
      ));
    } catch (err) {
      logMessage(ctx, 'warn', `[dsh-agent-board] 获取模型目录失败：${err?.message || err}`);
      return [];
    }
  }

  /**
   * 为指定会话设置专属模型（不修改全局默认模型），失败时安全降级。
   * @param {any} controller
   * @param {string} sessionId
   * @param {string} requestedModel
   */
  async function trySelectSessionModel(controller, sessionId, requestedModel) {
    if (!requestedModel || typeof requestedModel !== 'string' || !requestedModel.trim()) {
      return;
    }
    try {
      const catalog = typeof controller.modelCatalog === 'function'
        ? await controller.modelCatalog()
        : null;
      const flattened = flattenModelCatalog(catalog);
      const target = resolveRequestedModel(requestedModel, flattened);
      if (!target) {
        logMessage(ctx, 'warn', `[dsh-agent-board] 未在模型目录中匹配到 "${requestedModel}"，保持默认模型`);
        return;
      }

      const llm = getService(ctx, 'llm');
      if (llm && typeof llm.resolveCallConfig === 'function') {
        await llm.resolveCallConfig({ provider: target.provider, model: target.model });
      }

      if (typeof controller.resolveAgent === 'function') {
        const resolved = await controller.resolveAgent(sessionId);
        if (typeof resolved?.agent?.model?.select === 'function') {
          await resolved.agent.model.select({ provider: target.provider, model: target.model });
        }
      }
    } catch (err) {
      logMessage(ctx, 'warn', `[dsh-agent-board] 设置会话专属模型 "${requestedModel}" 失败，已降级使用默认模型：${err?.message || err}`);
    }
  }

  /**
   * 创建并启动一个 DSH 会话。
   * @param {any} payload
   */
  async function createSession(payload = {}) {
    const controller = requireSessionController();
    const {
      ownerKind,
      taskId,
      delegationRunId,
      rootRunId,
      parentRunId,
      delegationDepth,
      sessionTitle,
      prompt,
      model,
      worktreePath,
      readOnlyMode,
      readOnlyModeKind,
    } = payload;
    const normalizedDelegationRunId = typeof delegationRunId === 'string' && delegationRunId.trim()
      ? delegationRunId.trim()
      : '';
    const isDelegation = String(ownerKind || '').trim().toLowerCase() === 'delegation'
      || normalizedDelegationRunId !== '';
    const normalizedRootRunId = typeof rootRunId === 'string' && rootRunId.trim()
      ? rootRunId.trim()
      : normalizedDelegationRunId;
    const normalizedParentRunId = typeof parentRunId === 'string' && parentRunId.trim()
      ? parentRunId.trim()
      : undefined;
    const normalizedDelegationDepth = Number.isInteger(Number(delegationDepth)) && Number(delegationDepth) > 0
      ? Number(delegationDepth)
      : 1;
    const normalizedReadOnlyKind = typeof readOnlyModeKind === 'string' && readOnlyModeKind.trim()
      ? readOnlyModeKind.trim()
      : (readOnlyMode ? 'StrictNoNetwork' : 'None');
    const isReadOnly = Boolean(readOnlyMode) || normalizedReadOnlyKind !== 'None';

    // DSH 约束：workspaceId 与 cwd 只能二选一，这里仅在有 worktreePath 时传 cwd
    const createArgs = typeof worktreePath === 'string' && worktreePath.trim()
      ? { cwd: worktreePath.trim() }
      : {};

    const created = await controller.create(createArgs);
    const sessionId = String(created?.sessionId || created?.id || '').trim();
    if (!sessionId) {
      const err = new Error('DSH 创建会话未返回有效的 sessionId');
      err.statusCode = 502;
      throw err;
    }

    const finalTitle = typeof sessionTitle === 'string' ? sessionTitle.trim() : '';
    if (isDelegation) {
      recordTaskSession(null, sessionId, finalTitle, {
        ownerKind: 'Delegation',
        delegationRunId: normalizedDelegationRunId || sessionId,
        rootRunId: normalizedRootRunId || normalizedDelegationRunId || sessionId,
        ...(normalizedParentRunId ? { parentRunId: normalizedParentRunId } : {}),
        delegationDepth: normalizedDelegationDepth,
        readOnlyMode: isReadOnly,
        readOnlyModeKind: normalizedReadOnlyKind,
        archived: false,
        cancelling: false,
      });
    } else {
      recordTaskSession(taskId, sessionId, finalTitle, {
        ownerKind: 'Task',
        readOnlyMode: isReadOnly,
        readOnlyModeKind: normalizedReadOnlyKind,
        archived: false,
        cancelling: false,
      });
    }

    try {
      await trySelectSessionModel(controller, sessionId, model);

      if (finalTitle && typeof controller.rename === 'function') {
        try {
          await controller.rename({ sessionId, title: finalTitle });
        } catch (err) {
          logMessage(ctx, 'warn', `[dsh-agent-board] 重命名会话 ${sessionId} 失败：${err?.message || err}`);
        }
      }

      if (typeof prompt === 'string' && prompt.trim() && typeof controller.prompt === 'function') {
        // Safe downgrade: DSH controller.create 仅接收 { cwd } 而无 OS 只读沙箱开关，只读模式附加显式只读约束并在服务端校验工作区指纹。
        const effectivePrompt = applyReadOnlyPromptGuard(prompt, isReadOnly, normalizedReadOnlyKind);
        await controller.prompt({
          requestId: crypto.randomUUID(),
          sessionId,
          mode: 'queue',
          content: [{ type: 'text', text: effectivePrompt }],
        }, createBridgeSignal());
      }
    } catch (err) {
      // 首轮启动（含 controller.prompt）失败时尽最大努力归档/取消孤儿会话并清理本地元数据，防止孤儿会话与脏索引泄漏。
      const registry = getService(ctx, 'workspaceRegistry');
      if (registry && typeof registry.archiveSession === 'function') {
        try {
          await registry.archiveSession(sessionId, { stopActivity: true });
        } catch (cleanupErr) {
          logMessage(ctx, 'warn', `[dsh-agent-board] 清理失败会话 ${sessionId} 归档异常：${cleanupErr?.message || cleanupErr}`);
        }
      } else if (typeof controller.cancel === 'function') {
        try {
          await controller.cancel({ sessionId });
        } catch (cleanupErr) {
          logMessage(ctx, 'warn', `[dsh-agent-board] 清理失败会话 ${sessionId} 取消异常：${cleanupErr?.message || cleanupErr}`);
        }
      }
      removeSessionMetadata(sessionId);
      throw err;
    }

    const response = {
      sessionId,
      sessionTitle: finalTitle || sessionId,
      readOnlyMode: isReadOnly,
      openHint: buildOpenHint(sessionId, openHintTemplate),
    };
    if (isDelegation) {
      response.ownerKind = 'Delegation';
      response.delegationRunId = normalizedDelegationRunId || sessionId;
      response.rootRunId = normalizedRootRunId || normalizedDelegationRunId || sessionId;
      response.delegationDepth = normalizedDelegationDepth;
    }
    return response;
  }

  /**
   * 查询单个会话运行状态。找不到会话时抛出 statusCode=404。
   * @param {string} sessionId
   */
  async function getSessionStatus(sessionId) {
    const controller = requireSessionController();
    const id = String(sessionId || '').trim();
    if (!id) {
      const err = new Error('缺少 sessionId');
      err.statusCode = 400;
      throw err;
    }

    let state;
    try {
      state = await readSessionState(controller, id);
    } catch (err) {
      if (isSessionNotFoundError(err)) {
        const notFound = new Error(`会话不存在：${id}`);
        notFound.statusCode = 404;
        throw notFound;
      }
      throw err;
    }

    if (!state) {
      const notFound = new Error(`会话不存在：${id}`);
      notFound.statusCode = 404;
      throw notFound;
    }

    const cached = sessionMeta.get(id);
    const runState = resolveSessionRunState(state, cached);
    const sourceUpdatedAt = normalizeTimestamp(state.updatedAt)
      || normalizeTimestamp(state.updateTimeUtc)
      || null;
    if (cached && cached.cancelling && runState !== 'Cancelling') {
      recordTaskSession(cached.taskId, id, cached.title, { cancelling: false, sourceUpdatedAt });
    }
    if (cached && runState === 'Exited' && !cached.archived && (state.archived === true || Boolean(state.archivedAt))) {
      recordTaskSession(cached.taskId, id, cached.title, { archived: true, cancelling: false, sourceUpdatedAt });
    }
    if (cached && sourceUpdatedAt && cached.sourceUpdatedAt !== sourceUpdatedAt) {
      recordTaskSession(cached.taskId, id, cached.title, { sourceUpdatedAt });
    }

    const title = state.title
      || state.projections?.values?.title
      || cached?.title
      || id;
    const summary = state.summary || defaultSummaryForRunState(runState);
    const updateTimeUtc = sourceUpdatedAt;

    return {
      runState,
      title,
      summary,
      openHint: buildOpenHint(id, openHintTemplate),
      updateTimeUtc,
    };
  }

  /**
   * 取消正在执行的会话。
   * @param {string} sessionId
   */
  async function cancelSession(sessionId) {
    const controller = requireSessionController();
    const id = String(sessionId || '').trim();
    const prev = sessionMeta.get(id);
    const prevCancelling = Boolean(prev?.cancelling);
    if (id) {
      recordTaskSession(prev?.taskId, id, prev?.title, { cancelling: true });
    }
    try {
      await controller.cancel({ sessionId: id });
    } catch (err) {
      if (id) {
        const latest = sessionMeta.get(id);
        if (!latest?.archived) {
          recordTaskSession(latest?.taskId ?? prev?.taskId, id, latest?.title ?? prev?.title, { cancelling: prevCancelling });
        }
      }
      throw err;
    }
    return { cancelled: true };
  }

  /**
   * 归档或取消归档会话。
   * @param {string} sessionId
   * @param {boolean} archived
   */
  async function archiveSession(sessionId, archived) {
    const registry = getService(ctx, 'workspaceRegistry');
    if (!registry) {
      const err = new Error('DSH workspaceRegistry 服务尚未就绪');
      err.statusCode = 503;
      throw err;
    }
    const id = String(sessionId || '').trim();
    const shouldArchive = Boolean(archived);
    if (shouldArchive) {
      await registry.archiveSession(id, { stopActivity: true });
    } else {
      await registry.unarchiveSession(id);
    }
    if (id) {
      const prev = sessionMeta.get(id);
      recordTaskSession(prev?.taskId, id, prev?.title, {
        archived: shouldArchive,
        cancelling: false,
      });
    }
    return { archived: shouldArchive };
  }

  /**
   * 根据工单编号反查全部关联会话 ID（内存索引 + DSH 会话列表标题匹配）。
   * @param {string | number} taskId
   */
  async function listTaskSessions(taskId) {
    const key = String(taskId ?? '').trim();
    const resultSet = new Set();

    if (key && taskSessions.has(key)) {
      for (const sid of taskSessions.get(key)) {
        resultSet.add(sid);
      }
    }

    const controller = getService(ctx, 'sessionController');
    if (key && controller && typeof controller.list === 'function') {
      try {
        const listed = await controller.list({}, createBridgeSignal());
        const items = extractSessionListItems(listed);
        const needle = `[#${key}]`;
        for (const item of items) {
          if (!item || typeof item !== 'object') continue;
          const sid = String(item.sessionId || item.id || '').trim();
          const title = String(item.projections?.values?.title || item.title || '');
          if (sid && title.includes(needle)) {
            resultSet.add(sid);
          }
        }
      } catch (err) {
        logMessage(ctx, 'warn', `[dsh-agent-board] 列举会话失败：${err?.message || err}`);
      }
    }

    return { sessionIds: Array.from(resultSet) };
  }

  /**
   * 根据委派运行 ID（wfd_*）反查全部关联会话 ID（独立 delegationSessions 桶 + 标题匹配，严禁与 taskSessions 混淆）。
   * @param {string} delegationRunId
   */
  async function listDelegationSessions(delegationRunId) {
    const key = String(delegationRunId ?? '').trim();
    const resultSet = new Set();

    if (key && delegationSessions.has(key)) {
      for (const sid of delegationSessions.get(key)) {
        resultSet.add(sid);
      }
    }

    const controller = getService(ctx, 'sessionController');
    if (key && controller && typeof controller.list === 'function') {
      try {
        const listed = await controller.list({}, createBridgeSignal());
        const items = extractSessionListItems(listed);
        const needle = `[WFD:${key}]`;
        for (const item of items) {
          if (!item || typeof item !== 'object') continue;
          const sid = String(item.sessionId || item.id || '').trim();
          const title = String(item.projections?.values?.title || item.title || '');
          if (sid && title.includes(needle)) {
            resultSet.add(sid);
          }
        }
      } catch (err) {
        logMessage(ctx, 'warn', `[dsh-agent-board] 列举委派会话失败：${err?.message || err}`);
      }
    }

    return { sessionIds: Array.from(resultSet) };
  }

  /**
   * 标记会话已合入：为标题追加 "[已合入] " 前缀。
   * @param {string} sessionId
   * @param {{ taskId?: number | string, currentTitle?: string, mergedCommitHash?: string }} [payload]
   */
  async function markSessionMerged(sessionId, payload = {}) {
    const id = String(sessionId || '').trim();
    const controller = getService(ctx, 'sessionController');
    const cached = sessionMeta.get(id);

    let baseTitle = typeof payload.currentTitle === 'string' ? payload.currentTitle.trim() : '';
    if (!baseTitle && cached?.title) {
      baseTitle = cached.title;
    }
    if (!baseTitle && controller) {
      try {
        const st = await readSessionState(controller, id);
        baseTitle = String(st?.title || st?.projections?.values?.title || '').trim();
      } catch {
        // 忽略读取失败，退回默认标题
      }
    }
    if (!baseTitle) {
      baseTitle = payload.taskId ? `[#${payload.taskId}]` : id;
    }

    const nextTitle = baseTitle.startsWith(MERGED_TITLE_PREFIX) || baseTitle.startsWith('[已合入]')
      ? baseTitle
      : `${MERGED_TITLE_PREFIX}${baseTitle}`;

    if (controller && typeof controller.rename === 'function') {
      try {
        await controller.rename({ sessionId: id, title: nextTitle });
      } catch (err) {
        logMessage(ctx, 'warn', `[dsh-agent-board] 标记合入重命名 ${id} 失败：${err?.message || err}`);
      }
    }

    recordTaskSession(payload.taskId ?? cached?.taskId, id, nextTitle);
    return { merged: true, title: nextTitle };
  }

  /**
   * 声明当前 DSH 桥接能力（含运行中原地追发 SupportsLiveSteering 与降级说明）。
   */
  function getCapabilities() {
    const controller = getService(ctx, 'sessionController');
    const supportsLiveSteering = Boolean(controller && typeof controller.prompt === 'function');
    return {
      supportsLiveSteering,
      steeringDegradationReason: supportsLiveSteering
        ? null
        : '当前 DeepSeek Harness sessionController 未暴露原地追发接口，补充指令将安全降级至下一步骤边界队列。',
    };
  }

  /**
   * 向已有 DSH 会话追发一条文本指令（例如父单设计师仲裁或运行中补充指令）。
   * @param {string} sessionId
   * @param {string} prompt
   * @param {{ liveSteering?: boolean }} [options]
   */
  async function sendPromptToSession(sessionId, prompt, options = {}) {
    const controller = requireSessionController();
    const id = String(sessionId || '').trim();
    const text = typeof prompt === 'string' ? prompt.trim() : '';
    if (!id || !text) {
      const err = new Error('缺少 sessionId 或 prompt');
      err.statusCode = 400;
      throw err;
    }

    if (typeof controller.prompt !== 'function') {
      const err = new Error('当前 DSH sessionController 不支持向已有会话发送消息');
      err.statusCode = 501;
      err.code = 'STEERING_UNSUPPORTED';
      throw err;
    }

    let currentState = null;
    try {
      currentState = await readSessionState(controller, id);
    } catch (err) {
      if (isSessionNotFoundError(err)) {
        const notFound = new Error(`会话不存在：${id}`);
        notFound.statusCode = 404;
        notFound.code = 'STEERING_SESSION_NOT_FOUND';
        throw notFound;
      }
    }
    const cached = sessionMeta.get(id);
    const runState = currentState ? resolveSessionRunState(currentState, cached) : (cached?.archived ? 'Exited' : 'Running');
    if (runState === 'Exited' || runState === 'Cancelling' || runState === 'Archived') {
      const err = new Error(`会话 ${id} 当前状态为 ${runState}，无法追发，请降级冷启动或排队至下一步骤边界`);
      err.statusCode = 409;
      err.code = options?.liveSteering ? 'STEERING_DEGRADED' : 'SESSION_NOT_ACTIVE';
      throw err;
    }

    const meta = sessionMeta.get(id);
    const isReadOnly = Boolean(meta?.readOnlyMode);
    const effectiveText = applyReadOnlyPromptGuard(text, isReadOnly, meta?.readOnlyModeKind);

    try {
      await controller.prompt({
        requestId: crypto.randomUUID(),
        sessionId: id,
        mode: 'queue',
        content: [{ type: 'text', text: effectiveText }],
      }, createBridgeSignal());
    } catch (err) {
      if (isSessionNotFoundError(err)) {
        const notFound = new Error(`会话不存在：${id}`);
        notFound.statusCode = 404;
        notFound.code = 'STEERING_SESSION_NOT_FOUND';
        throw notFound;
      }
      throw err;
    }

    const latestMeta = sessionMeta.get(id);
    // 保留并发期间可能已置位的 archived / cancelling 状态，严禁覆盖清空。
    recordTaskSession(
      latestMeta?.taskId,
      id,
      latestMeta?.title,
      latestMeta
        ? {
            archived: Boolean(latestMeta.archived),
            cancelling: Boolean(latestMeta.cancelling),
          }
        : {
            archived: false,
            cancelling: false,
          },
    );
    return {
      accepted: true,
      delivered: true,
      deliveryChannel: 'live_delivered',
      sessionId: id,
    };
  }

  /**
   * 尝试读取会话的 Token/费用用量（若底层 DSH 暂不暴露用量则返回 supported: false 优雅降级）。
   * @param {string} sessionId
   */
  async function getSessionUsage(sessionId) {
    const controller = requireSessionController();
    const id = String(sessionId || '').trim();
    if (!id) {
      const err = new Error('缺少 sessionId');
      err.statusCode = 400;
      throw err;
    }

    let rawUsage = null;
    if (typeof controller.getUsage === 'function') {
      rawUsage = await controller.getUsage({ sessionId: id });
    }

    let state = null;
    if (!rawUsage) {
      try {
        state = await readSessionState(controller, id);
        rawUsage = state?.usage || state?.tokenUsage || state?.metrics || null;
      } catch (err) {
        if (isSessionNotFoundError(err)) {
          const notFound = new Error(`会话不存在：${id}`);
          notFound.statusCode = 404;
          throw notFound;
        }
      }
    }

    const usageObj = (rawUsage && typeof rawUsage.usage === 'object' && rawUsage.usage !== null)
      ? rawUsage.usage
      : rawUsage;
    const rawInputTokens = Math.max(0, Number(
      usageObj?.inputTokens ?? usageObj?.input_tokens ?? usageObj?.promptTokens ?? usageObj?.prompt_tokens ?? usageObj?.promptTokenCount ?? 0,
    ) || 0);
    const outputTokens = Math.max(0, Number(
      usageObj?.outputTokens ?? usageObj?.output_tokens ?? usageObj?.completionTokens ?? usageObj?.completion_tokens ?? usageObj?.candidatesTokenCount ?? 0,
    ) || 0);
    const cachedTokens = Math.max(0, Number(
      usageObj?.cachedTokens ?? usageObj?.cached_tokens ?? usageObj?.cachedInputTokens ?? usageObj?.cached_input_tokens ??
      usageObj?.cacheReadInputTokens ?? usageObj?.cache_read_input_tokens ?? usageObj?.cachedContentTokenCount ?? 0,
    ) || 0);
    const cacheCreationTokens = Math.max(0, Number(
      usageObj?.cacheCreationInputTokens ?? usageObj?.cache_creation_input_tokens ?? 0,
    ) || 0);

    const explicitIncludesCached = typeof usageObj?.inputTokensIncludesCached === 'boolean'
      ? usageObj.inputTokensIncludesCached
      : (typeof usageObj?.input_tokens_includes_cached === 'boolean'
        ? usageObj.input_tokens_includes_cached
        : (typeof rawUsage?.inputTokensIncludesCached === 'boolean'
          ? rawUsage.inputTokensIncludesCached
          : (typeof rawUsage?.input_tokens_includes_cached === 'boolean' ? rawUsage.input_tokens_includes_cached : null)));

    const hasAnthropicExclusive = usageObj != null && (
      typeof usageObj.cache_read_input_tokens === 'number' ||
      typeof usageObj.cache_creation_input_tokens === 'number' ||
      typeof usageObj.cacheCreationInputTokens === 'number'
    );
    const hasCamelCacheRead = usageObj != null && typeof usageObj.cacheReadInputTokens === 'number';

    let inputTokens = rawInputTokens;
    if (explicitIncludesCached === false || (explicitIncludesCached !== true && hasAnthropicExclusive)) {
      inputTokens += cachedTokens + cacheCreationTokens;
    } else if (cachedTokens > inputTokens) {
      inputTokens = hasCamelCacheRead && explicitIncludesCached !== true
        ? inputTokens + cachedTokens
        : cachedTokens;
    }

    const estimatedCostUsd = Math.max(0, Number(
      usageObj?.estimatedCostUsd ?? usageObj?.estimated_cost_usd ?? usageObj?.costUsd ?? usageObj?.cost_usd ??
      usageObj?.totalCostUsd ?? usageObj?.total_cost_usd ?? rawUsage?.estimatedCostUsd ?? rawUsage?.totalCostUsd ?? 0,
    ) || 0);
    const durationMs = Math.max(0, Number(
      usageObj?.durationMs ?? usageObj?.duration_ms ?? usageObj?.elapsedMs ?? usageObj?.elapsed_ms ?? rawUsage?.durationMs ?? rawUsage?.duration_ms ?? 0,
    ) || 0);
    const model = String(usageObj?.model || rawUsage?.model || state?.model || '').trim();
    const hasUsage = inputTokens > 0 || outputTokens > 0 || cachedTokens > 0 || estimatedCostUsd > 0;

    return {
      supported: hasUsage,
      sessionId: id,
      model,
      inputTokens,
      outputTokens,
      cachedTokens,
      inputTokensIncludesCached: true,
      estimatedCostUsd,
      durationMs,
    };
  }

  return {
    getCapabilities,
    listModels,
    createSession,
    sendPromptToSession,
    getSessionStatus,
    getSessionUsage,
    cancelSession,
    archiveSession,
    listTaskSessions,
    listDelegationSessions,
    markSessionMerged,
  };
}
