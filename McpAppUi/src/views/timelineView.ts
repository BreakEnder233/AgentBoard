import type { TagItem, TimelineReport } from '../types';
import { STAGE_COLORS, STATUS_LABELS, esc, formatDuration, formatShortTime, formatTime } from '../utils';

type SeriesKey = 'active' | 'test' | 'testQueued' | 'waiting' | 'merge' | 'planReady';
type ConcurrencyPoint = TimelineReport['concurrencySeries'][number];

interface SeriesConfig {
  key: SeriesKey;
  label: string;
  color: string;
  strokeWidth: number;
  dashArray?: string;
  fillArea?: string;
  swatchClass: string;
  pick: (point: ConcurrencyPoint) => number;
}

const SERIES_CONFIGS: readonly SeriesConfig[] = [
  {
    key: 'active',
    label: '活跃执行槽(规划/开发)',
    color: '#4f8cff',
    strokeWidth: 2.2,
    fillArea: 'rgba(79,140,255,0.16)',
    swatchClass: 'legend-swatch',
    pick: (p) => p.activeExecutionCount
  },
  {
    key: 'test',
    label: '测试并发槽',
    color: '#a855f7',
    strokeWidth: 2.2,
    fillArea: 'rgba(168,85,247,0.14)',
    swatchClass: 'legend-swatch',
    pick: (p) => p.activeTestCount ?? 0
  },
  {
    key: 'testQueued',
    label: '测试排队长度',
    color: '#ec4899',
    strokeWidth: 2,
    dashArray: '4 2.5',
    swatchClass: 'legend-swatch legend-swatch-dashed',
    pick: (p) => p.queuedTestCount ?? 0
  },
  {
    key: 'waiting',
    label: '协作等待',
    color: '#f97316',
    strokeWidth: 2,
    dashArray: '6 3',
    swatchClass: 'legend-swatch legend-swatch-dashed',
    pick: (p) => p.waitingCount
  },
  {
    key: 'merge',
    label: '合并队列',
    color: '#22d3ee',
    strokeWidth: 2,
    dashArray: '3 2.5',
    swatchClass: 'legend-swatch legend-swatch-dotted',
    pick: (p) => p.mergeQueuedCount
  },
  {
    key: 'planReady',
    label: '待批方案',
    color: '#f5b642',
    strokeWidth: 1.9,
    dashArray: '9 3 2 3',
    swatchClass: 'legend-swatch legend-swatch-dashed',
    pick: (p) => p.planReadyCount
  }
];

const hiddenSeries = new Set<SeriesKey>();
let activeChartResizeObserver: ResizeObserver | null = null;

