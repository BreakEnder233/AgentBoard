import type {
  ActiveMergeStatus,
  MergeQueueEntrySnapshot,
  MergeQueueSnapshot,
  TestQueueSnapshot,
  TestRunRecord,
  TestRunStepPlanItem
} from '../types';
import { esc, formatDuration, formatMsDuration } from '../utils';

export function buildTestRunByTaskMap(testQueue?: TestQueueSnapshot | null): Map<number, TestRunRecord> {
  const map = new Map<number, TestRunRecord>();
  if (!testQueue) return map;

  // 优先级：运行中 > 排队中 > 最近完成
  for (const run of testQueue.recentCompleted || []) {
    if (!map.has(run.taskId)) {
      map.set(run.taskId, run);
    }
  }
  for (const run of testQueue.queued || []) {
    map.set(run.taskId, run);
  }
  for (const run of testQueue.running || []) {
    map.set(run.taskId, run);
  }
  return map;
}

export function buildMergeQueueEntryMap(mergeQueue?: MergeQueueSnapshot | null): Map<number, MergeQueueEntrySnapshot> {
  const map = new Map<number, MergeQueueEntrySnapshot>();
  if (!mergeQueue) return map;
  for (const entry of mergeQueue.queued || []) {
    map.set(entry.taskId, entry);
  }
  return map;
}

function formatKindLabel(run: TestRunRecord): string {
  if (run.kind === 'MergeVerify') return '🔀 合并验证';
  if (run.kind === 'Filtered') return '🧪 定向测试';
  return '🧪 托管测试';
}

function computeProgressInfo(run: TestRunRecord): { pct: number; basePct: number; spanPct: number; currentStepEstMs: number } {
  if (run.status === 'Succeeded') return { pct: 100, basePct: 100, spanPct: 0, currentStepEstMs: 0 };
  if (run.status === 'Queued') return { pct: 0, basePct: 0, spanPct: 0, currentStepEstMs: 0 };

  const planned = run.plannedSteps || [];
  const total = run.totalStepCount || planned.length || 0;
  const completed = run.completedStepCount || 0;

  if (total <= 0) {
    return { pct: run.status === 'Running' ? 28 : 0, basePct: 15, spanPct: 70, currentStepEstMs: 0 };
  }

  const basePct = (completed / total) * 100;
  const spanPct = (1 / total) * 100;
  const activeStep = planned.find(s => s.status === 'Running');
  const currentStepEstMs = activeStep?.estimatedDurationMs || 0;

  if (run.status === 'Running' && currentStepEstMs > 0 && run.currentStepStartedAtUtc) {
    const elapsed = Math.max(0, Date.now() - new Date(run.currentStepStartedAtUtc).getTime());
    const ratio = Math.min(0.95, Math.max(0.08, elapsed / currentStepEstMs));
    return {
      pct: Math.min(97, Math.max(5, Math.round(basePct + spanPct * ratio))),
      basePct,
      spanPct,
      currentStepEstMs
    };
  }

  const visualUnits = run.status === 'Running' && completed < total ? completed + 0.35 : completed;
  return {
    pct: Math.max(6, Math.min(97, Math.round((visualUnits / total) * 100))),
    basePct,
    spanPct,
    currentStepEstMs
  };
}

function formatElapsed(startedAtUtc?: string | null, completedAtUtc?: string | null): string {
  if (!startedAtUtc) return '';
  const startMs = new Date(startedAtUtc).getTime();
  if (!Number.isFinite(startMs)) return '';
  const endMs = completedAtUtc ? new Date(completedAtUtc).getTime() : Date.now();
  return formatDuration(Math.max(0, (endMs - startMs) / 1000));
}

