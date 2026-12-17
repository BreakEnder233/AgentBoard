import type { TagItem, TaskLedgerSummaryReport, TimelineRangePreset, TimelineReport } from '../types';
import {
  STAGE_COLORS,
  STATUS_LABELS,
  esc,
  formatClockTime,
  formatClockTimeWithSeconds,
  formatDuration,
  formatTime
} from '../utils';

type SeriesKey = 'active' | 'test' | 'testQueued' | 'waiting' | 'merge' | 'planReady';
type ChartMode = 'full' | 'mini' | 'collapsed';
type ConcurrencyPoint = TimelineReport['concurrencySeries'][number];

interface SeriesConfig {
  key: SeriesKey;
  label: string;
  color: string;
  strokeWidth: number;
  dashArray?: string;
  swatchClass: string;
  pick: (point: ConcurrencyPoint) => number;
}

const SERIES_CONFIGS: readonly SeriesConfig[] = [
  {
    key: 'active',
    label: '活跃执行槽',
    color: 'var(--info)',
    strokeWidth: 2.1,
    swatchClass: 'legend-swatch',
    pick: (p) => p.activeExecutionCount
  },
  {
    key: 'test',
    label: '测试并发槽',
    color: 'var(--purple)',
    strokeWidth: 2.1,
    swatchClass: 'legend-swatch',
    pick: (p) => p.activeTestCount ?? 0
  },
  {
    key: 'testQueued',
    label: '测试排队长度',
    color: 'var(--accent)',
    strokeWidth: 2,
    dashArray: '4 3',
    swatchClass: 'legend-swatch legend-swatch-dashed',
    pick: (p) => p.queuedTestCount ?? 0
  },
  {
    key: 'waiting',
    label: '协作等待',
    color: 'var(--orange)',
    strokeWidth: 1.9,
    dashArray: '6 3',
    swatchClass: 'legend-swatch legend-swatch-dashed',
    pick: (p) => p.waitingCount
  },
  {
    key: 'merge',
    label: '合并队列',
    color: 'var(--cyan)',
    strokeWidth: 1.9,
    dashArray: '3 2.5',
    swatchClass: 'legend-swatch legend-swatch-dotted',
    pick: (p) => p.mergeQueuedCount
  },
  {
    key: 'planReady',
    label: '待审核',
    color: 'var(--warn)',
    strokeWidth: 1.8,
    dashArray: '9 3 2 3',
    swatchClass: 'legend-swatch legend-swatch-dashed',
    pick: (p) => p.planReadyCount
  }
];

const NICE_STEP_MS = [
  60_000,
  2 * 60_000,
  5 * 60_000,
  10 * 60_000,
  15 * 60_000,
  30 * 60_000,
  60 * 60_000,
  2 * 3600_000,
  6 * 3600_000,
  12 * 3600_000,
  24 * 3600_000
];

const VIRTUAL_SCROLL_THRESHOLD = 80;

const hiddenSeries = new Set<SeriesKey>();
let chartMode: ChartMode = 'full';
let savedWindowKey = '';
let lastFullStartMs = 0;
let lastFullEndMs = 0;
let viewStartMs = 0;
let viewEndMs = 0;
let savedScrollTop = 0;
let activeResizeObserver: ResizeObserver | null = null;

export interface TimelineViewCallbacks {
  onSelectTask: (taskId: number) => void;
  includeArchived: boolean;
  onToggleIncludeArchived: () => void;
  rangePreset: TimelineRangePreset | 'custom';
  onChangeRangePreset: (preset: TimelineRangePreset) => void;
  ledgerReport?: TaskLedgerSummaryReport | null;
}

function formatTokenCompact(tokens: number): string {
  if (tokens >= 1_000_000) return `${(tokens / 1_000_000).toFixed(2)}M`;
  if (tokens >= 1_000) return `${(tokens / 1_000).toFixed(1)}k`;
  return String(tokens);
}

