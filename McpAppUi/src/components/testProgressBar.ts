import type { TestQueueSnapshot, TestRunRecord } from '../types';
import { esc, formatDuration } from '../utils';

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

function formatKindLabel(run: TestRunRecord): string {
  if (run.kind === 'MergeVerify') return '🔀 合并验证';
  if (run.kind === 'Filtered') return '🧪 定向测试';
  return '🧪 托管测试';
}

function computeProgressPercent(run: TestRunRecord): number {
  if (run.status === 'Succeeded') return 100;
  if (run.status === 'Queued') return 0;
  const total = run.totalStepCount || 0;
  const completed = run.completedStepCount || 0;
  if (total <= 0) {
    return run.status === 'Running' ? 25 : 0;
  }
  // 当前步骤进行中时给一点视觉推进量，避免 0/6 看起来像卡住
  const visualUnits = run.status === 'Running' && completed < total ? completed + 0.35 : completed;
  return Math.max(6, Math.min(100, Math.round((visualUnits / total) * 100)));
}

function formatElapsed(startedAtUtc?: string | null, completedAtUtc?: string | null): string {
  if (!startedAtUtc) return '';
  const startMs = new Date(startedAtUtc).getTime();
  if (!Number.isFinite(startMs)) return '';
  const endMs = completedAtUtc ? new Date(completedAtUtc).getTime() : Date.now();
  const sec = Math.max(0, (endMs - startMs) / 1000);
  return formatDuration(sec);
}

export function renderCardTestProgress(run: TestRunRecord | undefined, taskStatus: string): string {
  if (!run) return '';
  const isTerminalTask = taskStatus === 'Done' || taskStatus === 'Cancelled';
  if (isTerminalTask && run.status !== 'Running' && run.status !== 'Queued') {
    return '';
  }

  const kindLabel = formatKindLabel(run);
  if (run.status === 'Running') {
    const pct = computeProgressPercent(run);
    const total = run.totalStepCount || 0;
    const stepText = total > 0
      ? `步骤 ${Math.min(run.currentStepIndex || (run.completedStepCount || 0) + 1, total)}/${total}`
      : '执行中';
    const elapsed = formatElapsed(run.startedAtUtc);
    const cmdText = run.currentStepCommand || (run.filter ? `filter: ${run.filter}` : `预设：${run.verifyPreset}`);
    const fillCls = run.kind === 'MergeVerify' ? 'test-progress-fill is-merge' : 'test-progress-fill is-running';
    return `
      <div class="test-progress-box is-running" title="${esc(`${kindLabel} ${stepText}\n当前命令：${cmdText}`)}">
        <div class="test-progress-head">
          <span>${esc(kindLabel)} · <strong>${esc(stepText)}</strong></span>
          <span class="test-progress-meta">${pct}%${elapsed ? ` · ${esc(elapsed)}` : ''}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${fillCls}" style="width:${pct}%;"></div>
        </div>
        <div class="test-progress-cmd">${esc(cmdText)}</div>
      </div>
    `;
  }

  if (run.status === 'Queued') {
    const posText = run.queuePosition > 0 ? `第 ${run.queuePosition} 位` : '排队中';
    const queueNote = run.kind === 'MergeVerify'
      ? '合并高优插队'
      : run.filter
        ? `filter: ${run.filter}`
        : `预设 ${run.verifyPreset}`;
    return `
      <div class="test-progress-box is-queued" title="${esc(`${kindLabel}排队 ${posText}（${queueNote}）`)}">
        <div class="test-progress-head">
          <span>⏳ ${esc(kindLabel)}排队 <strong>${esc(posText)}</strong></span>
          <span class="test-progress-meta">${esc(queueNote)}</span>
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

export function renderDetailTestProgressSection(run: TestRunRecord | null | undefined): string {
  if (!run) return '';
  const kindLabel = formatKindLabel(run);
  const pct = computeProgressPercent(run);
  const total = run.totalStepCount || (run.steps?.length || 0);
  const completed = run.completedStepCount || 0;
  const elapsed = formatElapsed(run.startedAtUtc, run.completedAtUtc);
  const statusBadge = run.status === 'Running'
    ? '执行中'
    : run.status === 'Queued'
      ? `排队第 ${run.queuePosition || 1} 位`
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

  const stepsHtml = (run.steps || []).length > 0
    ? `
      <div class="test-step-list">
        ${run.steps!.map((s, idx) => `
          <div class="test-step-item ${s.succeeded ? 'is-pass' : 'is-fail'}">
            <span>${s.succeeded ? '✓' : '✕'} [${idx + 1}] ${esc(s.command)}</span>
            <span class="task-id">exit=${s.exitCode} · ${(s.durationMs / 1000).toFixed(1)}s</span>
          </div>
        `).join('')}
      </div>
    `
    : '';

  return `
    <div class="section">
      <div class="section-head">
        <h3>${esc(kindLabel)}进度（${esc(statusBadge)}）</h3>
        <span class="task-id">${esc(run.runId)}${elapsed ? ` · ${esc(elapsed)}` : ''}</span>
      </div>
      <div class="test-progress-box test-progress-detail">
        <div class="test-progress-head">
          <span>预设：<strong>${esc(run.verifyPreset)}</strong>${run.filter ? ` · Filter：<code>${esc(run.filter)}</code>` : ''}${total > 0 ? ` · 步骤 ${completed}/${total}` : ''}</span>
          <strong class="test-progress-meta">${pct}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${fillCls}" style="width:${pct}%;"></div>
        </div>
        ${run.currentStepCommand ? `<div class="test-progress-cmd">当前：${esc(run.currentStepCommand)}</div>` : ''}
        ${run.summary ? `<div class="task-id" style="margin-top:4px;">${esc(run.summary)}</div>` : ''}
        ${run.logFilePath ? `<div class="task-id mono" style="margin-top:3px;">日志：${esc(run.logFilePath)}</div>` : ''}
        ${stepsHtml}
      </div>
    </div>
  `;
}
