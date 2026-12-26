import type {
  ScheduledTaskItem,
  SessionActivityStatus,
  TaskCommitInspection,
  TaskDetailPayload,
  TaskItem
} from '../../types';
import {
  STAGE_COLORS,
  STATUS_LABELS,
  describePrecheckOutcome,
  esc,
  formatDuration,
  formatTime
} from '../../utils';

export function formatModelSourceTag(modelSource?: string | null): string {
  if (!modelSource) return '';
  if (modelSource === 'default') {
    return ' <span class="tag" title="跟随当前仓库/用户默认模型配置，默认项修改时未开始工单会自动同步">跟随默认</span>';
  }
  if (modelSource.startsWith('tier:')) {
    const tier = modelSource.slice('tier:'.length).toUpperCase();
    return ` <span class="tag tag-plan" title="跟随用户 ${esc(tier)} 模型档位配置，档位修改时未开始工单会自动同步">${esc(tier)} 档位</span>`;
  }
  return '';
}

export function renderDepBadge(depId: number, map: Map<number, TaskItem>, isExternal: boolean): string {
  const dep = map.get(depId);
  if (!dep) {
    return `<span class="dep-pill ${isExternal ? 'dep-pill-ext' : ''}" data-dep-jump="${depId}">${isExternal ? '↗ ' : '← '}#${depId}</span>`;
  }
  const done = dep.status === 'Done';
  const cls = done ? 'dep-pill-done' : isExternal ? 'dep-pill-ext' : 'dep-pill-wait';
  const icon = done ? '✓' : isExternal ? '↗' : '⏳';
  return `<span class="dep-pill ${cls}" data-dep-jump="${dep.id}" title="${esc(`#${dep.id} [${STATUS_LABELS[dep.status] || dep.status}] ${dep.title}`)}">${icon} #${dep.id}</span>`;
}

export function renderStageSpansSection(spans: TaskDetailPayload['detail']['stageSpans']): string {
  if (!spans || spans.length === 0) return '';
  const nowMs = Date.now();
  const durations = spans.map(s => {
    const start = new Date(s.startedAtUtc).getTime();
    const end = s.endedAtUtc ? new Date(s.endedAtUtc).getTime() : nowMs;
    return { span: s, sec: Math.max(0.5, (end - start) / 1000) };
  });
  const totalSec = durations.reduce((sum, item) => sum + item.sec, 0) || 1;
  const barHtml = durations.map(({ span, sec }) => {
    const pct = (sec / totalSec) * 100;
    const color = STAGE_COLORS[span.status] || '#64748b';
    const tip = `${STATUS_LABELS[span.status] || span.status}（第${span.attempt}次）：${formatDuration(sec)}`;
    return `<div style="width:${pct.toFixed(2)}%;background:${color};height:100%;" title="${esc(tip)}"></div>`;
  }).join('');

  const listHtml = durations.map(({ span, sec }) => `
    <div class="span-row">
      <span><i class="legend-dot" style="background:${STAGE_COLORS[span.status] || '#64748b'};margin-right:5px;"></i>${esc(STATUS_LABELS[span.status] || span.status)} #${span.attempt}</span>
      <span class="text-muted">${formatTime(span.startedAtUtc)} → ${span.endedAtUtc ? formatTime(span.endedAtUtc) : '进行中'}</span>
      <strong class="mono">${formatDuration(sec)}</strong>
    </div>
  `).join('');

  return `
    <div class="section">
      <div class="section-head">
        <h3>阶段耗时分布（总计 ${formatDuration(totalSec)}）</h3>
      </div>
      <div class="mini-stage-bar">${barHtml}</div>
      <div class="span-list">${listHtml}</div>
    </div>
  `;
}

