import crypto from 'node:crypto';
import { DEFAULT_OPEN_HINT_TEMPLATE, MERGED_TITLE_PREFIX } from './config.js';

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
 * 创建 DeepSeek Harness 运行时桥接服务。
 * @param {any} ctx
 * @param {{ openHintTemplate?: string }} [options]
 */
export function createDshBridge(ctx, options = {}) {
  const openHintTemplate = options.openHintTemplate || DEFAULT_OPEN_HINT_TEMPLATE;
  /** @type {Map<string, Set<string>>} */
  const taskSessions = new Map();
  /** @type {Map<string, { taskId?: string, title?: string, updatedAt: string }>} */
  const sessionMeta = new Map();

  function requireSessionController() {
    const controller = getService(ctx, 'sessionController');
    if (!controller) {
      const err = new Error('DSH sessionController 服务尚未就绪');
      err.statusCode = 503;
      throw err;
    }
    return controller;
  }

  function recordTaskSession(taskId, sessionId, title, extraMeta = {}) {
    const key = taskId !== undefined && taskId !== null && String(taskId).trim() !== ''
      ? String(taskId).trim()
      : null;
    if (key) {
      let bucket = taskSessions.get(key);
      if (!bucket) {
        bucket = new Set();
        taskSessions.set(key, bucket);
      }
      bucket.add(sessionId);
    }
    const prev = sessionMeta.get(sessionId);
    sessionMeta.set(sessionId, {
      ...prev,
      ...extraMeta,
      taskId: key ?? prev?.taskId,
      title: title || prev?.title || '',
      updatedAt: new Date().toISOString(),
    });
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
      taskId,
      sessionTitle,
      prompt,
      model,
      worktreePath,
      readOnlyMode,
    } = payload;
    const isReadOnly = Boolean(readOnlyMode);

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
    recordTaskSession(taskId, sessionId, finalTitle, { readOnlyMode: isReadOnly });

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
      const effectivePrompt = isReadOnly
        ? `[READ-ONLY MODE] 当前处于只读审查模式：严禁修改、新建或删除工作区内的任何文件，严禁执行写入或提交命令。\n\n${prompt}`
        : prompt;
      await controller.prompt({
        requestId: crypto.randomUUID(),
        sessionId,
        mode: 'queue',
        content: [{ type: 'text', text: effectivePrompt }],
      }, createBridgeSignal());
    }

    return {
      sessionId,
      sessionTitle: finalTitle || sessionId,
      readOnlyMode: isReadOnly,
      openHint: buildOpenHint(sessionId, openHintTemplate),
    };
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
    const runState = state.running ? 'Running' : 'Idle';
    const title = state.title
      || state.projections?.values?.title
      || cached?.title
      || id;
    const summary = state.summary
      || (state.running ? 'DeepSeek Harness 正在执行中' : 'DeepSeek Harness 空闲');
    const updateTimeUtc = normalizeTimestamp(state.updatedAt)
      || normalizeTimestamp(state.updateTimeUtc)
      || cached?.updatedAt
      || new Date().toISOString();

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
    await controller.cancel({ sessionId: id });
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
   * 向已有 DSH 会话追发一条文本指令（例如父单设计师仲裁）。
   * @param {string} sessionId
   * @param {string} prompt
   */
  async function sendPromptToSession(sessionId, prompt) {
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
      throw err;
    }

    try {
      await controller.prompt({
        requestId: crypto.randomUUID(),
        sessionId: id,
        mode: 'queue',
        content: [{ type: 'text', text }],
      }, createBridgeSignal());
    } catch (err) {
      if (isSessionNotFoundError(err)) {
        const notFound = new Error(`会话不存在：${id}`);
        notFound.statusCode = 404;
        throw notFound;
      }
      throw err;
    }

    recordTaskSession(sessionMeta.get(id)?.taskId, id, sessionMeta.get(id)?.title);
    return { accepted: true, sessionId: id };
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

    const inputTokens = Number(rawUsage?.inputTokens ?? rawUsage?.input_tokens ?? rawUsage?.promptTokens ?? 0) || 0;
    const outputTokens = Number(rawUsage?.outputTokens ?? rawUsage?.output_tokens ?? rawUsage?.completionTokens ?? 0) || 0;
    const cachedTokens = Number(rawUsage?.cachedTokens ?? rawUsage?.cached_tokens ?? rawUsage?.cacheReadInputTokens ?? 0) || 0;
    const estimatedCostUsd = Number(rawUsage?.estimatedCostUsd ?? rawUsage?.costUsd ?? rawUsage?.totalCostUsd ?? 0) || 0;
    const durationMs = Number(rawUsage?.durationMs ?? rawUsage?.duration_ms ?? 0) || 0;
    const model = String(rawUsage?.model || state?.model || '').trim();
    const hasUsage = inputTokens > 0 || outputTokens > 0 || cachedTokens > 0 || estimatedCostUsd > 0;

    return {
      supported: hasUsage,
      sessionId: id,
      model,
      inputTokens,
      outputTokens,
      cachedTokens,
      estimatedCostUsd,
      durationMs,
    };
  }

  return {
    listModels,
    createSession,
    sendPromptToSession,
    getSessionStatus,
    getSessionUsage,
    cancelSession,
    archiveSession,
    listTaskSessions,
    markSessionMerged,
  };
}