function renderStepChips(planned?: TestRunStepPlanItem[]): string {
  if (!planned || planned.length === 0) return '';
  return `
    <div class="step-chips">
      ${planned.map(s => {
        const cls = s.status === 'Succeeded'
          ? 'is-pass'
          : s.status === 'Running'
            ? 'is-run'
            : s.status === 'Failed'
              ? 'is-fail'
              : '';
        const icon = s.status === 'Succeeded' ? '✓' : s.status === 'Running' ? '●' : s.status === 'Failed' ? '✕' : '○';
        const coresHint = s.overrideMaxCpuCores && s.overrideMaxCpuCores > 0 ? ` ${s.overrideMaxCpuCores}核` : '';
        const dur = s.actualDurationMs
          ? ` ${formatMsDuration(s.actualDurationMs)}`
          : s.estimatedDurationMs && s.status !== 'Running'
            ? ` ~${formatMsDuration(s.estimatedDurationMs)}`
            : '';
        return `<span class="step-chip ${cls}" title="${esc(s.command)}">${icon} ${esc(s.shortLabel)}${esc(coresHint)}${esc(dur)}</span>`;
      }).join('')}
    </div>
  `;
}

export function renderCardMergeProgress(
  activeMerge: ActiveMergeStatus | null | undefined,
  queuedEntry: MergeQueueEntrySnapshot | undefined,
  mergeVerifyRun: TestRunRecord | undefined
): string {
  if (activeMerge) {
    const total = Math.max(1, activeMerge.totalStages || 8);
    const idx = Math.min(total, Math.max(1, activeMerge.stageIndex || 1));
    const segs = Array.from({ length: total }, (_, i) => {
      const cls = i + 1 < idx ? 'is-done' : i + 1 === idx ? 'is-active' : '';
      return `<span class="merge-stage-seg ${cls}"></span>`;
    }).join('');
    const elapsed = formatElapsed(activeMerge.startedAtUtc);
    const remHint = activeMerge.estimatedRemainingMs && activeMerge.estimatedRemainingMs > 0
      ? ` · 约剩 ${formatMsDuration(activeMerge.estimatedRemainingMs)}`
      : '';
    const reuseNote = activeMerge.reusedVerifiedRunId
      ? `<div class="test-progress-cmd" style="color:var(--ok);">⚡ 命中已验证结果 ${esc(activeMerge.reusedVerifiedRunId)}，跳过重跑</div>`
      : activeMerge.detailNote
        ? `<div class="test-progress-cmd">${esc(activeMerge.detailNote)}</div>`
        : '';

    const subTestHtml = mergeVerifyRun && mergeVerifyRun.status === 'Running'
      ? renderCardTestProgress(mergeVerifyRun, 'MergeQueued', true)
      : '';

    return `
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>🔀 <strong>正在合入 · ${esc(activeMerge.stageLabel)}</strong> (${idx}/${total})</span>
          <span class="test-progress-meta" data-live-since="${esc(activeMerge.startedAtUtc)}" data-live-suffix="${esc(remHint)}">${esc(elapsed)}${esc(remHint)}</span>
        </div>
        <div class="merge-stage-segs">${segs}</div>
        ${reuseNote}
      </div>
      ${subTestHtml}
    `;
  }

  if (queuedEntry) {
    const reuseTag = queuedEntry.likelyReusableVerification
      ? '<span style="color:var(--ok);">⚡ 可复用验证</span>'
      : '';
    const lockNote = queuedEntry.blockedByMergeLock
      ? '<span style="color:var(--warn);">🔒 等待冲突单解锁</span>'
      : queuedEntry.estimatedWaitMs !== null && queuedEntry.estimatedWaitMs !== undefined
        ? (queuedEntry.estimatedWaitMs <= 1000 ? '即将轮到' : `预计等 ~${formatMsDuration(queuedEntry.estimatedWaitMs)}`)
        : '排队等待合入';

    return `
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>⏳ 合并排队 <strong>第 ${queuedEntry.queuePosition} 位</strong></span>
          <span class="test-progress-meta">${lockNote}</span>
        </div>
        ${reuseTag ? `<div class="test-progress-cmd">${reuseTag}</div>` : ''}
      </div>
    `;
  }

  return '';
}