export function renderTimelineView(
  container: HTMLElement,
  report: TimelineReport,
  tags: TagItem[],
  onSelectTask: (taskId: number) => void
): void {
  if (activeChartResizeObserver) {
    activeChartResizeObserver.disconnect();
    activeChartResizeObserver = null;
  }

  container.className = 'timeline-page';
  const tagById = new Map(tags.map(t => [t.id, t]));
  const startMs = new Date(report.windowStartUtc).getTime();
  const endMs = Math.max(startMs + 60_000, new Date(report.windowEndUtc).getTime());
  const spanMs = endMs - startMs;

  const kpiCards = [
    { label: '峰值活跃并发', value: `${report.peakActiveConcurrency} / ${report.maxConcurrency}`, accent: 'var(--accent)' },
    { label: '平均活跃并发', value: String(report.averageActiveConcurrency), accent: 'var(--ok)' },
    { label: '峰值测试并发', value: `${report.peakTestConcurrency ?? 0} / ${report.maxConcurrentTestRuns ?? 2}`, accent: '#a855f7' },
    { label: '平均测试并发', value: String(report.averageTestConcurrency ?? 0), accent: '#c084fc' },
    { label: '峰值测试排队', value: `${report.peakQueuedTestCount ?? 0} (均 ${report.averageQueuedTestCount ?? 0})`, accent: '#ec4899' },
    { label: '窗口内工单数', value: String(report.tasks.length), accent: 'var(--text)' },
    ...report.stageSummaries
      .filter(s => ['Queued', 'Planning', 'PlanReady', 'Running', 'Waiting', 'MergeQueued'].includes(s.status))
      .map(s => ({
        label: `${STATUS_LABELS[s.status] || s.status} 平均耗时`,
        value: `${formatDuration(s.averageSeconds)} (${s.spanCount}次)`,
        accent: STAGE_COLORS[s.status] || 'var(--text-muted)'
      }))
  ];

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

  const seriesLegendHtml = SERIES_CONFIGS.map(cfg => {
    const hiddenCls = hiddenSeries.has(cfg.key) ? 'is-hidden' : '';
    return `
      <button type="button" class="legend-item legend-toggle ${hiddenCls}" data-series-toggle="${cfg.key}" title="点击显示/隐藏该曲线">
        <i class="${cfg.swatchClass}" style="border-top-color:${cfg.color};"></i>
        <span>${esc(cfg.label)}</span>
      </button>
    `;
  }).join('');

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
          <span class="task-id">${formatShortTime(report.windowStartUtc)} ～ ${formatShortTime(report.windowEndUtc)} · 重叠数值自动分轨错位，点击图例可开关曲线</span>
        </div>
        <div class="legend-bar">
          ${seriesLegendHtml}
          <span class="legend-item"><i class="legend-dash"></i>并发上限(${report.maxConcurrency})</span>
        </div>
      </div>
      <div class="chart-wrap" id="concurrencyChartWrap"></div>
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

  const chartWrap = container.querySelector<HTMLElement>('#concurrencyChartWrap');
  const redrawChart = () => {
    if (!chartWrap) return;
    const measuredWidth = Math.floor(chartWrap.clientWidth || container.clientWidth - 52 || 920);
    const chartWidth = Math.max(460, measuredWidth);
    mountConcurrencyChart(chartWrap, report, startMs, endMs, chartWidth);
  };

  container.querySelectorAll<HTMLButtonElement>('[data-series-toggle]').forEach(btn => {
    btn.onclick = () => {
      const key = btn.dataset.seriesToggle as SeriesKey;
      if (hiddenSeries.has(key)) {
        hiddenSeries.delete(key);
        btn.classList.remove('is-hidden');
      } else {
        hiddenSeries.add(key);
        btn.classList.add('is-hidden');
      }
      redrawChart();
    };
  });

  redrawChart();

  if (chartWrap && typeof ResizeObserver !== 'undefined') {
    let lastRenderedWidth = Math.floor(chartWrap.clientWidth);
    activeChartResizeObserver = new ResizeObserver((entries) => {
      const nextWidth = Math.floor(entries[0]?.contentRect.width || 0);
      if (nextWidth > 0 && Math.abs(nextWidth - lastRenderedWidth) >= 8) {
        lastRenderedWidth = nextWidth;
        redrawChart();
      }
    });
    activeChartResizeObserver.observe(chartWrap);
  }

  container.querySelectorAll<HTMLElement>('.gantt-row').forEach(el => {
    el.onclick = () => onSelectTask(Number(el.dataset.taskId));
  });
}