function renderLedgerSummaryStrip(ledgerReport: TaskLedgerSummaryReport | null | undefined): string {
  if (!ledgerReport || ledgerReport.totalEntries <= 0) {
    return '';
  }

  const topModels = (ledgerReport.byModel || []).slice(0, 3).map(b =>
    `<span class="badge badge-muted" title="输入 ${(b.inputTokens ?? 0).toLocaleString()} / 输出 ${(b.outputTokens ?? 0).toLocaleString()} / 缓存 ${(b.cachedTokens ?? 0).toLocaleString()}">${esc(b.key)}: ${formatTokenCompact(b.totalTokens ?? 0)}</span>`
  ).join(' ');
  const topPhases = (ledgerReport.byPhase || []).slice(0, 3).map(b =>
    `<span class="badge badge-info">${esc(b.key)} (${b.entryCount})</span>`
  ).join(' ');
  const costHtml = ledgerReport.totalEstimatedCostUsd > 0
    ? `<span class="tl-kpi-item">估算费用 <strong style="color:var(--ok);">$${ledgerReport.totalEstimatedCostUsd.toFixed(4)}</strong></span>`
    : '';

  return `
    <section class="tl-kpi-strip" id="tlLedgerStrip" aria-label="Token 与费用台账">
      <div class="tl-kpi-items" style="flex-wrap:wrap;">
        <span class="tl-kpi-item">台账记录 <strong>${ledgerReport.totalEntries}</strong> <span class="text-faint">(${ledgerReport.distinctTaskCount} 单)</span></span>
        <span class="tl-kpi-item">累计 Token <strong style="color:var(--accent);">${formatTokenCompact(ledgerReport.totalTokens)}</strong> <span class="text-faint">(入 ${formatTokenCompact(ledgerReport.totalInputTokens)} / 出 ${formatTokenCompact(ledgerReport.totalOutputTokens)}${ledgerReport.totalCachedTokens > 0 ? ` / 缓存 ${formatTokenCompact(ledgerReport.totalCachedTokens)}` : ''})</span></span>
        ${costHtml}
        ${topModels ? `<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">模型:</span> ${topModels}</span>` : ''}
        ${topPhases ? `<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">阶段:</span> ${topPhases}</span>` : ''}
      </div>
    </section>
  `;
}

const TIMELINE_RANGE_OPTIONS: Array<{ key: TimelineRangePreset; label: string }> = [
  { key: '24h', label: '24小时' },
  { key: 'today', label: '今天' },
  { key: '7d', label: '7天' },
  { key: '30d', label: '30天' },
  { key: 'all', label: '全部' }
];

interface AxisTick {
  ms: number;
  pct: number;
  label: string;
}

function computeNiceTicks(startMs: number, endMs: number, trackWidthPx: number): AxisTick[] {
  const spanMs = Math.max(60_000, endMs - startMs);
  const targetCount = Math.max(3, Math.min(10, Math.floor(trackWidthPx / 108)));
  const rawStep = spanMs / targetCount;

  let stepMs = NICE_STEP_MS[NICE_STEP_MS.length - 1];
  for (const candidate of NICE_STEP_MS) {
    if (candidate >= rawStep) {
      stepMs = candidate;
      break;
    }
  }

  const includeDate = spanMs >= 16 * 3600_000 || new Date(startMs).getDate() !== new Date(endMs).getDate();
  const firstTick = Math.ceil(startMs / stepMs) * stepMs;
  const ticks: AxisTick[] = [];

  for (let ms = firstTick; ms <= endMs; ms += stepMs) {
    const pct = ((ms - startMs) / spanMs) * 100;
    if (pct >= 0 && pct <= 100) {
      ticks.push({ ms, pct, label: formatClockTime(ms, includeDate) });
    }
  }

  if (ticks.length === 0 || ticks[0].pct > 14) {
    ticks.unshift({ ms: startMs, pct: 0, label: formatClockTime(startMs, includeDate) });
  }
  if (ticks[ticks.length - 1].pct < 86) {
    ticks.push({ ms: endMs, pct: 100, label: formatClockTime(endMs, includeDate) });
  }

  return ticks;
}

export function renderTimelineView(
  container: HTMLElement,
  report: TimelineReport,
  tags: TagItem[],
  callbacks: TimelineViewCallbacks
): void {
  if (activeResizeObserver) {
    activeResizeObserver.disconnect();
    activeResizeObserver = null;
  }

  container.className = 'timeline-page';
  const safeTags = Array.isArray(tags) ? tags : [];
  const reportTasks = Array.isArray(report?.tasks) ? report.tasks : [];
  const tagById = new Map(safeTags.map(t => [t.id, t]));
  const fullStartMs = new Date(report.windowStartUtc).getTime();
  const fullEndMs = Math.max(fullStartMs + 60_000, new Date(report.windowEndUtc).getTime());
  const windowKey = `${callbacks.rangePreset}|${callbacks.includeArchived}`;

  if (savedWindowKey !== windowKey || viewEndMs <= viewStartMs || viewStartMs < fullStartMs - 120_000 || viewEndMs > fullEndMs + 300_000) {
    savedWindowKey = windowKey;
    viewStartMs = fullStartMs;
    viewEndMs = fullEndMs;
  } else if (Math.abs(viewEndMs - lastFullEndMs) < 90_000 && Math.abs(viewStartMs - lastFullStartMs) < 90_000) {
    viewStartMs = fullStartMs;
    viewEndMs = fullEndMs;
  } else {
    viewStartMs = Math.max(fullStartMs, Math.min(viewStartMs, fullEndMs - 60_000));
    viewEndMs = Math.min(fullEndMs, Math.max(viewStartMs + 60_000, viewEndMs));
  }
  lastFullStartMs = fullStartMs;
  lastFullEndMs = fullEndMs;

  const excludedCount = report.excludedArchivedTaskCount ?? 0;
  const rangeButtonsHtml = TIMELINE_RANGE_OPTIONS.map(opt => `
    <button type="button" class="view-btn ${callbacks.rangePreset === opt.key ? 'active' : ''}" data-tl-range="${opt.key}">${opt.label}</button>
  `).join('');
  const archivedBtnHtml = callbacks.includeArchived
    ? `<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="当前已纳入已归档工单，点击排除">含已归档</button>`
    : `<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="点击将历史已归档工单纳入统计">不含归档${excludedCount > 0 ? ` (${excludedCount})` : ''}</button>`;

  const seriesLegendHtml = SERIES_CONFIGS.map(cfg => {
    const hiddenCls = hiddenSeries.has(cfg.key) ? 'is-hidden' : '';
    return `
      <button type="button" class="legend-item legend-toggle ${hiddenCls}" data-series-toggle="${cfg.key}" title="点击开关该曲线">
        <i class="${cfg.swatchClass}" style="border-top-color:${cfg.color};"></i>
        <span>${esc(cfg.label)}</span>
      </button>
    `;
  }).join('');

  const stageLegendHtml = ['Queued', 'Planning', 'PlanReady', 'Running', 'Waiting', 'MergeQueued', 'Failed'].map(st => `
    <span class="legend-item">
      <i class="legend-dot" style="background:${STAGE_COLORS[st]};"></i>
      ${esc(STATUS_LABELS[st])}
    </span>
  `).join('');

  container.innerHTML = `
    <section class="tl-kpi-strip">
      <div class="tl-kpi-items">
        <span class="tl-kpi-item">峰值活跃 <strong style="color:var(--accent);">${report.peakActiveConcurrency} / ${report.maxConcurrency}</strong></span>
        <span class="tl-kpi-item">均值活跃 <strong style="color:var(--ok);">${report.averageActiveConcurrency}</strong></span>
        <span class="tl-kpi-item">峰值测试 <strong style="color:var(--purple);">${report.peakTestConcurrency ?? 0} / ${report.maxConcurrentTestRuns ?? 1}</strong></span>
        <span class="tl-kpi-item">峰值测试排队 <strong style="color:var(--accent);">${report.peakQueuedTestCount ?? 0}</strong> <span class="text-faint">(均 ${report.averageQueuedTestCount ?? 0})</span></span>
        <span class="tl-kpi-item">工单数 <strong>${reportTasks.length}</strong></span>
      </div>
      <div class="tl-kpi-controls">
        <div class="view-switch tl-range-switch" role="group" aria-label="时间线范围">
          ${rangeButtonsHtml}
        </div>
        ${archivedBtnHtml}
      </div>
    </section>

    ${renderLedgerSummaryStrip(callbacks.ledgerReport)}

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${seriesLegendHtml}
          <span class="legend-item"><i class="legend-dash"></i>上限(${report.maxConcurrency})</span>
        </div>
        <div class="action-bar" style="gap:5px;">
          <div class="view-switch">
            <button type="button" class="view-btn ${chartMode === 'full' ? 'active' : ''}" data-chart-mode="full">曲线展开</button>
            <button type="button" class="view-btn ${chartMode === 'mini' ? 'active' : ''}" data-chart-mode="mini">迷你</button>
            <button type="button" class="view-btn ${chartMode === 'collapsed' ? 'active' : ''}" data-chart-mode="collapsed">收起</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${chartMode === 'mini' ? 'is-mini' : chartMode === 'collapsed' ? 'is-collapsed' : ''}" id="tlChartBand">
        <div class="tl-left-col tl-yaxis-col" id="tlYAxisCol"></div>
        <div class="tl-right-col">
          <div class="tl-chart-wrap" id="tlChartWrap"></div>
        </div>
      </div>

      <div class="tl-split-row tl-axis-band">
        <div class="tl-left-col">
          <div class="tl-zoom-controls">
            <span class="text-faint">时间轴</span>
            <div class="action-bar" style="gap:3px;">
              <button type="button" class="btn btn-xs" id="tlZoomOutBtn" title="缩小时间窗口">−</button>
              <button type="button" class="btn btn-xs" id="tlZoomInBtn" title="放大时间窗口">+</button>
              <button type="button" class="btn btn-xs" id="tlZoomResetBtn" title="重置为完整窗口（也可双击刻度尺）">全部</button>
            </div>
          </div>
        </div>
        <div class="tl-right-col tl-axis-track" id="tlTopAxisTrack" title="拖拽平移时间轴，Ctrl+滚轮缩放，双击重置">
          <div id="tlTopTicks"></div>
          <div id="tlCrosshairPill" class="tl-crosshair-pill hidden"></div>
        </div>
      </div>

      <div class="tl-body-wrap" id="tlBodyWrap">
        <div class="tl-scroll" id="tlScroll">
          <div id="tlRowsHost"></div>
        </div>
      </div>

      <div class="tl-split-row tl-axis-band tl-axis-band-bottom">
        <div class="tl-left-col" style="justify-content:space-between;">
          <span class="text-faint">共 ${reportTasks.length} 条工单</span>
          <span class="text-faint">点击行看详情</span>
        </div>
        <div class="tl-right-col tl-axis-track" id="tlBottomAxisTrack">
          <div id="tlBottomTicks"></div>
        </div>
      </div>

      <div id="tlCrosshairLine" class="tl-crosshair-line hidden"></div>
      <div id="tlChartTooltip" class="chart-tooltip hidden"></div>
    </section>

    <div class="legend-bar" style="padding:0 4px;flex-shrink:0;">
      <span class="text-faint">阶段图例：</span>
      ${stageLegendHtml}
    </div>
  `;

  const workspaceEl = container.querySelector<HTMLElement>('#tlWorkspace')!;
  const chartBandEl = container.querySelector<HTMLElement>('#tlChartBand')!;
  const yAxisColEl = container.querySelector<HTMLElement>('#tlYAxisCol')!;
  const chartWrapEl = container.querySelector<HTMLElement>('#tlChartWrap')!;
  const topAxisTrackEl = container.querySelector<HTMLElement>('#tlTopAxisTrack')!;
  const topTicksEl = container.querySelector<HTMLElement>('#tlTopTicks')!;
  const bottomTicksEl = container.querySelector<HTMLElement>('#tlBottomTicks')!;
  const scrollEl = container.querySelector<HTMLElement>('#tlScroll')!;
  const rowsHostEl = container.querySelector<HTMLElement>('#tlRowsHost')!;
  const crosshairLineEl = container.querySelector<HTMLElement>('#tlCrosshairLine')!;
  const crosshairPillEl = container.querySelector<HTMLElement>('#tlCrosshairPill')!;
  const tooltipEl = container.querySelector<HTMLElement>('#tlChartTooltip')!;

  const nowMs = Date.now();
  const series = report.concurrencySeries || [];
  const pointTimes = series.map(p => new Date(p.atUtc).getTime());

  let currentTicks: AxisTick[] = [];

  const getTrackRect = () => topAxisTrackEl.getBoundingClientRect();
  const getRowHeight = () => (window.innerWidth <= 640 ? 60 : 44);

  const renderAxisTicks = () => {
    const width = Math.max(240, topAxisTrackEl.clientWidth || 640);
    currentTicks = computeNiceTicks(viewStartMs, viewEndMs, width);
    const ticksHtml = currentTicks.map((tk, idx) => {
      const edgeCls = idx === 0 && tk.pct < 4 ? 'is-first' : idx === currentTicks.length - 1 && tk.pct > 96 ? 'is-last' : '';
      return `<span class="tl-tick-label ${edgeCls}" style="left:${tk.pct.toFixed(3)}%;">${esc(tk.label)}</span>`;
    }).join('');
    topTicksEl.innerHTML = ticksHtml;
    bottomTicksEl.innerHTML = ticksHtml;
  };

  const renderChart = () => {
    if (chartMode === 'collapsed') return;
    const width = Math.max(240, Math.floor(chartWrapEl.clientWidth || topAxisTrackEl.clientWidth || 640));
    const height = chartMode === 'mini' ? 64 : 154;
    const padT = 10;
    const padB = 8;
    const plotH = Math.max(24, height - padT - padB);
    const spanMs = Math.max(1, viewEndMs - viewStartMs);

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

    const xOfMs = (ms: number) => ((ms - viewStartMs) / spanMs) * width;
    const yOfVal = (v: number) => padT + plotH - (v / maxY) * plotH;

    yAxisColEl.innerHTML = `<span>${maxY}</span>${chartMode === 'full' ? `<span>${Math.round(maxY / 2)}</span>` : ''}<span>0</span>`;

    const pixelsPerUnit = plotH / maxY;
    const laneGap = Math.min(3.2, Math.max(1.8, pixelsPerUnit * 0.22));
    const minY = padT + 2;
    const maxBaselineY = padT + plotH - 1.5;

    const laneYBySeries = new Map<SeriesKey, number[]>();
    for (const cfg of visibleConfigs) laneYBySeries.set(cfg.key, new Array<number>(series.length));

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
            adjustedY = val === 0
              ? maxBaselineY - (count - 1 - idx) * laneGap
              : baseY + (idx - (count - 1) / 2) * laneGap;
          } else if (val === 0) {
            adjustedY = maxBaselineY;
          }
          laneYBySeries.get(group[idx].key)![i] = Math.max(minY, Math.min(maxBaselineY, adjustedY));
        }
      }
    }

    const buildPath = (cfg: SeriesConfig): string => {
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

    const buildArea = (): string => {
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

    const gridVLines = currentTicks
      .map(tk => {
        const x = (tk.pct / 100) * width;
        return `<line x1="${x.toFixed(1)}" y1="${padT}" x2="${x.toFixed(1)}" y2="${(padT + plotH).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`;
      })
      .join('');

    const gridHLines = [0, Math.round(maxY / 2), maxY]
      .filter((v, i, arr) => arr.indexOf(v) === i)
      .map(v => {
        const y = yOfVal(v);
        return `<line x1="0" y1="${y.toFixed(1)}" x2="${width}" y2="${y.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`;
      })
      .join('');

    const maxLineY = yOfVal(report.maxConcurrency);
    const areaPath = buildArea();
    const pathsHtml = visibleConfigs.map(cfg => {
      const d = buildPath(cfg);
      if (!d) return '';
      const dash = cfg.dashArray ? ` stroke-dasharray="${cfg.dashArray}"` : '';
      return `<path d="${d}" fill="none" stroke="${cfg.color}" stroke-width="${cfg.strokeWidth}"${dash} stroke-linejoin="round" stroke-linecap="round" />`;
    }).join('');

    chartWrapEl.innerHTML = `
      <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" class="concurrency-svg" preserveAspectRatio="none">
        ${gridHLines}
        ${gridVLines}
        <line x1="0" y1="${maxLineY.toFixed(1)}" x2="${width}" y2="${maxLineY.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${areaPath ? `<path d="${areaPath}" fill="rgba(94,139,255,0.14)" />` : ''}
        ${pathsHtml}
      </svg>
    `;
  };

  const renderGanttRows = () => {
    const total = reportTasks.length;
    if (total === 0) {
      rowsHostEl.style.paddingTop = '0px';
      rowsHostEl.style.paddingBottom = '0px';
      rowsHostEl.innerHTML = '<div class="empty-col" style="padding:36px;">当前筛选时间窗口内暂无工单阶段记录。</div>';
      return;
    }

    const rowHeight = getRowHeight();
    const spanMs = Math.max(1, viewEndMs - viewStartMs);
    const useVirtual = total > VIRTUAL_SCROLL_THRESHOLD;

    let startIdx = 0;
    let endIdx = total;
    if (useVirtual) {
      const viewportH = scrollEl.clientHeight || 480;
      const visibleCount = Math.ceil(viewportH / rowHeight);
      startIdx = Math.max(0, Math.floor(scrollEl.scrollTop / rowHeight) - 8);
      endIdx = Math.min(total, startIdx + visibleCount + 16);
      rowsHostEl.style.paddingTop = `${startIdx * rowHeight}px`;
      rowsHostEl.style.paddingBottom = `${Math.max(0, total - endIdx) * rowHeight}px`;
    } else {
      rowsHostEl.style.paddingTop = '0px';
      rowsHostEl.style.paddingBottom = '0px';
    }

    const gridLinesHtml = currentTicks
      .map(tk => `<span class="gantt-gridline" style="left:${tk.pct.toFixed(3)}%;"></span>`)
      .join('');

    const slice = reportTasks.slice(startIdx, endIdx);
    rowsHostEl.innerHTML = slice.map(row => {
      const tagPills = (row.tagIds || []).slice(0, 1).map(id => {
        const tg = tagById.get(id);
        return tg ? `<span class="tag tag-custom" style="border-color:${esc(tg.color)};color:${esc(tg.color)};">${esc(tg.name)}</span>` : '';
      }).join('');

      const bars = (row.spans || []).map(sp => {
        const rawStart = new Date(sp.startedAtUtc).getTime();
        const rawEnd = sp.endedAtUtc ? new Date(sp.endedAtUtc).getTime() : nowMs;
        if (rawEnd <= viewStartMs || rawStart >= viewEndMs) return '';
        const sMs = Math.max(viewStartMs, rawStart);
        const eMs = Math.min(viewEndMs, rawEnd);
        if (eMs <= sMs) return '';
        const leftPct = ((sMs - viewStartMs) / spanMs) * 100;
        const widthPct = Math.max(0.45, ((eMs - sMs) / spanMs) * 100);
        const color = STAGE_COLORS[sp.status] || '#64748b';
        const durSec = Math.max(0, (rawEnd - rawStart) / 1000);
        const tip = `${STATUS_LABELS[sp.status] || sp.status}（第 ${sp.attempt} 次）\n${formatTime(sp.startedAtUtc)} ~ ${sp.endedAtUtc ? formatTime(sp.endedAtUtc) : '进行中'}\n耗时：${formatDuration(durSec)}${sp.note ? `\n说明：${sp.note}` : ''}`;
        return `<div class="gantt-seg" style="left:${leftPct.toFixed(3)}%;width:${widthPct.toFixed(3)}%;background:${color};" title="${esc(tip)}"></div>`;
      }).join('');

      const keyCls = row.currentStatus === 'Failed' ? 'task-key-err' : row.currentStatus === 'PlanReady' ? 'task-key-warn' : '';
      return `
        <div class="gantt-row" data-task-id="${row.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${keyCls}">#${row.taskId}</span>
              <span class="gantt-title" title="${esc(row.title)}">${esc(row.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${esc(row.currentStatus)}" style="padding:1px 6px;font-size:10px;">${esc(STATUS_LABELS[row.currentStatus] || row.currentStatus)}</span>
              ${tagPills}
            </div>
          </div>
          <div class="gantt-track">
            ${gridLinesHtml}
            <div class="gantt-bar-wrap">${bars}</div>
          </div>
        </div>
      `;
    }).join('');
  };

  const redrawAll = () => {
    renderAxisTicks();
    renderChart();
    renderGanttRows();
  };

  const updateCrosshair = (clientX: number, showSeriesTooltip: boolean) => {
    const trackRect = getTrackRect();
    const wsRect = workspaceEl.getBoundingClientRect();
    if (trackRect.width <= 0) return;

    const relX = clientX - trackRect.left;
    if (relX < 0 || relX > trackRect.width) {
      hideCrosshair();
      return;
    }

    const lineXInWorkspace = (trackRect.left - wsRect.left) + relX;
    const topOfAxisOrChart = (chartMode === 'collapsed' ? topAxisTrackEl : chartBandEl).getBoundingClientRect().top - wsRect.top;
    const bottomOfScroll = scrollEl.getBoundingClientRect().bottom - wsRect.top;

    crosshairLineEl.style.top = `${Math.max(0, Math.round(topOfAxisOrChart))}px`;
    crosshairLineEl.style.height = `${Math.max(0, Math.round(bottomOfScroll - topOfAxisOrChart))}px`;
    crosshairLineEl.style.transform = `translateX(${lineXInWorkspace.toFixed(1)}px)`;
    crosshairLineEl.classList.remove('hidden');

    const ratio = relX / trackRect.width;
    const cursorMs = viewStartMs + ratio * (viewEndMs - viewStartMs);
    crosshairPillEl.textContent = formatClockTimeWithSeconds(cursorMs);
    const clampedPillX = Math.max(58, Math.min(trackRect.width - 58, relX));
    crosshairPillEl.style.left = `${clampedPillX.toFixed(0)}px`;
    crosshairPillEl.classList.remove('hidden');

    if (showSeriesTooltip && series.length > 0 && chartMode !== 'collapsed') {
      let pointIdx = 0;
      for (let i = 0; i < pointTimes.length; i++) {
        if (pointTimes[i] <= cursorMs) pointIdx = i;
        else break;
      }
      const point = series[pointIdx];
      const rows = SERIES_CONFIGS.map(cfg => `
        <div class="chart-tooltip-row" ${hiddenSeries.has(cfg.key) ? 'style="opacity:0.4;"' : ''}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${cfg.color};"></i>${esc(cfg.label)}</span>
          <span class="chart-tooltip-val">${cfg.pick(point)}</span>
        </div>
      `).join('');
      tooltipEl.innerHTML = `
        <div class="chart-tooltip-time">${esc(formatClockTimeWithSeconds(cursorMs))}</div>
        ${rows}
      `;
      tooltipEl.classList.remove('hidden');
      const tipW = tooltipEl.offsetWidth || 180;
      const chartTop = chartBandEl.getBoundingClientRect().top - wsRect.top + 8;
      const prefLeft = lineXInWorkspace + 12;
      const finalLeft = prefLeft + tipW > wsRect.width - 8
        ? Math.max(8, lineXInWorkspace - tipW - 12)
        : prefLeft;
      tooltipEl.style.top = `${Math.round(chartTop)}px`;
      tooltipEl.style.left = `${Math.round(finalLeft)}px`;
    } else {
      tooltipEl.classList.add('hidden');
    }
  };

  const hideCrosshair = () => {
    crosshairLineEl.classList.add('hidden');
    crosshairPillEl.classList.add('hidden');
    tooltipEl.classList.add('hidden');
  };

  const zoomAround = (factor: number, anchorRatio = 0.5) => {
    const fullSpan = Math.max(60_000, fullEndMs - fullStartMs);
    const curSpan = viewEndMs - viewStartMs;
    const minSpan = Math.min(fullSpan, 60_000);
    const nextSpan = Math.max(minSpan, Math.min(fullSpan, curSpan * factor));
    const anchorMs = viewStartMs + curSpan * anchorRatio;
    let nextStart = anchorMs - nextSpan * anchorRatio;
    let nextEnd = nextStart + nextSpan;

    if (nextStart < fullStartMs) {
      nextStart = fullStartMs;
      nextEnd = Math.min(fullEndMs, nextStart + nextSpan);
    }
    if (nextEnd > fullEndMs) {
      nextEnd = fullEndMs;
      nextStart = Math.max(fullStartMs, nextEnd - nextSpan);
    }
    viewStartMs = nextStart;
    viewEndMs = nextEnd;
    redrawAll();
  };

  const resetZoom = () => {
    viewStartMs = fullStartMs;
    viewEndMs = fullEndMs;
    redrawAll();
  };

  const toggleArchivedBtn = container.querySelector<HTMLButtonElement>('#tlToggleArchivedBtn');
  if (toggleArchivedBtn) toggleArchivedBtn.onclick = () => callbacks.onToggleIncludeArchived();

  container.querySelectorAll<HTMLButtonElement>('[data-tl-range]').forEach(btn => {
    btn.onclick = () => {
      const nextPreset = btn.dataset.tlRange as TimelineRangePreset | undefined;
      if (nextPreset && nextPreset !== callbacks.rangePreset) {
        callbacks.onChangeRangePreset(nextPreset);
      }
    };
  });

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
      renderChart();
    };
  });

  container.querySelectorAll<HTMLButtonElement>('[data-chart-mode]').forEach(btn => {
    btn.onclick = () => {
      chartMode = (btn.dataset.chartMode as ChartMode) || 'full';
      container.querySelectorAll<HTMLButtonElement>('[data-chart-mode]').forEach(b => b.classList.toggle('active', b === btn));
      chartBandEl.classList.toggle('is-mini', chartMode === 'mini');
      chartBandEl.classList.toggle('is-collapsed', chartMode === 'collapsed');
      redrawAll();
    };
  });

  container.querySelector<HTMLButtonElement>('#tlZoomInBtn')!.onclick = () => zoomAround(0.6);
  container.querySelector<HTMLButtonElement>('#tlZoomOutBtn')!.onclick = () => zoomAround(1.65);
  container.querySelector<HTMLButtonElement>('#tlZoomResetBtn')!.onclick = () => resetZoom();
  topAxisTrackEl.ondblclick = () => resetZoom();

  let dragStartX: number | null = null;
  let dragOrigStart = 0;
  let dragOrigEnd = 0;
  topAxisTrackEl.onmousedown = (ev) => {
    dragStartX = ev.clientX;
    dragOrigStart = viewStartMs;
    dragOrigEnd = viewEndMs;
    const onMove = (moveEv: MouseEvent) => {
      if (dragStartX === null) return;
      const trackW = Math.max(1, topAxisTrackEl.clientWidth);
      const dx = moveEv.clientX - dragStartX;
      const span = dragOrigEnd - dragOrigStart;
      const shiftMs = -(dx / trackW) * span;
      let nextStart = dragOrigStart + shiftMs;
      let nextEnd = dragOrigEnd + shiftMs;
      if (nextStart < fullStartMs) {
        nextStart = fullStartMs;
        nextEnd = fullStartMs + span;
      }
      if (nextEnd > fullEndMs) {
        nextEnd = fullEndMs;
        nextStart = Math.max(fullStartMs, fullEndMs - span);
      }
      viewStartMs = nextStart;
      viewEndMs = nextEnd;
      redrawAll();
    };
    const onUp = () => {
      dragStartX = null;
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  const handleWheelZoom = (ev: WheelEvent, requireCtrl: boolean) => {
    if (requireCtrl && !ev.ctrlKey && !ev.metaKey) return;
    ev.preventDefault();
    const rect = getTrackRect();
    const ratio = rect.width > 0 ? Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width)) : 0.5;
    zoomAround(ev.deltaY > 0 ? 1.35 : 0.74, ratio);
  };
  topAxisTrackEl.addEventListener('wheel', (ev) => handleWheelZoom(ev, false), { passive: false });
  workspaceEl.addEventListener('wheel', (ev) => handleWheelZoom(ev, true), { passive: false });

  chartWrapEl.onmousemove = (ev) => updateCrosshair(ev.clientX, true);
  scrollEl.onmousemove = (ev) => updateCrosshair(ev.clientX, false);
  workspaceEl.onmouseleave = () => hideCrosshair();

  rowsHostEl.onclick = (ev) => {
    const rowEl = (ev.target as HTMLElement).closest<HTMLElement>('.gantt-row');
    if (rowEl && rowEl.dataset.taskId) {
      callbacks.onSelectTask(Number(rowEl.dataset.taskId));
    }
  };

  scrollEl.onscroll = () => {
    savedScrollTop = scrollEl.scrollTop;
    if (reportTasks.length > VIRTUAL_SCROLL_THRESHOLD) {
      renderGanttRows();
    }
  };

  redrawAll();
  scrollEl.scrollTop = savedScrollTop;
  if (reportTasks.length > VIRTUAL_SCROLL_THRESHOLD && savedScrollTop > 0) {
    renderGanttRows();
  }

  if (typeof ResizeObserver !== 'undefined') {
    let lastW = Math.floor(topAxisTrackEl.clientWidth);
    activeResizeObserver = new ResizeObserver(() => {
      const nextW = Math.floor(topAxisTrackEl.clientWidth);
      if (nextW > 0 && Math.abs(nextW - lastW) >= 6) {
        lastW = nextW;
        redrawAll();
      }
    });
    activeResizeObserver.observe(topAxisTrackEl);
  }
}