export function renderCardTestProgress(
  run: TestRunRecord | undefined,
  taskStatus: string,
  compact = false
): string {
  if (!run) return '';
  const isTerminalTask = taskStatus === 'Done' || taskStatus === 'Cancelled';
  if (isTerminalTask && run.status !== 'Running' && run.status !== 'Queued') {
    return '';
  }

  const kindLabel = formatKindLabel(run);
  if (run.status === 'Running') {
    const prog = computeProgressInfo(run);
    const total = run.totalStepCount || run.plannedSteps?.length || 0;
    const curIdx = Math.min(run.currentStepIndex || (run.completedStepCount || 0) + 1, Math.max(1, total));
    const stepText = total > 0 ? `${curIdx}/${total}` : '执行中';
    const activeStep = run.plannedSteps?.find(s => s.status === 'Running');
    const stepName = activeStep?.shortLabel || run.currentStepCommand || `预设 ${run.verifyPreset}`;
    const sinceIso = run.startedAtUtc || '';
    const estTotalMs = run.estimatedTotalMs || 0;
    const elapsed = formatElapsed(sinceIso);
    const remHint = run.estimatedRemainingMs && run.estimatedRemainingMs > 0
      ? ` · 约剩 ${formatMsDuration(run.estimatedRemainingMs)}`
      : '';
    const fillCls = run.kind === 'MergeVerify' ? 'test-progress-fill is-merge' : 'test-progress-fill is-running';

    return `
      <div class="test-progress-box is-running" title="${esc(`${kindLabel} ${stepText}\n当前命令：${run.currentStepCommand || stepName}`)}">
        <div class="test-progress-head">
          <span>${esc(kindLabel)} · <strong>${esc(stepName)}</strong> (${esc(stepText)})</span>
          <span class="test-progress-meta"
            data-live-since="${esc(sinceIso)}"
            data-live-est-ms="${estTotalMs > 0 ? estTotalMs : ''}">${esc(elapsed)}${esc(remHint)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${fillCls}"
            style="width:${prog.pct}%;"
            data-live-bar-since="${esc(run.currentStepStartedAtUtc || sinceIso)}"
            data-live-bar-est-ms="${prog.currentStepEstMs}"
            data-live-bar-base-pct="${prog.basePct.toFixed(1)}"
            data-live-bar-span-pct="${prog.spanPct.toFixed(1)}"></div>
        </div>
        ${!compact && run.plannedSteps?.length ? renderStepChips(run.plannedSteps) : ''}
      </div>
    `;
  }

  if (run.status === 'Queued') {
    const posText = run.queuePosition > 0 ? `第 ${run.queuePosition} 位` : '排队中';
    const waitHint = run.estimatedRemainingMs !== null && run.estimatedRemainingMs !== undefined
      ? (run.estimatedRemainingMs <= 1000 ? '即将开跑' : `预计等 ~${formatMsDuration(run.estimatedRemainingMs)}`)
      : run.kind === 'MergeVerify'
        ? '合并高优插队'
        : `预设 ${run.verifyPreset}`;
    return `
      <div class="test-progress-box is-queued" title="${esc(`${kindLabel}排队 ${posText}`)}">
        <div class="test-progress-head">
          <span>⏳ ${esc(kindLabel)}排队 <strong>${esc(posText)}</strong></span>
          <span class="test-progress-meta">${esc(waitHint)}</span>
        </div>
      </div>
    `;
  }

  if (run.status === 'Succeeded') {
    const reuseTag = run.reusableForMerge ? ' · 合并可复用' : '';
    const elapsed = formatElapsed(run.startedAtUtc, run.completedAtUtc);
    return `
      <div class="test-progress-box is-pass" title="${esc(run.summary || '托管测试已通过')}">
        <div class="test-progress-head">
          <span>✓ ${esc(kindLabel)}通过${esc(reuseTag)}</span>
          <span class="test-progress-meta">${elapsed ? esc(elapsed) : ''}</span>
        </div>
      </div>
    `;
  }

  if (run.status === 'Failed') {
    return `
      <div class="test-progress-box is-fail" title="${esc(run.errorMessage || run.summary || '托管测试失败')}">
        <div class="test-progress-head">
          <span>✕ ${esc(kindLabel)}失败</span>
          <span class="test-progress-meta">${esc(run.verifyPreset)}</span>
        </div>
        ${run.errorMessage ? `<div class="test-progress-cmd">${esc(run.errorMessage)}</div>` : ''}
      </div>
    `;
  }

  return '';
}