export function renderCommitInspection(info: TaskCommitInspection): string {
  const dirtyFiles = Array.isArray(info?.dirtyFiles) ? info.dirtyFiles : [];
  const commits = Array.isArray(info?.commits) ? info.commits : [];

  const dirtyHtml = dirtyFiles.length > 0
    ? `<div style="color:var(--warn);margin-top:6px;">未提交改动（${dirtyFiles.length}）：<pre class="event-detail">${esc(dirtyFiles.join('\n'))}</pre></div>`
    : '<div style="color:var(--ok);margin-top:4px;">工作区干净（无未提交文件）</div>';

  const commitsHtml = commits.length > 0
    ? commits.map(c => `
        <div class="commit-row">
          <span class="tag tag-hash">${esc(c.shortHash)}</span>
          <span>${esc(c.subject)}</span>
          <span class="text-muted">${esc(c.author)} · ${formatTime(c.committedAtUtc)}</span>
        </div>
      `).join('')
    : '<div class="text-muted">暂无相对主分支的新提交</div>';

  return `
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">分支 / 基线</div><div class="mono">${esc(info.branchName || '-')} vs ${esc(info.baseRef || '-')}（领先 ${info.aheadCount} / 落后 ${info.behindCount}）</div>
      <div class="kv-k">目录存在</div><div>${info.worktreeExists ? '是' : '否'} ${info.note ? `· ${esc(info.note)}` : ''}</div>
    </div>
    ${dirtyHtml}
    <div style="margin-top:6px;">${commitsHtml}</div>
    ${info.diffStat ? `<pre class="event-detail" style="margin-top:6px;">${esc(info.diffStat)}</pre>` : ''}
  `;
}

export function renderDetailActivityTag(activity: SessionActivityStatus | null | undefined): string {
  if (!activity || activity.kind === 'None') {
    return '';
  }

  const titleAttr = activity.detail ? ` title="${esc(activity.detail)}"` : '';
  switch (activity.kind) {
    case 'WaitingTest':
      return ` <span class="tag tag-wait"${titleAttr}>⏳ 等待测试</span>`;
    case 'WaitingMerge':
      return ` <span class="tag tag-wait"${titleAttr}>⏳ 等待合入</span>`;
    case 'WaitingCollab':
      return ` <span class="tag tag-wait"${titleAttr}>⏳ 等待协作</span>`;
    case 'WaitingDispatch':
      return ` <span class="tag tag-wait"${titleAttr}>⏳ 等待派发</span>`;
    case 'SubagentActive':
      return ` <span class="tag tag-branch"${titleAttr}>🤖 子代理活跃${activity.runningSubagentCount > 0 ? `(${activity.runningSubagentCount})` : ''}</span>`;
    case 'SuspectedStale':
      return ` <span class="tag tag-err"${titleAttr}>⚠ 会话疑卡住</span>`;
    case 'SessionNotFound':
      return ` <span class="tag tag-err"${titleAttr}>⚠ 会话已失联</span>`;
    case 'Active':
      return ` <span class="tag tag-hash"${titleAttr}>● 活跃</span>`;
    default:
      return '';
  }
}

export function renderSourceSchedulePrecheckHtml(schedule: ScheduledTaskItem | null | undefined): string {
  if (!schedule) {
    return '';
  }

  const hasPrecheckConfig = Boolean(schedule.precheckCommand && schedule.precheckCommand.trim());
  const hasPrecheckState = schedule.lastPrecheckOutcome && schedule.lastPrecheckOutcome !== 'None';
  if (!hasPrecheckConfig && !hasPrecheckState && (schedule.healthySkipCount || 0) <= 0) {
    return '';
  }

  const meta = describePrecheckOutcome(schedule.lastPrecheckOutcome);
  const checkedAtText = schedule.lastPrecheckAtUtc ? ` · ${formatTime(schedule.lastPrecheckAtUtc)}` : '';
  const summaryText = schedule.lastPrecheckSummary
    ? `<div class="schedule-precheck-summary" style="margin-top:3px;">${esc(schedule.lastPrecheckSummary)}</div>`
    : '';

  return `
    <div class="schedule-precheck-box ${meta.boxClass}" style="margin-top:5px;">
      <div class="schedule-precheck-head">
        <span>
          <span class="tag ${meta.tagClass}">${esc(meta.label)}</span>
          <span class="tag">健康跳过 ${schedule.healthySkipCount || 0} 次</span>
        </span>
        <span class="text-muted">最近检查${esc(checkedAtText || '：-')}</span>
      </div>
      ${summaryText}
    </div>
  `;
}
