import type {
  AdapterModelsRefreshResult,
  AntigravityProbeResult,
  BoardPayload,
  HarnessProbeResult
} from '../types';
import { confirmAction, esc, formatMsDuration } from '../utils';
import {
  bindAdapterStatusActions,
  renderAllAdaptersSection
} from './adapterStatusSection';
import { renderCardMergeProgress, renderCardTestProgress } from './testProgressBar';

function resolveAntigravitySyncScriptPath(boardState: BoardPayload): string {
  const fromConfig = boardState.config?.antigravitySyncScriptPath?.trim();
  if (fromConfig) {
    return fromConfig;
  }

  const repoRoot = boardState.snapshot?.repositoryRoot?.trim() ?? '';
  if (!repoRoot) {
    return 'SyncAntigravity.ps1';
  }

  const sep = repoRoot.includes('\\') ? '\\' : '/';
  const normalizedRoot = repoRoot.replace(/[\\/]+$/, '');
  return `${normalizedRoot}${sep}Tools${sep}AgentBoard${sep}SyncAntigravity.ps1`;
}

function buildAntigravityTerminalCommand(scriptPath: string): string {
  return `pwsh -File "${scriptPath}"`;
}

function buildAntigravityChatPrompt(scriptPath: string): string {
  return `请帮我重新连接 AgentBoard：在当前 Antigravity 会话终端中执行同步脚本 "${scriptPath}"（例如 pwsh -File "${scriptPath}"，若本机未安装 pwsh 可改用 powershell -File "${scriptPath}"），完成后探活确认连接成功。`;
}

export interface PopoverCallbacks {
  onSelectTask: (taskId: number) => void;
  onUpdateRuntime: (
    dispatchPaused?: boolean,
    maxConcurrency?: number,
    maxConcurrentTestRuns?: number,
    testMaxCpuCores?: number,
    clearMergeLock?: boolean,
    queuesPaused?: boolean
  ) => Promise<void>;
  onProbeAntigravity?: () => Promise<AntigravityProbeResult | null>;
  onConnectAntigravity?: (payload: { lsAddress: string; csrfToken: string; projectId?: string }) => Promise<AntigravityProbeResult | null>;
  onProbeAdapter?: (adapterName: string) => Promise<HarnessProbeResult | null>;
  onRefreshAdapterModels?: (adapterName: string) => Promise<AdapterModelsRefreshResult | null>;
  onApplyPerformancePreset?: (presetId: string) => Promise<void>;
  onOpenPerformancePlanModal?: () => void;
  onOpenTestProfilerModal?: () => void;
  onShowToast?: (message: string) => void;
}

/**
 * 定位悬浮浮层，确保在窄屏侧边栏中也不会超出视口边界，同时尊重左侧/右侧触发器锚点。
 */
export function positionPopover(
  panel: HTMLElement,
  anchor: HTMLElement,
  align: 'auto' | 'left' | 'right' = 'auto'
): void {
  const rect = anchor.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const margin = 10;

  panel.style.left = '0px';
  panel.style.right = 'auto';

  const panelWidth = panel.offsetWidth || 320;
  const panelHeight = panel.offsetHeight || 0;

  const useLeftAlign = align === 'left' || (align === 'auto' && rect.left + rect.width / 2 < vw / 2);
  const rawLeft = useLeftAlign ? rect.left : rect.right - panelWidth;
  const maxLeft = Math.max(margin, vw - panelWidth - margin);
  const clampedLeft = Math.max(margin, Math.min(rawLeft, maxLeft));
  panel.style.left = `${Math.round(clampedLeft)}px`;
  panel.style.right = 'auto';

  const rawTop = rect.bottom + 6;
  let finalTop = rawTop;
  if (panelHeight > 0 && rawTop + panelHeight > vh - margin && rect.top - panelHeight - 6 >= margin) {
    finalTop = rect.top - panelHeight - 6;
  } else {
    const clampedHeight = panelHeight > 0 ? Math.min(panelHeight, vh - margin * 2) : Math.min(200, vh - margin * 2);
    const maxTop = Math.max(margin, vh - clampedHeight - margin);
    finalTop = Math.max(margin, Math.min(rawTop, maxTop));
  }
  panel.style.top = `${Math.round(finalTop)}px`;
}

