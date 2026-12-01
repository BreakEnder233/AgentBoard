import type { TagItem, TimelineReport } from '../types';
import { STAGE_COLORS, STATUS_LABELS, esc, formatDuration, formatShortTime, formatTime } from '../utils';

export function renderTimelineView(
  container: HTMLElement,
  report: TimelineReport,
  tags: TagItem[],
  onSelectTask: (taskId: number) => void
): void {
  container.className = 'timeline-page';
  const tagById = new Map(tags.map(t => [t.id, t]));
  const startMs = new Date(report.windowStartUtc).getTime();
  const endMs = Math.max(startMs + 60_000, new Date(report.windowEndUtc).getTime());
  const spanMs = endMs - startMs;

  const kpiCards = [
    { label: '峰值活跃并发', value: `${report.peakActiveConcurrency} / ${report.maxConcurrency}`, accent: 'var(--accent)' },
    { label: '平均活跃并发', value: String(report.averageActiveConcurrency), accent: 'var(--ok)' },
    { label: '窗口内工单数', value: String(report.tasks.length), accent: 'var(--text)' },
    ...report.stageSummaries
      .filter(s => ['Queued', 'Planning', 'PlanReady', 'Running', 'Waiting', 'MergeQueued'].includes(s.status))
      .map(s => ({
        label: `${STATUS_LABELS[s.status] || s.status} 平均耗时`,
        value: `${formatDuration(s.averageSeconds)} (${s.spanCount}次)`,
        accent: STAGE_COLORS[s.status] || 'var(--text-muted)'
      }))
  ];

  const chartSvg = buildConcurrencySvg(report, startMs, endMs);

  const nowMs = Date.now();
  const rowsHtml = report.tasks.length === 0
    ? '<div class="empty-col" style="padding:24px;text-align:center;">当前筛选时间窗口内暂无工单阶段耗时记录。</div>'
    : report.tasks.map(row => {
        const tagPills = row.tagIds.map(id => {
          const tg = tagById.get(id);
          return tg ? `<span class="tag tag-custom" style="border-color:${esc(tg.color)};color:${esc(tg.color)};">${esc(tg.name)}</span>` : '';
        }).join('');

        const bars = row.spans.map(sp => {
          const sMs = Math.max(startMs, new Date(sp.startedAtUtc).getTime());
          const eMs = Math.min(endMs, sp.endedAtUtc ? new Date(sp.endedAtUtc).getTime() : nowMs);
          if (eMs <= sMs) return '';
          const leftPct = ((sMs - startMs) / spanMs) * 100;
          const widthPct = Math.max(0.5, ((eMs - sMs) / spanMs) * 100);
          const color = STAGE_COLORS[sp.status] || '#64748b';
          const durSec = Math.max(0, (eMs - sMs) / 1000);
          const tooltip = `${STATUS_LABELS[sp.status] || sp.status}（第 ${sp.attempt} 次）\n${formatTime(sp.startedAtUtc)} ~ ${sp.endedAtUtc ? formatTime(sp.endedAtUtc) : '进行中'}\n耗时：${formatDuration(durSec)}${sp.note ? `\n说明：${sp.note}` : ''}`;
          return `<div class="gantt-seg" style="left:${leftPct.toFixed(3)}%;width:${widthPct.toFixed(3)}%;background:${color};" title="${esc(tooltip)}"></div>`;
        }).join('');

        return `
          <div class="gantt-row" data-task-id="${row.taskId}">
            <div class="gantt-label">
              <div class="gantt-title">
                <span class="task-id">#${row.taskId}</span>
                <span>${esc(row.title)}</span>
              </div>
              <div class="gantt-sub">
                <span class="status-badge st-${esc(row.currentStatus)}">${esc(STATUS_LABELS[row.currentStatus] || row.currentStatus)}</span>
                <span class="task-id">${esc(row.model)}</span>
                ${tagPills}
              </div>
            </div>
            <div class="gantt-track">${bars}</div>
          </div>
        `;
      }).join('');

  const legendItems = ['Queued', 'Planning', 'PlanReady', 'Running', 'Waiting', 'MergeQueued', 'Failed'].map(st => `
    <span class="legend-item">
      <i class="legend-dot" style="background:${STAGE_COLORS[st]};"></i>
      ${esc(STATUS_LABELS[st])}
    </span>
  `).join('');

  container.innerHTML = `
    <section class="kpi-grid">
      ${kpiCards.map(c => `
        <div class="kpi-card">
          <div class="kpi-label">${esc(c.label)}</div>
          <div class="kpi-value" style="color:${c.accent};">${esc(c.value)}</div>
        </div>
      `).join('')}
    </section>

    <section class="timeline-card">
      <div class="timeline-card-header">
        <div>
          <h3>时间 - 并行度趋势</h3>
          <span class="task-id">${formatShortTime(report.windowStartUtc)} ～ ${formatShortTime(report.windowEndUtc)}</span>
        </div>
        <div class="legend-bar">
          <span class="legend-item"><i class="legend-dot" style="background:#4f8cff;"></i>活跃执行槽(规划/开发)</span>
          <span class="legend-item"><i class="legend-dot" style="background:#f97316;"></i>协作等待</span>
          <span class="legend-item"><i class="legend-dot" style="background:#22d3ee;"></i>合并队列</span>
          <span class="legend-item"><i class="legend-dot" style="background:#f5b642;"></i>待批方案</span>
          <span class="legend-item"><i class="legend-dash"></i>并发上限(${report.maxConcurrency})</span>
        </div>
      </div>
      <div class="chart-wrap">${chartSvg}</div>
    </section>

    <section class="timeline-card">
      <div class="timeline-card-header">
        <h3>工单阶段耗时甘特条（点击工单查看详情）</h3>
        <div class="legend-bar">${legendItems}</div>
      </div>
      <div class="gantt-axis">
        <div class="gantt-axis-spacer"></div>
        <div class="gantt-axis-ticks">
          <span>${formatShortTime(report.windowStartUtc)}</span>
          <span>${formatShortTime(new Date(startMs + spanMs * 0.25).toISOString())}</span>
          <span>${formatShortTime(new Date(startMs + spanMs * 0.5).toISOString())}</span>
          <span>${formatShortTime(new Date(startMs + spanMs * 0.75).toISOString())}</span>
          <span>${formatShortTime(report.windowEndUtc)}</span>
        </div>
      </div>
      <div class="gantt-list">${rowsHtml}</div>
    </section>
  `;

  container.querySelectorAll<HTMLElement>('.gantt-row').forEach(el => {
    el.onclick = () => onSelectTask(Number(el.dataset.taskId));
  });
}