function mountConcurrencyChart(
  chartWrap: HTMLElement,
  report: TimelineReport,
  startMs: number,
  endMs: number,
  width: number
): void {
  const height = 210;
  const padL = 40;
  const padR = 18;
  const padT = 16;
  const padB = 30;
  const plotW = Math.max(120, width - padL - padR);
  const plotH = height - padT - padB;
  const spanMs = Math.max(1, endMs - startMs);

  const series = report.concurrencySeries || [];
  const visibleConfigs = SERIES_CONFIGS.filter(cfg => !hiddenSeries.has(cfg.key));

  const maxSeriesVal = series.reduce(
    (m, p) => Math.max(
      m,
      p.activeExecutionCount,
      p.activeTestCount ?? 0,
      p.queuedTestCount ?? 0,
      p.waitingCount,
      p.mergeQueuedCount,
      p.planReadyCount
    ),
    0
  );
  const maxY = Math.max(report.maxConcurrency + 1, (report.maxConcurrentTestRuns ?? 0) + 1, maxSeriesVal + 1, 2);

  const xOfMs = (ms: number) => padL + ((ms - startMs) / spanMs) * plotW;
  const yOfVal = (v: number) => padT + plotH - (v / maxY) * plotH;

  // 单格像素高度决定重叠分轨间距，保证多条整数曲线重合时色带分明且不跨入相邻整数刻度。
  const pixelsPerUnit = plotH / maxY;
  const laneGap = Math.min(3.4, Math.max(2.0, pixelsPerUnit * 0.22));
  const minY = padT + 2;
  const maxBaselineY = padT + plotH - 1.5;

  const pointTimes = series.map(p => new Date(p.atUtc).getTime());

  // 为每个时间段上处于同一整数值的可见曲线分配独立微轨道 Y 坐标，避免完全重叠覆盖。
  const laneYBySeries = new Map<SeriesKey, number[]>();
  for (const cfg of visibleConfigs) {
    laneYBySeries.set(cfg.key, new Array<number>(series.length));
  }

  for (let i = 0; i < series.length; i++) {
    const point = series[i];
    const groupsByValue = new Map<number, SeriesConfig[]>();
    for (const cfg of visibleConfigs) {
      const val = cfg.pick(point);
      const list = groupsByValue.get(val) || [];
      list.push(cfg);
      groupsByValue.set(val, list);
    }

    for (const [val, group] of groupsByValue.entries()) {
      const baseY = yOfVal(val);
      const count = group.length;
      for (let idx = 0; idx < count; idx++) {
        let adjustedY = baseY;
        if (count > 1) {
          if (val === 0) {
            // y=0 底线上的多条曲线向上依次错开，避免掉出 X 轴底边。
            adjustedY = maxBaselineY - (count - 1 - idx) * laneGap;
          } else {
            const centeredIndex = idx - (count - 1) / 2;
            adjustedY = baseY + centeredIndex * laneGap;
          }
        } else if (val === 0) {
          adjustedY = maxBaselineY;
        }
        adjustedY = Math.max(minY, Math.min(maxBaselineY, adjustedY));
        laneYBySeries.get(group[idx].key)![i] = adjustedY;
      }
    }
  }

  const buildOffsetStepPath = (cfg: SeriesConfig): string => {
    if (series.length === 0) return '';
    const ys = laneYBySeries.get(cfg.key);
    if (!ys || ys.length === 0) return '';

    let d = `M ${xOfMs(pointTimes[0]).toFixed(1)} ${ys[0].toFixed(1)}`;
    for (let i = 1; i < series.length; i++) {
      const prevY = ys[i - 1].toFixed(1);
      const curX = xOfMs(pointTimes[i]).toFixed(1);
      const curY = ys[i].toFixed(1);
      d += ` L ${curX} ${prevY} L ${curX} ${curY}`;
    }
    return d;
  };

  const buildActiveAreaPath = (): string => {
    if (series.length === 0 || hiddenSeries.has('active')) return '';
    let d = `M ${xOfMs(pointTimes[0]).toFixed(1)} ${yOfVal(series[0].activeExecutionCount).toFixed(1)}`;
    for (let i = 1; i < series.length; i++) {
      const prevY = yOfVal(series[i - 1].activeExecutionCount).toFixed(1);
      const curX = xOfMs(pointTimes[i]).toFixed(1);
      const curY = yOfVal(series[i].activeExecutionCount).toFixed(1);
      d += ` L ${curX} ${prevY} L ${curX} ${curY}`;
    }
    const lastX = xOfMs(pointTimes[series.length - 1]).toFixed(1);
    const firstX = xOfMs(pointTimes[0]).toFixed(1);
    const baseY = (padT + plotH).toFixed(1);
    return `${d} L ${lastX} ${baseY} L ${firstX} ${baseY} Z`;
  };

  const yTicks: string[] = [];
  const stepY = maxY > 8 ? Math.ceil(maxY / 5) : 1;
  for (let v = 0; v <= maxY; v += stepY) {
    const y = yOfVal(v);
    yTicks.push(`
      <line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="rgba(148,163,184,0.14)" stroke-width="1" />
      <text x="${padL - 8}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" fill="#93a0b8" font-size="11">${v}</text>
    `);
  }

  const xTickCount = width >= 1400 ? 9 : width >= 960 ? 7 : width >= 620 ? 5 : 3;
  const xTicks: string[] = [];
  for (let idx = 0; idx < xTickCount; idx++) {
    const frac = xTickCount === 1 ? 0 : idx / (xTickCount - 1);
    const x = padL + frac * plotW;
    const anchor = idx === 0 ? 'start' : idx === xTickCount - 1 ? 'end' : 'middle';
    const label = formatShortTime(new Date(startMs + frac * spanMs).toISOString());
    xTicks.push(`
      <line x1="${x.toFixed(1)}" y1="${padT}" x2="${x.toFixed(1)}" y2="${(padT + plotH).toFixed(1)}" stroke="rgba(148,163,184,0.06)" stroke-width="1" />
      <text x="${x.toFixed(1)}" y="${height - 8}" text-anchor="${anchor}" fill="#93a0b8" font-size="11">${label}</text>
    `);
  }

  const maxLineY = yOfVal(report.maxConcurrency);
  const areaPath = buildActiveAreaPath();
  const seriesPathsHtml = visibleConfigs.map(cfg => {
    const d = buildOffsetStepPath(cfg);
    if (!d) return '';
    const dashAttr = cfg.dashArray ? ` stroke-dasharray="${cfg.dashArray}"` : '';
    return `<path d="${d}" fill="none" stroke="${cfg.color}" stroke-width="${cfg.strokeWidth}"${dashAttr} stroke-linejoin="round" stroke-linecap="round" />`;
  }).join('');

  const hoverDotsHtml = visibleConfigs
    .map(cfg => `<circle data-hover-dot="${cfg.key}" cx="0" cy="0" r="3.6" fill="${cfg.color}" stroke="#11151d" stroke-width="1.4" style="display:none;" />`)
    .join('');

  chartWrap.innerHTML = `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" class="concurrency-svg">
      ${yTicks.join('')}
      ${xTicks.join('')}
      <line x1="${padL}" y1="${maxLineY.toFixed(1)}" x2="${width - padR}" y2="${maxLineY.toFixed(1)}" stroke="#ff7b86" stroke-dasharray="5 4" stroke-width="1.3" />
      ${areaPath ? `<path d="${areaPath}" fill="rgba(79,140,255,0.16)" />` : ''}
      ${seriesPathsHtml}
      <line id="chartHoverLine" x1="0" y1="${padT}" x2="0" y2="${(padT + plotH).toFixed(1)}" stroke="rgba(232,237,247,0.42)" stroke-dasharray="3 3" stroke-width="1" style="display:none;" />
      ${hoverDotsHtml}
      <rect id="chartHoverOverlay" x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" fill="transparent" style="cursor:crosshair;" />
    </svg>
    <div id="chartTooltip" class="chart-tooltip hidden"></div>
  `;

  if (series.length === 0) {
    return;
  }

  const overlay = chartWrap.querySelector<SVGRectElement>('#chartHoverOverlay');
  const hoverLine = chartWrap.querySelector<SVGLineElement>('#chartHoverLine');
  const tooltip = chartWrap.querySelector<HTMLDivElement>('#chartTooltip');
  if (!overlay || !hoverLine || !tooltip) {
    return;
  }

  const hideHover = () => {
    hoverLine.style.display = 'none';
    tooltip.classList.add('hidden');
    chartWrap.querySelectorAll<SVGCircleElement>('[data-hover-dot]').forEach(dot => {
      dot.style.display = 'none';
    });
  };

  overlay.onmouseleave = hideHover;
  overlay.onmousemove = (ev: MouseEvent) => {
    const rect = overlay.getBoundingClientRect();
    const relX = Math.max(0, Math.min(plotW, ev.clientX - rect.left));
    const cursorMs = startMs + (relX / plotW) * spanMs;

    // 阶梯图取不晚于 cursorMs 的最后一个采样点。
    let pointIdx = 0;
    for (let i = 0; i < pointTimes.length; i++) {
      if (pointTimes[i] <= cursorMs) {
        pointIdx = i;
      } else {
        break;
      }
    }

    const point = series[pointIdx];
    const lineX = padL + relX;
    hoverLine.setAttribute('x1', lineX.toFixed(1));
    hoverLine.setAttribute('x2', lineX.toFixed(1));
    hoverLine.style.display = '';

    for (const cfg of visibleConfigs) {
      const dot = chartWrap.querySelector<SVGCircleElement>(`[data-hover-dot="${cfg.key}"]`);
      const ys = laneYBySeries.get(cfg.key);
      if (dot && ys) {
        dot.setAttribute('cx', lineX.toFixed(1));
        dot.setAttribute('cy', ys[pointIdx].toFixed(1));
        dot.style.display = '';
      }
    }

    const rows = SERIES_CONFIGS.map(cfg => {
      const val = cfg.pick(point);
      const dimmed = hiddenSeries.has(cfg.key) ? 'style="opacity:0.45;"' : '';
      return `
        <div class="chart-tooltip-row" ${dimmed}>
          <span class="chart-tooltip-name">
            <i class="legend-dot" style="background:${cfg.color};"></i>
            ${esc(cfg.label)}
          </span>
          <span class="chart-tooltip-val">${val}</span>
        </div>
      `;
    }).join('');

    tooltip.innerHTML = `
      <div class="chart-tooltip-time">${esc(formatTime(new Date(cursorMs).toISOString()))}</div>
      ${rows}
      <div class="chart-tooltip-row" style="margin-top:3px;color:var(--text-muted);">
        <span>并发上限</span>
        <span class="chart-tooltip-val">${report.maxConcurrency}</span>
      </div>
    `;
    tooltip.classList.remove('hidden');

    const tipWidth = tooltip.offsetWidth || 190;
    const preferredLeft = lineX + 12;
    const finalLeft = preferredLeft + tipWidth > width - 6
      ? Math.max(padL + 4, lineX - tipWidth - 12)
      : preferredLeft;
    tooltip.style.left = `${finalLeft.toFixed(0)}px`;
  };
}
