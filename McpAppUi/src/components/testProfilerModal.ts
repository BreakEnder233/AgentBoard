import type { BoardTransport } from '../transport';
import type {
  BoardPayload,
  SmartTestAutoDraftResult,
  SmartTestPreviewResult,
  TestProfilerRadarReport
} from '../types';
import { confirmAction, copyTextWithToast, esc, formatMsDuration, showToast } from '../utils';
import { closeModal, openModal, registerModal } from '../utils/modalManager';

export interface TestProfilerModalController {
  open(boardState: BoardPayload | null): Promise<void>;
  reset(): void;
  close(): void;
}

type ProfilerTab = 'radar' | 'slow' | 'smart';

export function createTestProfilerModal(
  transport: BoardTransport,
  onCreateOptimizeTask: (title: string, description: string) => void
): TestProfilerModalController {
  const bodyEl = document.getElementById('testProfilerBody')!;
  const tabRadarBtn = document.getElementById('profTabRadarBtn')!;
  const tabSlowBtn = document.getElementById('profTabSlowBtn')!;
  const tabSmartBtn = document.getElementById('profTabSmartBtn')!;
  const refreshBtn = document.getElementById('profRefreshBtn')!;
  const closeBtn = document.getElementById('closeTestProfilerBtn')!;

  let activeTab: ProfilerTab = 'radar';
  let radarData: TestProfilerRadarReport | null = null;
  let previewData: SmartTestPreviewResult | null = null;
  let draftData: SmartTestAutoDraftResult | null = null;
  let selectedPreset = '';
  let previewChangedPaths = '';
  let previewForceFull = false;
  let writePath = 'Tools/Testing/SmartTest.json';
  let loading = false;

  const setTabUi = () => {
    tabRadarBtn.classList.toggle('active', activeTab === 'radar');
    tabSlowBtn.classList.toggle('active', activeTab === 'slow');
    tabSmartBtn.classList.toggle('active', activeTab === 'smart');
  };

  const render = () => {
    setTabUi();
    if (loading && !radarData && activeTab !== 'smart') {
      bodyEl.innerHTML = '<div class="empty-col" style="padding:28px;">正在加载测试性能画像与瓶颈诊断...</div>';
      return;
    }

    if (activeTab === 'radar') {
      renderRadarTab();
    } else if (activeTab === 'slow') {
      renderSlowTab();
    } else {
      renderSmartTab();
    }
  };

  const renderRadarTab = () => {
    if (!radarData) {
      bodyEl.innerHTML = '<div class="empty-col" style="padding:24px;">暂无历史性能画像，运行一次托管测试后将自动采集 .trx / JUnit / go-json 数据。</div>';
      return;
    }

    const latest = radarData.latestProfile;
    const diags = radarData.activeDiagnostics || [];
    const recentRuns = radarData.recentRuns || [];
    const flakyCount = (radarData.flakyTests || []).filter(f => f.flakyTransitions > 0).length;

    const effText = latest
      ? `${Number(latest.effectiveParallelism ?? 0).toFixed(2)}x (${Math.round(Number(latest.parallelismEfficiencyRatio ?? 0) * 100)}%)`
      : '-';
    const wallText = latest ? formatMsDuration(latest.wallDurationMs) : '-';
    const caseSummary = latest
      ? `${latest.totalCases} 项（${latest.failedCases} 失败）`
      : '暂无明细';

    const diagHtml = diags.length > 0
      ? diags.map(d => {
          const sevCls = d.severity === 'Error' ? 'prof-diag-err' : d.severity === 'Warning' ? 'prof-diag-warn' : 'prof-diag-info';
          return `
            <div class="prof-diag-card ${sevCls}">
              <div class="prof-diag-head">
                <span class="tag">${esc(d.code)}</span>
                <strong>${esc(d.title)}</strong>
              </div>
              <div class="prof-diag-msg">${esc(d.message)}</div>
              ${d.suggestion ? `<div class="prof-diag-sug">💡 ${esc(d.suggestion)}</div>` : ''}
            </div>
          `;
        }).join('')
      : '<div class="banner" style="margin-bottom:10px;">✓ 当前未发现明显的分片失衡、串行瓶颈或耗时回归告警。</div>';

    const stepProfiles = Array.isArray(latest?.stepProfiles) ? latest!.stepProfiles : [];
    const stepProfHtml = latest && stepProfiles.length > 0
      ? `
        <div class="prof-section-head"><span>最近一轮步骤并行度画像（#${latest.taskId} · ${esc(latest.runId)}）</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr>
                <th>步骤</th>
                <th>挂钟耗时</th>
                <th>累计用例耗时</th>
                <th>分配核</th>
                <th>有效并行度</th>
                <th>用例数</th>
              </tr>
            </thead>
            <tbody>
              ${stepProfiles.map(s => `
                <tr class="${s.isSerialBottleneck ? 'is-bottleneck-row' : ''}">
                  <td title="${esc(s.stepCommand)}">${s.isSerialBottleneck ? '⚠ ' : ''}${esc(s.shortLabel)}</td>
                  <td>${esc(formatMsDuration(s.wallDurationMs))}</td>
                  <td>${s.cumulativeCaseDurationMs > 0 ? esc(formatMsDuration(s.cumulativeCaseDurationMs)) : '-'}</td>
                  <td>${s.allocatedCores} 核</td>
                  <td>${(s.effectiveParallelism ?? 0) > 0 ? `${Number(s.effectiveParallelism ?? 0).toFixed(2)}x` : '-'}</td>
                  <td>${s.totalCases > 0 ? `${s.totalCases}${s.failedCases > 0 ? ` (${s.failedCases}失)` : ''}` : '-'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `
      : '';

    const maxWall = Math.max(1, ...recentRuns.map(r => r.wallDurationMs));
    const trendHtml = recentRuns.length > 0
      ? `
        <div class="prof-section-head" style="margin-top:12px;"><span>近期运行耗时趋势（近 ${recentRuns.length} 次）</span></div>
        <div class="prof-trend-list">
          ${recentRuns.slice().reverse().map(r => {
            const pct = Math.max(4, Math.round((r.wallDurationMs / maxWall) * 100));
            return `
              <div class="prof-trend-row">
                <span class="mono" style="min-width:92px;">#${r.taskId} · ${esc(r.verifyPreset)}</span>
                <div class="prof-bar-track"><div class="prof-bar-fill ${r.failedCases > 0 ? 'is-fail' : ''}" style="width:${pct}%;"></div></div>
                <span class="mono" style="min-width:110px;text-align:right;">${esc(formatMsDuration(r.wallDurationMs))} · ${Number(r.effectiveParallelism ?? 0).toFixed(1)}x</span>
              </div>
            `;
          }).join('')}
        </div>
      `
      : '';

    bodyEl.innerHTML = `
      <div class="prof-kpi-grid">
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">最近挂钟耗时</div>
          <div class="prof-kpi-val">${esc(wallText)}</div>
          <div class="prof-kpi-sub">${esc(caseSummary)}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">有效并行度</div>
          <div class="prof-kpi-val">${esc(effText)}</div>
          <div class="prof-kpi-sub">${latest ? `配额 ${latest.allocatedCores} 核` : '等待首次报告'}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">活跃瓶颈告警</div>
          <div class="prof-kpi-val">${diags.length}</div>
          <div class="prof-kpi-sub">${radarData.configHealth?.hotReloaded ? '已热重载配置' : '配置同步中'}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">波动不稳定用例</div>
          <div class="prof-kpi-val">${flakyCount}</div>
          <div class="prof-kpi-sub">跨次通败翻转计数</div>
        </div>
      </div>

      <div class="prof-section-head">
        <span>诊断告警与优化建议</span>
        <button type="button" class="btn btn-primary btn-xs" id="profCreateOptTaskBtn">+ 基于瓶颈新建优化工单</button>
      </div>
      <div class="stack-sm">${diagHtml}</div>
      ${stepProfHtml}
      ${trendHtml}
    `;

    const createOptBtn = document.getElementById('profCreateOptTaskBtn');
    if (createOptBtn) {
      createOptBtn.onclick = () => {
        const lines: string[] = [];
        if (diags.length > 0) {
          lines.push('## 检测到的测试瓶颈告警');
          for (const d of diags) {
            lines.push(`- [${d.code}] ${d.title}: ${d.message}${d.suggestion ? `（建议：${d.suggestion}）` : ''}`);
          }
          lines.push('');
        }
        if ((radarData?.slowestSuites || []).length > 0) {
          lines.push('## Top 慢测试套件/类');
          for (const s of (radarData?.slowestSuites || []).slice(0, 8)) {
            lines.push(`- ${s.suiteKey}: 中位 ${(s.medianDurationMs / 1000).toFixed(1)}s（占比 ${s.sharePercent}% / ${s.caseCount} 用例）`);
          }
        }
        close();
        onCreateOptimizeTask('优化高耗时测试套件与并行分片效率', lines.join('\n') || '基于 AgentBoard 测试画像分析并优化慢测与串行瓶颈。');
      };
    }
  };

  const renderSlowTab = () => {
    const slowSuites = radarData?.slowestSuites || [];
    const slowCases = radarData?.latestProfile?.topSlowCases || [];
    const flaky = radarData?.flakyTests || [];
    const health = radarData?.configHealth || previewData?.configHealth;
    const slowClassThresholdMs = health?.advisorySlowClassMs ?? 30_000;
    const slowCaseThresholdMs = health?.advisorySlowCaseMs ?? 5_000;

    const suitesHtml = slowSuites.length > 0
      ? `
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr>
                <th>测试类 / 套件</th>
                <th>中位耗时</th>
                <th>最新耗时</th>
                <th>变化</th>
                <th>用例数</th>
                <th>占比</th>
              </tr>
            </thead>
            <tbody>
              ${slowSuites.map(s => {
                const delta = s.deltaVsBaselineMs
                  ? `${s.deltaVsBaselineMs > 0 ? '+' : ''}${formatMsDuration(s.deltaVsBaselineMs)}`
                  : '-';
                const deltaCls = (s.deltaVsBaselineMs ?? 0) > 2000 ? 'style="color:var(--warn);font-weight:600;"' : '';
                const effectiveDurationMs = s.latestDurationMs > 0 ? s.latestDurationMs : s.medianDurationMs;
                const isSlowClass = slowClassThresholdMs > 0 && effectiveDurationMs >= slowClassThresholdMs;
                const slowBadge = isSlowClass
                  ? `<span class="prof-slow-badge" title="超过慢类告警阈值 ${esc(formatMsDuration(slowClassThresholdMs))}">慢类短板</span>`
                  : '';
                return `
                  <tr class="${isSlowClass ? 'is-bottleneck-row' : ''}">
                    <td class="mono">${esc(s.suiteKey)}${slowBadge}</td>
                    <td>${esc(formatMsDuration(s.medianDurationMs))}</td>
                    <td>${esc(formatMsDuration(s.latestDurationMs))}</td>
                    <td ${deltaCls}>${esc(delta)}</td>
                    <td>${s.caseCount}</td>
                    <td>${Number(s.sharePercent ?? 0).toFixed(1)}%</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `
      : '<div class="empty-col">尚未采集到套件级耗时记录。</div>';

    const casesHtml = slowCases.length > 0
      ? `
        <div class="prof-section-head" style="margin-top:12px;"><span>最近一次运行最慢单用例 (Top ${slowCases.length})</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>测试类 / 套件</th><th>用例名</th><th>耗时</th><th>结果</th></tr>
            </thead>
            <tbody>
              ${slowCases.map(c => {
                const isSlowCase = slowCaseThresholdMs > 0 && c.durationMs >= slowCaseThresholdMs;
                const slowCaseBadge = isSlowCase
                  ? `<span class="prof-slow-badge" title="超过超慢单用例阈值 ${esc(formatMsDuration(slowCaseThresholdMs))}">超慢用例</span>`
                  : '';
                return `
                  <tr class="${isSlowCase ? 'is-bottleneck-row' : ''}">
                    <td class="mono">${esc(c.suiteKey)}</td>
                    <td class="mono">${esc(c.caseName)}${slowCaseBadge}</td>
                    <td>${esc(formatMsDuration(c.durationMs))}</td>
                    <td>${esc(c.outcome)}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `
      : '';

    const flakyHtml = flaky.length > 0
      ? `
        <div class="prof-section-head" style="margin-top:12px;"><span>并发不稳定与频繁失败用例追踪</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>用例</th><th>翻脸次</th><th>通 / 败</th><th>最新摘要</th></tr>
            </thead>
            <tbody>
              ${flaky.map(f => `
                <tr>
                  <td class="mono">${esc(`${f.suiteKey}.${f.caseName}`)}</td>
                  <td><strong style="color:${f.flakyTransitions > 0 ? 'var(--warn)' : 'inherit'};">${f.flakyTransitions}</strong></td>
                  <td>${f.passCount} / ${f.failCount}</td>
                  <td class="text-muted">${esc(f.lastErrorSummary || '-')}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `
      : '<div class="text-muted" style="margin-top:10px;font-size:12px;">暂未发现跨次通败翻转的不稳定用例。</div>';

    bodyEl.innerHTML = `
      <div class="prof-section-head"><span>历史最慢测试类 / 套件排行</span></div>
      ${suitesHtml}
      ${casesHtml}
      ${flakyHtml}
    `;
  };

  const renderSmartTab = () => {
    const health = previewData?.configHealth || radarData?.configHealth;
    const statusText = health ? `${health.status}${health.hotReloaded ? ' · 已热重载' : ''}` : '未检测';
    const steps = previewData?.previewSteps || [];
    const graph = (draftData?.projectGraph?.length ? draftData.projectGraph : previewData?.projectGraph) || [];

    const draftJson = draftData
      ? JSON.stringify(draftData.recommendedSmartTest, null, 2)
      : '';

    bodyEl.innerHTML = `
      <div class="prof-diag-card prof-diag-info" style="margin-bottom:10px;">
        <div class="prof-diag-head">
          <strong>当前仓库智能测试健康状态：${esc(statusText)}</strong>
          ${health?.preset ? `<span class="tag">preset: ${esc(health.preset)}</span>` : ''}
          ${health?.dynamicShardingEnabled ? '<span class="tag tag-hash">动态装箱已开启</span>' : ''}
        </div>
        <div class="prof-diag-msg mono">
          主配置：${esc(health?.configSourcePath || '无磁盘 .agentboard.json')} · 外置分片：${esc(health?.externalSmartTestPath || '未独立外置')}
        </div>
        ${health?.warnings?.length ? `<div class="prof-diag-sug" style="color:var(--warn);">⚠ ${health.warnings.map(esc).join('；')}</div>` : ''}
      </div>

      <div class="prof-smart-toolbar">
        <label class="field" style="min-width:150px;">
          <span>预设模式</span>
          <select id="profPresetSelect">
            <option value="">跟随当前配置</option>
            <option value="auto">auto (自动识别)</option>
            <option value="dotnet-auto">dotnet-auto</option>
            <option value="node-auto">node-auto</option>
            <option value="rust-auto">rust-auto</option>
            <option value="go-auto">go-auto</option>
            <option value="python-auto">python-auto</option>
          </select>
        </label>
        <label class="field" style="flex:1;min-width:200px;">
          <span>模拟改动文件（逗号分隔，留空按当前分支改动）</span>
          <input id="profChangedPathsInput" type="text" class="mono" value="${esc(previewChangedPaths)}" placeholder="例如 Src/Core/Foo.cs, Tools/..." />
        </label>
        <label class="checkbox-inline" style="padding-top:18px;">
          <input id="profForceFullCb" type="checkbox" ${previewForceFull ? 'checked' : ''} />
          <span>强制全量</span>
        </label>
        <div class="action-bar" style="padding-top:16px;">
          <button type="button" class="btn btn-sm" id="profRunPreviewBtn">预览展开步骤</button>
          <button type="button" class="btn btn-primary btn-sm" id="profGenerateDraftBtn">自动扫描生成方案</button>
        </div>
      </div>

      ${steps.length > 0 ? `
        <div class="prof-section-head" style="margin-top:10px;">
          <span>预览展开结果（共 ${steps.length} 步${previewData?.detectedPreset ? ` · 识别生态 ${esc(previewData.detectedPreset)}` : ''}）</span>
        </div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>#</th><th>标签</th><th>并行批次 / 核配额</th><th>展开命令</th></tr>
            </thead>
            <tbody>
              ${steps.map(s => `
                <tr>
                  <td>${s.index}</td>
                  <td>${esc(s.shortLabel)}</td>
                  <td class="mono">${s.parallelBatchId ? esc(s.parallelBatchId) : '串行'}${s.overrideMaxCpuCores ? ` · ${s.overrideMaxCpuCores}核(off=${s.overrideCoreStartOffset ?? 0})` : ''}</td>
                  <td class="mono" style="word-break:break-all;">${esc(s.command)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : ''}

      ${graph.length > 0 ? `
        <div class="prof-section-head" style="margin-top:10px;"><span>自动解析的项目依赖图（${graph.length} 个模块）</span></div>
        <div class="prof-table-wrap" style="max-height:160px;">
          <table class="prof-table">
            <thead><tr><th>模块</th><th>类型</th><th>目录前缀</th><th>受影响测试</th></tr></thead>
            <tbody>
              ${graph.slice(0, 20).map(n => {
                const coveredIds = Array.isArray(n.coveredTestIds) ? n.coveredTestIds : [];
                return `
                  <tr>
                    <td><strong>${esc(n.name)}</strong></td>
                    <td>${n.isTestProject ? '🧪 测试' : '源码'}</td>
                    <td class="mono">${esc(n.directoryPrefix || n.relativePath)}</td>
                    <td class="mono">${coveredIds.length > 0 ? esc(coveredIds.join(', ')) : '-'}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      ` : ''}

      ${draftData ? `
        <div class="prof-section-head" style="margin-top:12px;">
          <span>推荐分片配置草案（${esc(draftData.displayName)}）</span>
          <div class="action-bar" style="gap:6px;">
            <input id="profWritePathInput" type="text" class="mono" value="${esc(writePath)}" style="width:210px;padding:3px 7px;font-size:11.5px;" />
            <button type="button" class="btn btn-sm" id="profCopyDraftBtn">复制 JSON</button>
            <button type="button" class="btn btn-primary btn-sm" id="profWriteDraftBtn">写入仓库文件</button>
          </div>
        </div>
        ${(draftData.notes || []).length > 0 ? `<div class="banner" style="margin-bottom:6px;font-size:11.5px;">${(draftData.notes || []).map(esc).join('<br>')}</div>` : ''}
        <pre class="log-file-pre mono" style="max-height:220px;">${esc(draftJson)}</pre>
      ` : ''}
    `;

    const presetSel = document.getElementById('profPresetSelect') as HTMLSelectElement;
    presetSel.value = selectedPreset;
    presetSel.onchange = () => { selectedPreset = presetSel.value; };

    const pathsInput = document.getElementById('profChangedPathsInput') as HTMLInputElement;
    pathsInput.onchange = () => { previewChangedPaths = pathsInput.value; };

    const forceFullCb = document.getElementById('profForceFullCb') as HTMLInputElement;
    forceFullCb.onchange = () => { previewForceFull = forceFullCb.checked; };

    document.getElementById('profRunPreviewBtn')!.onclick = () => { void loadPreview(); };
    document.getElementById('profGenerateDraftBtn')!.onclick = () => { void loadDraft(false); };

    const writeInput = document.getElementById('profWritePathInput') as HTMLInputElement | null;
    if (writeInput) {
      writeInput.onchange = () => { writePath = writeInput.value.trim() || 'Tools/Testing/SmartTest.json'; };
    }
    const copyBtn = document.getElementById('profCopyDraftBtn');
    if (copyBtn && draftJson) {
      copyBtn.onclick = () => {
        copyTextWithToast(draftJson, '已复制推荐 SmartTest JSON');
      };
    }
    const writeBtn = document.getElementById('profWriteDraftBtn');
    if (writeBtn) {
      writeBtn.onclick = () => {
        void (async () => {
          const target = (writeInput?.value || writePath).trim() || 'Tools/Testing/SmartTest.json';
          const ok = await confirmAction(
            `确定将自动生成的推荐分片配置写入仓库文件 ${target} 吗？`,
            '写入 SmartTest 配置文件',
            '确认写入'
          );
          if (!ok) return;
          await loadDraft(true, target);
        })();
      };
    }
  };

  const loadRadar = async () => {
    loading = true;
    try {
      render();
      radarData = await transport.getTestProfiler(15, 15);
    } catch (err) {
      showToast(`加载测试性能画像失败：${(err as Error).message}`);
    } finally {
      loading = false;
      try {
        render();
      } catch (renderErr) {
        showToast(`渲染测试性能画像失败：${(renderErr as Error).message}`);
      }
    }
  };

  const loadPreview = async () => {
    try {
      const parsedPaths = previewChangedPaths
        .split(/[,;\n]/)
        .map(s => s.trim())
        .filter(Boolean);
      previewData = await transport.previewSmartTest({
        preset: selectedPreset || undefined,
        changedPaths: parsedPaths.length > 0 ? parsedPaths : undefined,
        forceFull: previewForceFull
      });
      render();
    } catch (err) {
      showToast(`预览智能分片失败：${(err as Error).message}`);
    }
  };

  const loadDraft = async (writeFile: boolean, customOutputPath?: string) => {
    try {
      draftData = await transport.generateSmartTest({
        preset: selectedPreset || undefined,
        writeFile,
        outputPath: customOutputPath || writePath
      });
      if (writeFile) {
        showToast(draftData.writtenFilePath ? `已写入 ${draftData.writtenFilePath}` : '已写入推荐配置文件');
        await loadPreview();
      } else {
        render();
      }
    } catch (err) {
      showToast(`生成推荐分片配置失败：${(err as Error).message}`);
    }
  };

  const close = () => {
    closeModal('testProfilerModal');
  };

  registerModal({
    id: 'testProfilerModal',
    onClose: close
  });

  closeBtn.onclick = close;
  refreshBtn.onclick = () => {
    if (activeTab === 'smart') {
      void loadPreview();
    } else {
      void loadRadar();
    }
  };
  tabRadarBtn.onclick = () => { activeTab = 'radar'; render(); };
  tabSlowBtn.onclick = () => { activeTab = 'slow'; render(); };
  tabSmartBtn.onclick = () => {
    activeTab = 'smart';
    render();
    if (!previewData) {
      void loadPreview();
    }
  };

  return {
    open: async () => {
      activeTab = 'radar';
      openModal('testProfilerModal');
      await loadRadar();
    },
    reset: () => {
      radarData = null;
      previewData = null;
      draftData = null;
    },
    close
  };
}