export function renderDetailMergeProgressSection(
  activeMerge: ActiveMergeStatus | null | undefined,
  queuedEntry: MergeQueueEntrySnapshot | undefined
): string {
  if (!activeMerge && !queuedEntry) return '';

  if (activeMerge) {
    const total = Math.max(1, activeMerge.totalStages || 8);
    const idx = Math.min(total, Math.max(1, activeMerge.stageIndex || 1));
    const segs = Array.from({ length: total }, (_, i) => {
      const cls = i + 1 < idx ? 'is-done' : i + 1 === idx ? 'is-active' : '';
      return `<span class="merge-stage-seg ${cls}"></span>`;
    }).join('');
    const elapsed = formatElapsed(activeMerge.startedAtUtc);
    const remHint = activeMerge.estimatedRemainingMs && activeMerge.estimatedRemainingMs > 0
      ? ` · 约剩 ${formatMsDuration(activeMerge.estimatedRemainingMs)}`
      : '';
    return `
      <div class="section">
        <div class="section-head">
          <h3>🔀 实时合并进度（阶段 ${idx}/${total}）</h3>
          <span class="test-progress-meta" data-live-since="${esc(activeMerge.startedAtUtc)}" data-live-suffix="${esc(remHint)}">${esc(elapsed)}${esc(remHint)}</span>
        </div>
        <div class="test-progress-box test-progress-detail is-merge-active">
          <div class="test-progress-head">
            <strong>${esc(activeMerge.stageLabel)}</strong>
            ${activeMerge.reusedVerifiedRunId ? `<span style="color:var(--ok);">⚡ 复用测试 ${esc(activeMerge.reusedVerifiedRunId)}</span>` : ''}
          </div>
          <div class="merge-stage-segs">${segs}</div>
          ${activeMerge.detailNote ? `<div class="text-muted">${esc(activeMerge.detailNote)}</div>` : ''}
        </div>
      </div>
    `;
  }

  return `
    <div class="section">
      <div class="section-head">
        <h3>🔀 合并排队状态</h3>
        <span class="test-progress-meta">第 ${queuedEntry!.queuePosition} 位</span>
      </div>
      <div class="test-progress-box test-progress-detail is-queued">
        <div class="test-progress-head">
          <span>${queuedEntry!.blockedByMergeLock ? '🔒 等待合并独占冲突单解锁后放行' : '排队等待串行合入主干'}</span>
          <span class="test-progress-meta">${queuedEntry!.estimatedWaitMs ? `预计等待 ~${formatMsDuration(queuedEntry!.estimatedWaitMs)}` : ''}</span>
        </div>
        ${queuedEntry!.likelyReusableVerification ? '<div class="text-muted" style="color:var(--ok);">⚡ 该工单已有通过的托管测试记录，变基无冲突时可直接跳过重跑验证</div>' : ''}
      </div>
    </div>
  `;
}