export function renderQueuePopoverContent(
  panel: HTMLElement,
  boardState: BoardPayload,
  callbacks: PopoverCallbacks
): void {
  const mergeQueue = boardState.mergeQueue;
  const testQueue = boardState.testQueue;
  const activeMerge = mergeQueue?.active;
  const queuedMerges = mergeQueue?.queued || [];
  const runningTests = testQueue?.running || [];
  const queuedTests = testQueue?.queued || [];
  const maxTests = testQueue?.maxConcurrentTestRuns ?? boardState.snapshot?.maxConcurrentTestRuns ?? 1;
  const isQueuesPaused = Boolean(boardState.snapshot?.queuesPaused || mergeQueue?.queuesPaused || testQueue?.queuesPaused);
  const isHibernated = Boolean(boardState.snapshot?.hibernateActive);

  const mergeVerifyRun = activeMerge
    ? runningTests.find(r => r.taskId === activeMerge.taskId && r.kind === 'MergeVerify')
    : undefined;

  const mergeActiveHtml = activeMerge
    ? `<div class="queue-entry" data-pop-task="${activeMerge.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${activeMerge.taskId}</span> <strong>${esc(activeMerge.taskTitle)}</strong></span>
         </div>
         ${renderCardMergeProgress(activeMerge, undefined, mergeVerifyRun)}
       </div>`
    : '<div class="empty-col" style="padding:10px;">当前没有正在合入的工单</div>';

  const mergeQueuedHtml = queuedMerges.length > 0
    ? queuedMerges.map(item => `
        <div class="queue-entry" data-pop-task="${item.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${item.queuePosition}</strong> <span class="task-key task-key-sm">#${item.taskId}</span> ${esc(item.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${item.blockedByMergeLock ? '<span class="tag tag-warn">🔒 等冲突单解锁</span>' : ''}
            ${item.likelyReusableVerification ? '<span class="tag tag-hash">⚡ 可复用验证</span>' : ''}
            ${item.estimatedWaitMs ? `<span class="text-muted">预计等 ~${formatMsDuration(item.estimatedWaitMs)}</span>` : ''}
            <span class="tag tag-prio">P${item.priority}</span>
          </div>
        </div>
      `).join('')
    : '';

  const testRunningHtml = runningTests.length > 0
    ? runningTests.map(run => `
        <div class="queue-entry" data-pop-task="${run.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${run.taskId}</span> <strong>${esc(run.taskTitle)}</strong></span>
          </div>
          ${renderCardTestProgress(run, 'Running', false)}
        </div>
      `).join('')
    : '<div class="empty-col" style="padding:10px;">当前无运行中的托管测试</div>';

  const testQueuedHtml = queuedTests.length > 0
    ? queuedTests.map(run => `
        <div class="queue-entry" data-pop-task="${run.taskId}">
          <div class="queue-entry-head">
            <span><strong>第 ${run.queuePosition} 位</strong> <span class="task-key task-key-sm">#${run.taskId}</span> ${esc(run.taskTitle)}</span>
            <span class="test-progress-meta">${run.estimatedRemainingMs ? `约等 ~${formatMsDuration(run.estimatedRemainingMs)}` : esc(run.verifyPreset)}</span>
          </div>
        </div>
      `).join('')
    : '';

  const pausedBanner = isQueuesPaused && !isHibernated
    ? `<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>⏸ 合并与测试队列已暂停，排队中的合并与托管测试暂不拉取执行</span>
         <button type="button" class="btn btn-sm btn-primary" id="popResumeQueuesBtn">▶ 恢复队列</button>
       </div>`
    : '';

  const lockBanner = mergeQueue?.mergeLockTaskId
    ? `<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>🔒 工单 <strong>#${mergeQueue.mergeLockTaskId}</strong> 正在修复合并冲突，已暂停拉取其他工单合入</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">手动解锁</button>
       </div>`
    : '';

  const activeDiagnostics = (testQueue?.diagnostics || []).filter(
    d => d.severity === 'Warning' || d.severity === 'Error'
  );
  const diagBanner = activeDiagnostics.length > 0
    ? `<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>⚠ 检测到 ${activeDiagnostics.length} 项测试效能告警：${esc(activeDiagnostics[0].title)}</span>
         ${callbacks.onOpenTestProfilerModal ? '<button type="button" class="btn btn-xs" id="popBannerProfilerBtn">查看画像</button>' : ''}
       </div>`
    : '';

  panel.innerHTML = `
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">🔀 合并与测试队列实况</h3>
      <div class="action-bar" style="gap:6px;">
        <span class="text-muted">共享并发上限 ${runningTests.length}/${maxTests}</span>
        <button type="button" class="btn btn-xs ${isQueuesPaused ? 'btn-primary' : ''}" id="popToggleQueuesPausedBtn" ${isHibernated ? 'disabled' : ''}>${isQueuesPaused ? '▶ 恢复队列' : '⏸ 暂停队列'}</button>
        ${callbacks.onOpenTestProfilerModal ? '<button type="button" class="btn btn-xs" id="popOpenProfilerBtn">🧪 测试画像</button>' : ''}
      </div>
    </div>
    ${pausedBanner}
    ${lockBanner}
    ${diagBanner}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>串行合并流水线</span>
          <span class="column-count">${(activeMerge ? 1 : 0) + queuedMerges.length}</span>
        </div>
        ${mergeActiveHtml}
        ${mergeQueuedHtml ? `<div class="text-muted" style="margin-top:4px;">等待顺位（${queuedMerges.length}）</div>${mergeQueuedHtml}` : ''}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>托管测试并发槽</span>
          <span class="column-count">${runningTests.length}/${maxTests} · 队 ${queuedTests.length}</span>
        </div>
        ${testRunningHtml}
        ${testQueuedHtml ? `<div class="text-muted" style="margin-top:4px;">排队名单（${queuedTests.length}）</div>${testQueuedHtml}` : ''}
      </div>
    </div>
  `;

  panel.querySelectorAll<HTMLElement>('[data-pop-task]').forEach(el => {
    el.onclick = () => {
      panel.classList.add('hidden');
      callbacks.onSelectTask(Number(el.dataset.popTask));
    };
  });

  const toggleQueuesBtn = panel.querySelector<HTMLButtonElement>('#popToggleQueuesPausedBtn');
  if (toggleQueuesBtn && !isHibernated) {
    toggleQueuesBtn.onclick = () => {
      void callbacks.onUpdateRuntime(undefined, undefined, undefined, undefined, undefined, !isQueuesPaused);
    };
  }

  const resumeQueuesBtn = panel.querySelector<HTMLButtonElement>('#popResumeQueuesBtn');
  if (resumeQueuesBtn) {
    resumeQueuesBtn.onclick = () => {
      void callbacks.onUpdateRuntime(undefined, undefined, undefined, undefined, undefined, false);
    };
  }

  const unlockBtn = panel.querySelector<HTMLButtonElement>('#popUnlockMergeBtn');
  if (unlockBtn && mergeQueue?.mergeLockTaskId) {
    const lockedId = mergeQueue.mergeLockTaskId;
    unlockBtn.onclick = () => {
      void (async () => {
        const ok = await confirmAction(
          `确定手动解除工单 #${lockedId} 的合并独占锁吗？`,
          '解除合并独占锁',
          '确认解除'
        );
        if (!ok) return;
        void callbacks.onUpdateRuntime(undefined, undefined, undefined, undefined, true);
      })();
    };
  }

  for (const id of ['popOpenProfilerBtn', 'popBannerProfilerBtn']) {
    const profBtn = panel.querySelector<HTMLButtonElement>(`#${id}`);
    if (profBtn && callbacks.onOpenTestProfilerModal) {
      profBtn.onclick = () => {
        panel.classList.add('hidden');
        callbacks.onOpenTestProfilerModal?.();
      };
    }
  }
}