function buildConcurrencySvg(report: TimelineReport, startMs: number, endMs: number): string {
  const width = 920;
  const height = 180;
  const padL = 36;
  const padR = 14;
  const padT = 14;
  const padB = 26;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const spanMs = Math.max(1, endMs - startMs);

  const series = report.concurrencySeries || [];
  const maxSeriesVal = series.reduce((m, p) => Math.max(m, p.activeExecutionCount, p.waitingCount, p.mergeQueuedCount, p.planReadyCount), 0);
  const maxY = Math.max(report.maxConcurrency + 1, maxSeriesVal + 1, 2);

  const xOf = (iso: string) => padL + ((new Date(iso).getTime() - startMs) / spanMs) * plotW;
  const yOf = (v: number) => padT + plotH - (v / maxY) * plotH;

  const buildStepPath = (pick: (p: TimelineReport['concurrencySeries'][number]) => number, fillArea: boolean): string => {
    if (series.length === 0) return '';
    let d = `M ${xOf(series[0].atUtc).toFixed(1)} ${yOf(pick(series[0])).toFixed(1)}`;
    for (let i = 1; i < series.length; i++) {
      const prevY = yOf(pick(series[i - 1])).toFixed(1);
      const curX = xOf(series[i].atUtc).toFixed(1);
      const curY = yOf(pick(series[i])).toFixed(1);
      d += ` L ${curX} ${prevY} L ${curX} ${curY}`;
    }
    if (fillArea) {
      const lastX = xOf(series[series.length - 1].atUtc).toFixed(1);
      const firstX = xOf(series[0].atUtc).toFixed(1);
      const baseY = (padT + plotH).toFixed(1);
      d += ` L ${lastX} ${baseY} L ${firstX} ${baseY} Z`;
    }
    return d;
  };

  const yTicks: string[] = [];
  const stepY = maxY > 6 ? Math.ceil(maxY / 4) : 1;
  for (let v = 0; v <= maxY; v += stepY) {
    const y = yOf(v);
    yTicks.push(`
      <line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="rgba(148,163,184,0.14)" stroke-width="1" />
      <text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#93a0b8" font-size="10">${v}</text>
    `);
  }

  const maxLineY = yOf(report.maxConcurrency);
  const xTickFractions = [0, 0.25, 0.5, 0.75, 1];
  const xTicks = xTickFractions.map(f => {
    const x = padL + f * plotW;
    const label = formatShortTime(new Date(startMs + f * spanMs).toISOString());
    return `<text x="${x.toFixed(1)}" y="${height - 6}" text-anchor="middle" fill="#93a0b8" font-size="10">${label}</text>`;
  }).join('');

  return `
    <svg viewBox="0 0 ${width} ${height}" class="concurrency-svg" preserveAspectRatio="none">
      ${yTicks.join('')}
      <line x1="${padL}" y1="${maxLineY.toFixed(1)}" x2="${width - padR}" y2="${maxLineY.toFixed(1)}" stroke="#ff7b86" stroke-dasharray="5 4" stroke-width="1.3" />
      <path d="${buildStepPath(p => p.activeExecutionCount, true)}" fill="rgba(79,140,255,0.22)" />
      <path d="${buildStepPath(p => p.activeExecutionCount, false)}" fill="none" stroke="#4f8cff" stroke-width="2" />
      <path d="${buildStepPath(p => p.waitingCount, false)}" fill="none" stroke="#f97316" stroke-width="1.6" />
      <path d="${buildStepPath(p => p.mergeQueuedCount, false)}" fill="none" stroke="#22d3ee" stroke-width="1.6" />
      <path d="${buildStepPath(p => p.planReadyCount, false)}" fill="none" stroke="#f5b642" stroke-width="1.5" />
      ${xTicks}
    </svg>
  `;
}
