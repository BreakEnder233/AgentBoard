import type { BoardPayload } from '../types';
import { confirmAction, esc, formatMsDuration } from '../utils';
import { renderCardMergeProgress, renderCardTestProgress } from './testProgressBar';

export interface PopoverCallbacks {
  onSelectTask: (taskId: number) => void;
  onUpdateRuntime: (
    dispatchPaused?: boolean,
    maxConcurrency?: number,
    maxConcurrentTestRuns?: number,
    testMaxCpuCores?: number,
    clearMergeLock?: boolean
  ) => Promise<void>;
}

/**
 * 定位悬浮浮层，确保在窄屏侧边栏中也不会超出视口边界。
 */
export function positionPopover(panel: HTMLElement, anchor: HTMLElement): void {
  const rect = anchor.getBoundingClientRect();
  panel.style.top = `${Math.round(rect.bottom + 6)}px`;
  panel.style.left = 'auto';
  panel.style.right = '12px';

  // 先显示再测量宽度做精细对齐
  const panelWidth = panel.offsetWidth || 320;
  const preferredLeft = rect.right - panelWidth;
  if (preferredLeft >= 10 && preferredLeft + panelWidth <= window.innerWidth - 10) {
    panel.style.left = `${Math.round(preferredLeft)}px`;
    panel.style.right = 'auto';
  } else {
    panel.style.left = 'auto';
    panel.style.right = '10px';
  }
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
  const maxTests = testQueue?.maxConcurrentTestRuns ?? boardState.snapshot.maxConcurrentTestRuns ?? 1;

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

  const lockBanner = mergeQueue?.mergeLockTaskId
    ? `<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>🔒 工单 <strong>#${mergeQueue.mergeLockTaskId}</strong> 正在修复合并冲突，已暂停拉取其他工单合入</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">手动解锁</button>
       </div>`
    : '';

  panel.innerHTML = `
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">🔀 合并与测试队列实况</h3>
      <span class="text-muted">共享并发上限 ${runningTests.length}/${maxTests}</span>
    </div>
    ${lockBanner}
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
}

export function renderResourcePopoverContent(
  panel: HTMLElement,
  boardState: BoardPayload,
  callbacks: PopoverCallbacks
): void {
  const { snapshot, adapters, testQueue } = boardState;
  const maxConc = snapshot.maxConcurrency;
  const testMax = testQueue?.maxConcurrentTestRuns ?? snapshot.maxConcurrentTestRuns ?? 1;
  const totalCores = Math.max(1, snapshot.totalLogicalProcessors ?? 16);
  const configuredCores = snapshot.testMaxCpuCores ?? 0;
  const coresLabel = configuredCores > 0 && configuredCores < totalCores ? `${configuredCores}/${totalCores}` : `不限(${totalCores})`;

  const adaptersHtml = adapters.map(a => `
    <span class="tag ${a.isAvailable ? 'tag-hash' : 'tag-warn'}" title="${esc(a.statusSummary)}">
      ${esc(a.name)}: ${a.isAvailable ? '就绪' : '未连'}
    </span>
  `).join('');

  panel.innerHTML = `
    <div class="section-head" style="margin-bottom:8px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">⚙ 并发与资源控制</h3>
      <span class="text-muted">${esc(snapshot.repositoryName)} (${esc(snapshot.baseBranch)})</span>
    </div>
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
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div class="text-muted" style="margin-bottom:5px;">运行环境状态</div>
      <div class="card-meta">${adaptersHtml}</div>
    </div>
  `;

  panel.querySelector<HTMLButtonElement>('#resDecConc')!.onclick = () => {
    void callbacks.onUpdateRuntime(undefined, Math.max(1, maxConc - 1));
  };
  panel.querySelector<HTMLButtonElement>('#resIncConc')!.onclick = () => {
    void callbacks.onUpdateRuntime(undefined, Math.min(32, maxConc + 1));
  };
  panel.querySelector<HTMLButtonElement>('#resDecTest')!.onclick = () => {
    void callbacks.onUpdateRuntime(undefined, undefined, Math.max(1, testMax - 1));
  };
  panel.querySelector<HTMLButtonElement>('#resIncTest')!.onclick = () => {
    void callbacks.onUpdateRuntime(undefined, undefined, Math.min(16, testMax + 1));
  };
  panel.querySelector<HTMLButtonElement>('#resDecCores')!.onclick = () => {
    if (totalCores <= 1) return;
    const next = configuredCores <= 0 || configuredCores >= totalCores ? totalCores - 1 : Math.max(1, configuredCores - 1);
    void callbacks.onUpdateRuntime(undefined, undefined, undefined, next);
  };
  panel.querySelector<HTMLButtonElement>('#resIncCores')!.onclick = () => {
    if (configuredCores <= 0 || configuredCores >= totalCores) return;
    const next = configuredCores + 1 >= totalCores ? 0 : configuredCores + 1;
    void callbacks.onUpdateRuntime(undefined, undefined, undefined, next);
  };
}