export function renderResourcePopoverContent(
  panel: HTMLElement,
  boardState: BoardPayload,
  callbacks: PopoverCallbacks
): void {
  const activeEl = document.activeElement as HTMLElement | null;
  if (activeEl && panel.contains(activeEl) && activeEl.closest('#resAntigravityForm')) {
    return;
  }

  const { snapshot, adapters, testQueue } = boardState;
  const hasRepo = boardState.hasActiveRepository !== false && Boolean(snapshot);
  const maxConc = snapshot?.maxConcurrency ?? 8;
  const testMax = testQueue?.maxConcurrentTestRuns ?? snapshot?.maxConcurrentTestRuns ?? 1;
  const totalCores = Math.max(1, snapshot?.totalLogicalProcessors ?? 16);
  const configuredCores = snapshot?.testMaxCpuCores ?? 0;
  const coresLabel = configuredCores > 0 && configuredCores < totalCores ? `${configuredCores}/${totalCores}` : `不限(${totalCores})`;
  const antigravity = (adapters || []).find(a => a.name === 'antigravity');
  const connectOpen = panel.dataset.antigravityConnectOpen === '1';
  const syncScriptPath = resolveAntigravitySyncScriptPath(boardState);
  const syncTerminalCmd = buildAntigravityTerminalCommand(syncScriptPath);
  const syncChatPrompt = buildAntigravityChatPrompt(syncScriptPath);
  const effectiveDefaultAdapter = boardState.userConfig?.effectiveDefaultAdapter || boardState.config?.defaultAdapter || '';

  const allAdaptersHtml = renderAllAdaptersSection(adapters, effectiveDefaultAdapter, connectOpen);

  const repoControlsHtml = hasRepo && snapshot
    ? `
      <div class="resource-row">
        <div>
          <div style="font-size:12px;font-weight:600;">AI 会话运行槽上限</div>
          <div class="text-muted">当前占槽 ${snapshot.activeSlotCount} 个</div>
        </div>
        <div class="stepper">
          <button type="button" class="btn btn-sm" id="resDecConc">-</button>
          <span class="stepper-val">${maxConc}</span>
          <button type="button" class="btn btn-sm" id="resIncConc">+</button>
        </div>
      </div>
      <div class="resource-row">
        <div>
          <div style="font-size:12px;font-weight:600;">测试 / 合并验证并发</div>
          <div class="text-muted">运行中 ${testQueue?.activeCount ?? 0} · 排队 ${testQueue?.queuedCount ?? 0}</div>
        </div>
        <div class="stepper">
          <button type="button" class="btn btn-sm" id="resDecTest">-</button>
          <span class="stepper-val">${testMax}</span>
          <button type="button" class="btn btn-sm" id="resIncTest">+</button>
        </div>
      </div>
      <div class="resource-row">
        <div>
          <div style="font-size:12px;font-weight:600;">后台验证 CPU 核数上限</div>
          <div class="text-muted">下一步构建/测试立即生效</div>
        </div>
        <div class="stepper">
          <button type="button" class="btn btn-sm" id="resDecCores">-</button>
          <span class="stepper-val">${coresLabel}</span>
          <button type="button" class="btn btn-sm" id="resIncCores">+</button>
        </div>
      </div>
    `
    : '<div class="text-muted" style="font-size:11.5px;padding:4px 0 8px;">当前未选择 Git 仓库，添加或新建仓库后可调节该仓库的运行槽与验证并发。</div>';

  panel.innerHTML = `
    <div class="section-head" style="margin-bottom:8px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">⚙ 并发与运行环境</h3>
      <span class="text-muted">${hasRepo && snapshot ? `${esc(snapshot.repositoryName)} (${esc(snapshot.baseBranch)})` : '无仓库模式'}</span>
    </div>
    ${repoControlsHtml}
    ${renderResourcePerformanceSection(boardState)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">执行环境（Harness）</span>
        ${effectiveDefaultAdapter ? `<span class="text-muted" style="font-size:11px;">默认：${esc(effectiveDefaultAdapter)}</span>` : ''}
      </div>
      ${allAdaptersHtml}
      ${antigravity ? `
      <div id="resAntigravityForm" class="${connectOpen ? '' : 'hidden'}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity 连接配置（可选）</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${esc(syncChatPrompt)}">复制对话指令</button>
            <button type="button" class="btn btn-xs" id="resCopySyncCmdBtn" title="${esc(syncTerminalCmd)}">复制脚本命令</button>
          </div>
        </div>
        <div class="text-muted" style="font-size:11px;margin-bottom:6px;line-height:1.45;">
          仅当使用 Antigravity 时需要配置：可复制对话指令到 Antigravity 对话中同步，或手动填入地址与令牌：
        </div>
        <div style="font-size:10px;padding:4px 6px;margin-bottom:6px;border-radius:4px;background:var(--surface-inset);border:1px solid var(--border-subtle);word-break:break-all;user-select:all;font-family:var(--font-mono, monospace);" title="同步脚本绝对路径">
          ${esc(syncScriptPath)}
        </div>
        <div style="display:flex;flex-direction:column;gap:5px;">
          <input type="text" class="input input-sm" id="resAgAddress" placeholder="服务地址，例如 localhost:1653" style="width:100%;font-size:11px;padding:4px 6px;" />
          <input type="password" class="input input-sm" id="resAgToken" placeholder="CSRF 令牌（ANTIGRAVITY_CSRF_TOKEN）" style="width:100%;font-size:11px;padding:4px 6px;" />
          <div style="display:flex;gap:5px;align-items:center;">
            <input type="text" class="input input-sm" id="resAgProjectId" placeholder="项目 ID（可选）" style="flex:1;font-size:11px;padding:4px 6px;" />
            <button type="button" class="btn btn-sm btn-primary" id="resAgSubmitBtn">连接</button>
          </div>
        </div>
      </div>
      ` : ''}
    </div>
  `;

  const decConcBtn = panel.querySelector<HTMLButtonElement>('#resDecConc');
  if (decConcBtn) {
    decConcBtn.onclick = () => { void callbacks.onUpdateRuntime(undefined, Math.max(1, maxConc - 1)); };
  }
  const incConcBtn = panel.querySelector<HTMLButtonElement>('#resIncConc');
  if (incConcBtn) {
    incConcBtn.onclick = () => { void callbacks.onUpdateRuntime(undefined, Math.min(32, maxConc + 1)); };
  }
  const decTestBtn = panel.querySelector<HTMLButtonElement>('#resDecTest');
  if (decTestBtn) {
    decTestBtn.onclick = () => { void callbacks.onUpdateRuntime(undefined, undefined, Math.max(1, testMax - 1)); };
  }
  const incTestBtn = panel.querySelector<HTMLButtonElement>('#resIncTest');
  if (incTestBtn) {
    incTestBtn.onclick = () => { void callbacks.onUpdateRuntime(undefined, undefined, Math.min(16, testMax + 1)); };
  }
  const decCoresBtn = panel.querySelector<HTMLButtonElement>('#resDecCores');
  if (decCoresBtn) {
    decCoresBtn.onclick = () => {
      if (totalCores <= 1) return;
      const next = configuredCores <= 0 || configuredCores >= totalCores ? totalCores - 1 : Math.max(1, configuredCores - 1);
      void callbacks.onUpdateRuntime(undefined, undefined, undefined, next);
    };
  }
  const incCoresBtn = panel.querySelector<HTMLButtonElement>('#resIncCores');
  if (incCoresBtn) {
    incCoresBtn.onclick = () => {
      if (configuredCores <= 0 || configuredCores >= totalCores) return;
      const next = configuredCores + 1 >= totalCores ? 0 : configuredCores + 1;
      void callbacks.onUpdateRuntime(undefined, undefined, undefined, next);
    };
  }

  panel.querySelector<HTMLButtonElement>('#resOpenPerfPlanBtn')?.addEventListener('click', () => {
    callbacks.onOpenPerformancePlanModal?.();
  });
  panel.querySelectorAll<HTMLButtonElement>('.res-quick-preset-btn').forEach(btn => {
    btn.onclick = () => {
      const id = btn.dataset.presetId || '';
      if (!id || !callbacks.onApplyPerformancePreset) return;
      btn.disabled = true;
      void callbacks.onApplyPerformancePreset(id).finally(() => {
        btn.disabled = false;
      });
    };
  });

  const probeBtn = panel.querySelector<HTMLButtonElement>('#resProbeAntigravityBtn');
  if (probeBtn) {
    probeBtn.onclick = () => {
      if (!callbacks.onProbeAntigravity) return;
      probeBtn.disabled = true;
      probeBtn.textContent = '检测中...';
      void callbacks.onProbeAntigravity().finally(() => {
        probeBtn.disabled = false;
        probeBtn.textContent = '重连检测';
      });
    };
  }

  const toggleBtn = panel.querySelector<HTMLButtonElement>('#resToggleConnectBtn');
  const formEl = panel.querySelector<HTMLElement>('#resAntigravityForm');
  if (toggleBtn && formEl) {
    toggleBtn.onclick = () => {
      const nextOpen = formEl.classList.contains('hidden');
      panel.dataset.antigravityConnectOpen = nextOpen ? '1' : '0';
      formEl.classList.toggle('hidden', !nextOpen);
      toggleBtn.textContent = nextOpen ? '收起配置' : '连接配置';
    };
  }

  const copyChatPromptBtn = panel.querySelector<HTMLButtonElement>('#resCopyChatPromptBtn');
  if (copyChatPromptBtn) {
    copyChatPromptBtn.onclick = () => {
      void navigator.clipboard?.writeText(syncChatPrompt).then(() => {
        callbacks.onShowToast?.('已复制对话指令（含绝对路径），请粘贴发送到任意 Antigravity 对话执行');
      }).catch(() => {
        callbacks.onShowToast?.(`请复制发送到 Antigravity 对话：${syncChatPrompt}`);
      });
    };
  }

  const copyBtn = panel.querySelector<HTMLButtonElement>('#resCopySyncCmdBtn');
  if (copyBtn) {
    copyBtn.onclick = () => {
      void navigator.clipboard?.writeText(syncTerminalCmd).then(() => {
        callbacks.onShowToast?.('已复制脚本命令（含绝对路径），需在具备 Antigravity 环境变量的会话终端执行');
      }).catch(() => {
        callbacks.onShowToast?.(`请手动执行：${syncTerminalCmd}`);
      });
    };
  }

  const submitBtn = panel.querySelector<HTMLButtonElement>('#resAgSubmitBtn');
  if (submitBtn) {
    submitBtn.onclick = () => {
      if (!callbacks.onConnectAntigravity) return;
      const addr = panel.querySelector<HTMLInputElement>('#resAgAddress')?.value.trim() ?? '';
      const token = panel.querySelector<HTMLInputElement>('#resAgToken')?.value.trim() ?? '';
      const projectId = panel.querySelector<HTMLInputElement>('#resAgProjectId')?.value.trim() ?? '';
      if (!addr || !token) {
        callbacks.onShowToast?.('请填写服务地址和 CSRF 令牌');
        return;
      }
      submitBtn.disabled = true;
      submitBtn.textContent = '连接中...';
      void callbacks.onConnectAntigravity({
        lsAddress: addr,
        csrfToken: token,
        projectId: projectId || undefined
      }).then((res) => {
        if (res?.connected) {
          panel.dataset.antigravityConnectOpen = '0';
        }
      }).finally(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = '连接';
      });
    };
  }

  bindAdapterStatusActions(panel, callbacks);
}