export function renderDetailTestProgressSection(run: TestRunRecord | null | undefined): string {
  if (!run) return '';
  const kindLabel = formatKindLabel(run);
  const prog = computeProgressInfo(run);
  const total = run.totalStepCount || run.plannedSteps?.length || run.steps?.length || 0;
  const completed = run.completedStepCount || 0;
  const elapsed = formatElapsed(run.startedAtUtc, run.completedAtUtc);
  const statusBadge = run.status === 'Running'
    ? '执行中'
    : run.status === 'Queued'
      ? `排队第 ${run.queuePosition || 1} 位`
      : run.status === 'Yielded'
        ? '已让路重排'
        : run.status === 'Succeeded'
          ? '已通过'
          : run.status === 'Failed'
            ? '未通过'
            : '已取消';

  const fillCls = run.status === 'Succeeded'
    ? 'test-progress-fill is-done'
    : run.status === 'Failed'
      ? 'test-progress-fill is-fail'
      : run.kind === 'MergeVerify'
        ? 'test-progress-fill is-merge'
        : 'test-progress-fill is-running';

  const planned = run.plannedSteps && run.plannedSteps.length > 0 ? run.plannedSteps : null;
  const stepsHtml = planned
    ? `
      <div class="test-step-list">
        ${planned.map(s => {
          const itemCls = s.status === 'Succeeded'
            ? 'is-pass'
            : s.status === 'Running'
              ? 'is-run'
              : s.status === 'Failed'
                ? 'is-fail'
                : 'is-pending';
          const icon = s.status === 'Succeeded' ? '✓' : s.status === 'Running' ? '⟳' : s.status === 'Failed' ? '✕' : '○';
          let rightText = '';
          if (s.actualDurationMs) {
            rightText = `${(s.actualDurationMs / 1000).toFixed(1)}s${s.exitCode !== null && s.exitCode !== undefined && s.exitCode !== 0 ? ` · exit=${s.exitCode}` : ''}`;
          } else if (s.status === 'Running') {
            const estPart = s.estimatedDurationMs ? ` / 预计 ~${formatMsDuration(s.estimatedDurationMs)}` : '';
            rightText = `<span data-live-since="${esc(run.currentStepStartedAtUtc || run.startedAtUtc || '')}" data-live-suffix="${esc(estPart)}">进行中${esc(estPart)}</span>`;
          } else if (s.estimatedDurationMs) {
            rightText = `预计 ~${formatMsDuration(s.estimatedDurationMs)}`;
          } else {
            rightText = s.status === 'Skipped' ? '已跳过' : '待执行';
          }
          return `
            <div class="test-step-item ${itemCls}" title="${esc(s.command)}">
              <span>${icon} [${s.index}] <strong>${esc(s.shortLabel)}</strong> <span class="text-faint mono">${esc(s.command)}</span></span>
              <span class="test-progress-meta">${rightText}</span>
            </div>
          `;
        }).join('')}
      </div>
    `
    : (run.steps || []).length > 0
      ? `
        <div class="test-step-list">
          ${run.steps!.map((s, idx) => `
            <div class="test-step-item ${s.succeeded ? 'is-pass' : 'is-fail'}">
              <span>${s.succeeded ? '✓' : '✕'} [${idx + 1}] ${esc(s.command)}</span>
              <span class="test-progress-meta">exit=${s.exitCode} · ${(s.durationMs / 1000).toFixed(1)}s</span>
            </div>
          `).join('')}
        </div>
      `
      : '';

  const estSummary = run.status === 'Running' && run.estimatedRemainingMs
    ? ` · 约剩 ${formatMsDuration(run.estimatedRemainingMs)}`
    : run.status === 'Queued' && run.estimatedRemainingMs
      ? ` · 预计等待 ~${formatMsDuration(run.estimatedRemainingMs)}`
      : '';

  return `
    <div class="section">
      <div class="section-head">
        <h3>${esc(kindLabel)}进度（${esc(statusBadge)}）</h3>
        <span class="test-progress-meta" ${run.status === 'Running' && run.startedAtUtc ? `data-live-since="${esc(run.startedAtUtc)}" data-live-est-ms="${run.estimatedTotalMs || ''}"` : ''}>${esc(run.runId)}${elapsed ? ` · ${esc(elapsed)}` : ''}${esc(estSummary)}</span>
      </div>
      <div class="test-progress-box test-progress-detail">
        <div class="test-progress-head">
          <span>预设：<strong>${esc(run.verifyPreset)}</strong>${run.filter ? ` · Filter：<code>${esc(run.filter)}</code>` : ''}${total > 0 ? ` · 步骤 ${completed}/${total}` : ''}</span>
          <strong class="test-progress-meta">${prog.pct}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${fillCls}" style="width:${prog.pct}%;"></div>
        </div>
        ${run.summary ? `<div class="text-muted" style="margin-top:4px;">${esc(run.summary)}</div>` : ''}
        ${run.logFilePath ? `
          <div class="action-bar" style="margin-top:4px;justify-content:space-between;gap:8px;">
            <span class="text-faint mono" style="font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${esc(run.logFilePath)}">日志：${esc(run.logFilePath)}</span>
            <button type="button" class="btn btn-xs" data-open-test-log="${esc(run.runId)}">📋 查看测试日志</button>
          </div>
        ` : ''}
        ${stepsHtml}
      </div>
    </div>
  `;
}
