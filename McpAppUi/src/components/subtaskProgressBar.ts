import type { SubtaskProgressSummary, TaskItem } from '../types';
import { esc } from '../utils';

export function computeFallbackSubtaskProgress(subtasks: TaskItem[]): SubtaskProgressSummary | null {
  if (!subtasks || subtasks.length === 0) {
    return null;
  }

  let completedCount = 0;
  let cancelledCount = 0;
  let failedCount = 0;
  let activeCount = 0;

  for (const sub of subtasks) {
    if (sub.status === 'Done') completedCount++;
    else if (sub.status === 'Cancelled') cancelledCount++;
    else if (sub.status === 'Failed') failedCount++;
    else activeCount++;
  }

  const effectiveTotalCount = subtasks.length - cancelledCount;
  const completionPercent = effectiveTotalCount > 0
    ? Math.round((completedCount * 1000) / effectiveTotalCount) / 10
    : 0;

  return {
    totalCount: subtasks.length,
    effectiveTotalCount,
    completedCount,
    cancelledCount,
    activeCount,
    failedCount,
    completionPercent
  };
}

export function renderSubtaskProgressBar(
  progress: SubtaskProgressSummary | null | undefined,
  variant: 'card' | 'tree' | 'detail' | 'row'
): string {
  if (!progress || progress.totalCount <= 0) {
    return '';
  }

  const pct = Math.max(0, Math.min(100, Math.round(progress.completionPercent)));
  const isAllDone = progress.effectiveTotalCount > 0 && progress.completedCount >= progress.effectiveTotalCount;
  const hasFailed = progress.failedCount > 0;
  const fillCls = isAllDone
    ? 'subtask-progress-fill is-done'
    : hasFailed
      ? 'subtask-progress-fill is-warn'
      : 'subtask-progress-fill';

  const tooltipParts: string[] = [
    `子单完成率 ${progress.completedCount}/${progress.effectiveTotalCount}（${pct}%）`
  ];
  if (progress.activeCount > 0) tooltipParts.push(`进行中/待执行 ${progress.activeCount}`);
  if (progress.failedCount > 0) tooltipParts.push(`需介入 ${progress.failedCount}`);
  if (progress.cancelledCount > 0) tooltipParts.push(`已撤销 ${progress.cancelledCount}`);
  const tooltip = tooltipParts.join(' · ');

  const failedSuffix = hasFailed
    ? `<span class="subtask-progress-fail">· ${progress.failedCount}失败</span>`
    : '';
  const countLabel = progress.effectiveTotalCount > 0
    ? `${progress.completedCount}/${progress.effectiveTotalCount}`
    : `0/0`;

  if (variant === 'tree' || variant === 'row') {
    return `
      <span class="subtask-progress-inline" title="${esc(tooltip)}">
        <span class="subtask-progress-label">子单</span>
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${fillCls}" style="width:${pct}%;"></span>
        </span>
        <span class="subtask-progress-text ${isAllDone ? 'is-done' : ''}">${esc(countLabel)} (${pct}%)</span>
        ${failedSuffix}
      </span>
    `;
  }

  if (variant === 'detail') {
    const metaParts: string[] = [
      `已完成 <strong>${progress.completedCount}</strong> / 有效 <strong>${progress.effectiveTotalCount}</strong>`
    ];
    if (progress.activeCount > 0) metaParts.push(`进行中/待办 ${progress.activeCount}`);
    if (progress.failedCount > 0) metaParts.push(`<span class="subtask-progress-fail">需介入 ${progress.failedCount}</span>`);
    if (progress.cancelledCount > 0) metaParts.push(`已撤销 ${progress.cancelledCount}`);

    return `
      <div class="subtask-progress-box subtask-progress-detail" title="${esc(tooltip)}">
        <div class="subtask-progress-head">
          <span>${metaParts.join(' · ')}</span>
          <strong class="subtask-progress-pct ${isAllDone ? 'is-done' : ''}">${pct}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${fillCls}" style="width:${pct}%;"></div>
        </div>
      </div>
    `;
  }

  return `
    <div class="subtask-progress-box" title="${esc(tooltip)}">
      <div class="subtask-progress-head">
        <span>子单 ${esc(countLabel)} ${failedSuffix}</span>
        <strong class="subtask-progress-pct ${isAllDone ? 'is-done' : ''}">${pct}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${fillCls}" style="width:${pct}%;"></div>
      </div>
    </div>
  `;
}