function renderResourcePerformanceSection(boardState: BoardPayload): string {
  const perf = boardState.performancePlan;
  if (!perf) return '';
  const cpuText = perf.currentMaxCpuPerformancePercent !== null && perf.currentMaxCpuPerformancePercent !== undefined
    ? `${perf.currentMaxCpuPerformancePercent}%`
    : (perf.cpuControlSupported ? '未知' : '不支持');
  const nextText = perf.nextTrigger
    ? `下次：${perf.nextTrigger.displayText} → ${perf.nextTrigger.presetName}`
    : (perf.enabled ? '暂无待触发规则' : '自动计划已停用');

  const presetBtns = (perf.presets || []).slice(0, 6).map(p => {
    const isActive = perf.activePresetId === p.id;
    return `<button type="button" class="btn btn-xs ${isActive ? 'btn-primary' : ''} res-quick-preset-btn" data-preset-id="${esc(p.id)}" title="${esc(p.description || p.name)}">${esc(p.name)}</button>`;
  }).join('');

  return `
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px;">
        <div>
          <div style="font-size:12px;font-weight:600;">性能计划 · 最大 CPU ${esc(cpuText)}</div>
          <div class="text-muted" style="font-size:11px;">${esc(nextText)}</div>
        </div>
        <button type="button" class="btn btn-sm" id="resOpenPerfPlanBtn">⚙ 管理计划</button>
      </div>
      ${presetBtns ? `<div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px;">${presetBtns}</div>` : ''}
    </div>
  `;
}
