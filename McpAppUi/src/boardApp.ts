import { renderDetailDrawer } from './components/detailDrawer';
import { createMaintenanceModal } from './components/maintenanceModal';
import { createScheduleModal } from './components/scheduleModal';
import { createTagManagerModal } from './components/tagManagerModal';
import { createTaskModal } from './components/taskModal';
import type { BoardTransport } from './transport';
import type { BoardPayload, FilterState, TimelineReport } from './types';
import { buildFilterParams, buildFlatTagTree, esc, showToast } from './utils';
import { renderBoardView } from './views/boardView';
import { renderTimelineView } from './views/timelineView';
import { renderTreeView } from './views/treeView';

type ActiveView = 'board' | 'timeline' | 'tree';

export function mountBoardApp(transport: BoardTransport): void {
  let boardState: BoardPayload | null = null;
  let timelineReport: TimelineReport | null = null;
  let selectedTaskId: number | null = null;
  let activeView: ActiveView = 'board';
  let activeMobileTab = 'all';
  let refreshInFlight = false;
  let searchDebounceTimer: number | undefined;

  const filterState: FilterState = {
    timePreset: 'all',
    customFrom: '',
    customTo: '',
    filterTerminalOnly: true,
    search: '',
    selectedTagId: null,
    includeChildTags: true,
    includeArchived: false
  };

  const mainEl = document.getElementById('mainContent')!;
  const filterTabsEl = document.getElementById('filterTabs')!;
  const scheduleWarningBarEl = document.getElementById('scheduleWarningBar')!;
  const scheduleManagerBtn = document.getElementById('scheduleManagerBtn')!;
  const filterTimePreset = document.getElementById('filterTimePreset') as HTMLSelectElement;
  const customTimeWrap = document.getElementById('customTimeWrap')!;
  const filterCustomFrom = document.getElementById('filterCustomFrom') as HTMLInputElement;
  const filterCustomTo = document.getElementById('filterCustomTo') as HTMLInputElement;
  const filterTerminalOnly = document.getElementById('filterTerminalOnly') as HTMLInputElement;
  const filterTagSelect = document.getElementById('filterTagSelect') as HTMLSelectElement;
  const filterIncludeChildTags = document.getElementById('filterIncludeChildTags') as HTMLInputElement;
  const filterIncludeArchived = document.getElementById('filterIncludeArchived') as HTMLInputElement;
  const filterSearch = document.getElementById('filterSearch') as HTMLInputElement;
  const filterCountBadge = document.getElementById('filterCountBadge')!;

  const taskModal = createTaskModal(transport, async () => {
    await refreshAll(false);
  });

  const tagManager = createTagManagerModal(transport, async () => {
    await refreshAll(false);
  });

  const maintenanceModal = createMaintenanceModal(transport, async () => {
    await refreshAll(false);
  });

  const scheduleModal = createScheduleModal(
    transport,
    async () => {
      await refreshAll(false);
    },
    (taskId) => {
      void openDetail(taskId, false);
    }
  );

  function renderErrorState(title: string, detail: string): void {
    if (boardState) {
      showToast(`${title}：${detail}`);
      return;
    }
    mainEl.className = 'timeline-page';
    mainEl.innerHTML = `
      <div style="padding:28px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${esc(title)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${esc(detail)}</div>
        <button id="retryBootBtn" class="btn btn-primary">立即重试</button>
      </div>
    `;
    const btn = document.getElementById('retryBootBtn');
    if (btn) btn.onclick = () => { void refreshAll(false); };
  }

  function renderHeader(): void {
    if (!boardState) return;
    const { snapshot, adapters } = boardState;

    document.getElementById('repoBadge')!.textContent = `${snapshot.repositoryName} (${snapshot.baseBranch})`;
    document.getElementById('slotBadge')!.textContent = `运行槽 ${snapshot.activeSlotCount} / ${snapshot.maxConcurrency}`;
    const testQueue = boardState.testQueue;
    const testMax = testQueue?.maxConcurrentTestRuns ?? snapshot.maxConcurrentTestRuns ?? 1;
    const testActive = testQueue?.activeCount ?? 0;
    const testQueued = testQueue?.queuedCount ?? 0;
    const testBadgeEl = document.getElementById('testSlotBadge')!;
    testBadgeEl.textContent = testQueued > 0
      ? `测试/合并 ${testActive}/${testMax} · 排队 ${testQueued}`
      : `测试/合并 ${testActive}/${testMax}`;
    if (testQueue) {
      const runningText = testQueue.running
        .map(r => {
          const stepPart = (r.totalStepCount || 0) > 0
            ? ` ${r.currentStepIndex || (r.completedStepCount || 0) + 1}/${r.totalStepCount}`
            : '';
          const cmdPart = r.currentStepCommand ? `: ${r.currentStepCommand}` : '';
          return `#${r.taskId}(${r.kind}${stepPart}${cmdPart})`;
        })
        .join('\n  ') || '无';
      const queuedText = testQueue.queued
        .map(q => `#${q.taskId}(${q.kind}, 第${q.queuePosition}位)`)
        .join(', ') || '无';
      testBadgeEl.title = `托管测试与合并验证共享并发上限：${testMax}\n运行中：\n  ${runningText}\n排队中：${queuedText}`;
    }

    const totalCores = Math.max(1, snapshot.totalLogicalProcessors ?? 16);
    const configuredCores = snapshot.testMaxCpuCores ?? 0;
    const cpuBadgeEl = document.getElementById('cpuCoresBadge')!;
    if (configuredCores > 0 && configuredCores < totalCores) {
      cpuBadgeEl.textContent = `测试核数 ${configuredCores}/${totalCores}`;
      cpuBadgeEl.title = `后台测试与合并验证限制最多使用 ${configuredCores}/${totalCores} 个逻辑核（下一构建/测试步骤立即生效；点 + 调至满核即不限）`;
    } else {
      cpuBadgeEl.textContent = `测试核数 不限(${totalCores})`;
      cpuBadgeEl.title = `当前未限制后台测试与合并验证的逻辑核数（共 ${totalCores} 逻辑核；点 - 可限核降温降噪）`;
    }

    const mergeLockEl = document.getElementById('mergeLockBadge')!;
    if (snapshot.mergeLockTaskId) {
      mergeLockEl.classList.remove('hidden');
      mergeLockEl.textContent = `🔒 合并独占 #${snapshot.mergeLockTaskId}`;
      mergeLockEl.title = `工单 #${snapshot.mergeLockTaskId} 遇到合并冲突正在修复，已暂停拉取其他工单合入，直至其合入成功或转为需介入；点击可手动解锁`;
    } else {
      mergeLockEl.classList.add('hidden');
    }
    document.getElementById('adapterBadges')!.innerHTML = adapters
      .map(a => `<span class="pill ${a.isAvailable ? 'pill-ok' : 'pill-warn'}" title="${esc(a.statusSummary)}">${esc(a.name)}: ${a.isAvailable ? '就绪' : '未连'}</span>`)
      .join('');

    const pauseBtn = document.getElementById('pauseDispatchBtn')!;
    pauseBtn.textContent = snapshot.dispatchPaused ? '▶ 恢复派发' : '⏸ 暂停派发';
    pauseBtn.className = snapshot.dispatchPaused ? 'btn btn-warn btn-sm' : 'btn btn-sm';

    const schedules = snapshot.scheduledTasks || [];
    const warningSchedules = schedules.filter(s => s.hasOverlapWarning);
    if (warningSchedules.length > 0) {
      scheduleManagerBtn.textContent = `⏱ 定时任务 ⚠ ${warningSchedules.length}`;
      scheduleManagerBtn.className = 'btn btn-danger btn-sm';
    } else {
      const enabledCount = schedules.filter(s => s.enabled).length;
      scheduleManagerBtn.textContent = enabledCount > 0 ? `⏱ 定时任务 (${enabledCount})` : '⏱ 定时任务';
      scheduleManagerBtn.className = 'btn btn-sm';
    }
    renderScheduleWarningBar(warningSchedules);

    // 更新筛选条中的标签下拉选项（保留当前选中值）
    const flatTags = buildFlatTagTree(snapshot.tags || []);
    const currentSelected = filterState.selectedTagId !== null ? String(filterState.selectedTagId) : '';
    filterTagSelect.innerHTML = [
      '<option value="">全部类型标签</option>',
      ...flatTags.map(n => `<option value="${n.tag.id}">${'　'.repeat(n.depth)}${esc(n.tag.name)}</option>`)
    ].join('');
    filterTagSelect.value = currentSelected;

    filterCountBadge.textContent = `显示 ${snapshot.tasks.length} / 共 ${snapshot.totalTaskCount} 条`;

    // 视图按钮高亮
    document.getElementById('viewBoardBtn')!.classList.toggle('active', activeView === 'board');
    document.getElementById('viewTimelineBtn')!.classList.toggle('active', activeView === 'timeline');
    document.getElementById('viewTreeBtn')!.classList.toggle('active', activeView === 'tree');
  }

  function renderMainView(): void {
    if (!boardState) return;
    renderHeader();

    if (activeView === 'board') {
      filterTabsEl.classList.remove('force-hidden');
      renderBoardView(mainEl, filterTabsEl, boardState, activeMobileTab, {
        onSelectTask: (id) => { void openDetail(id, false); },
        onForceWake: (id) => {
          void (async () => {
            try {
              await transport.forceWake(id, '用户从看板卡片点击强制唤醒');
              showToast(`工单 #${id} 已强制唤醒`);
              await refreshAll(false);
            } catch (err) {
              showToast(`强制唤醒失败：${(err as Error).message}`);
            }
          })();
        },
        onArchiveTask: (id, archived) => {
          void (async () => {
            try {
              const res = await transport.archiveTask(id, archived);
              showToast(res.message || (archived ? `工单 #${id} 已归档` : `工单 #${id} 已取消归档`));
              if (archived && selectedTaskId === id) {
                selectedTaskId = null;
                document.getElementById('detailDrawer')!.classList.add('hidden');
              }
              await refreshAll(false);
            } catch (err) {
              showToast(`归档操作失败：${(err as Error).message}`);
            }
          })();
        },
        onMobileTabChange: (tab) => {
          activeMobileTab = tab;
          renderMainView();
        }
      });
    } else if (activeView === 'timeline') {
      filterTabsEl.classList.add('force-hidden');
      if (timelineReport) {
        renderTimelineView(mainEl, timelineReport, boardState.snapshot.tags || [], (id) => { void openDetail(id, false); });
      } else {
        mainEl.className = 'timeline-page';
        mainEl.innerHTML = '<div class="empty-col" style="padding:28px;text-align:center;">正在加载时间与并行度分析...</div>';
      }
    } else {
      filterTabsEl.classList.add('force-hidden');
      renderTreeView(
        mainEl,
        boardState,
        (id) => { void openDetail(id, false); },
        (parentId) => { if (boardState) taskModal.openCreate(boardState, parentId); }
      );
    }

    tagManager.refresh(boardState);
    maintenanceModal.refresh(boardState);
    scheduleModal.refresh(boardState);
  }

  function renderScheduleWarningBar(warningSchedules: NonNullable<BoardPayload['snapshot']['scheduledTasks']>): void {
    if (warningSchedules.length === 0) {
      scheduleWarningBarEl.classList.add('hidden');
      scheduleWarningBarEl.innerHTML = '';
      return;
    }

    scheduleWarningBarEl.classList.remove('hidden');
    scheduleWarningBarEl.innerHTML = warningSchedules.map(sch => `
      <div class="schedule-warning-item">
        <span><strong>⚠ 定时任务警告：</strong>${esc(sch.overlapWarningMessage || `定时任务「${sch.name}」的上次工单尚未完成，已阻止创建新工单。`)}</span>
        <div class="action-bar">
          ${sch.lastTaskId ? `<button type="button" class="btn btn-sm" data-warn-jump-task="${sch.lastTaskId}">查看工单 #${sch.lastTaskId}</button>` : ''}
          <button type="button" class="btn btn-sm" data-warn-open-sch="1">管理定时任务</button>
          <button type="button" class="btn btn-sm" data-warn-clear-sch="${sch.id}">消除警告</button>
        </div>
      </div>
    `).join('');

    scheduleWarningBarEl.querySelectorAll<HTMLButtonElement>('[data-warn-jump-task]').forEach(btn => {
      btn.onclick = () => { void openDetail(Number(btn.dataset.warnJumpTask), false); };
    });
    scheduleWarningBarEl.querySelectorAll<HTMLButtonElement>('[data-warn-open-sch]').forEach(btn => {
      btn.onclick = () => { if (boardState) scheduleModal.open(boardState); };
    });
    scheduleWarningBarEl.querySelectorAll<HTMLButtonElement>('[data-warn-clear-sch]').forEach(btn => {
      btn.onclick = () => {
        const id = Number(btn.dataset.warnClearSch);
        void (async () => {
          try {
            await transport.clearScheduleWarning(id);
            showToast('定时任务警告已消除');
            await refreshAll(false);
          } catch (err) {
            showToast(`消除警告失败：${(err as Error).message}`);
          }
        })();
      };
    });
  }

  async function openDetail(taskId: number, silent: boolean): Promise<void> {
    try {
      selectedTaskId = taskId;
      const payload = await transport.getTask(taskId);
      renderDetailDrawer(payload, transport, {
        onRefresh: () => refreshAll(true),
        onSelectTask: (nextId) => { void openDetail(nextId, false); },
        onEditTask: (task) => { if (boardState) taskModal.openEdit(boardState, task); },
        onCreateSubtask: (parentId) => { if (boardState) taskModal.openCreate(boardState, parentId); },
        onCloseDrawer: () => {
          selectedTaskId = null;
          document.getElementById('detailDrawer')!.classList.add('hidden');
        }
      }, boardState?.snapshot.scheduledTasks || []);
    } catch (err) {
      if (!silent) showToast(`读取详情失败：${(err as Error).message}`);
    }
  }

  async function refreshAll(silent = false): Promise<void> {
    if (refreshInFlight) return;
    refreshInFlight = true;
    try {
      const params = buildFilterParams(filterState);
      boardState = await transport.getSnapshot(params);
      if (activeView === 'timeline') {
        timelineReport = await transport.getTimeline(params);
      }
      renderMainView();
      if (selectedTaskId !== null) {
        await openDetail(selectedTaskId, true);
      }
    } catch (err) {
      const msg = (err as Error).message || String(err);
      if (!boardState) {
        renderErrorState('暂时无法读取 AgentBoard 数据（将自动重试）', msg);
      } else if (!silent) {
        showToast(`刷新失败：${msg}`);
      }
    } finally {
      refreshInFlight = false;
    }
  }

  // 顶栏交互绑定
  document.getElementById('refreshBtn')!.onclick = () => { void refreshAll(false); };
  document.getElementById('createBtn')!.onclick = () => { if (boardState) taskModal.openCreate(boardState, null); };
  scheduleManagerBtn.onclick = () => { if (boardState) scheduleModal.open(boardState); };
  document.getElementById('tagManagerBtn')!.onclick = () => { if (boardState) tagManager.open(boardState); };
  document.getElementById('maintBtn')!.onclick = () => { if (boardState) maintenanceModal.open(boardState); };
  document.getElementById('attachBtn')!.onclick = () => document.getElementById('attachModal')!.classList.remove('hidden');
  document.getElementById('closeAttachBtn')!.onclick = () => document.getElementById('attachModal')!.classList.add('hidden');
  document.getElementById('cancelAttachBtn')!.onclick = () => document.getElementById('attachModal')!.classList.add('hidden');
  document.getElementById('closeDetailBtn')!.onclick = () => {
    selectedTaskId = null;
    document.getElementById('detailDrawer')!.classList.add('hidden');
  };

  document.getElementById('viewBoardBtn')!.onclick = () => {
    activeView = 'board';
    renderMainView();
  };
  document.getElementById('viewTimelineBtn')!.onclick = () => {
    activeView = 'timeline';
    renderMainView();
    void refreshAll(false);
  };
  document.getElementById('viewTreeBtn')!.onclick = () => {
    activeView = 'tree';
    renderMainView();
  };

  document.getElementById('pauseDispatchBtn')!.onclick = () => {
    if (!boardState) return;
    const nextPaused = !boardState.snapshot.dispatchPaused;
    void (async () => {
      try {
        await transport.updateRuntime(nextPaused, undefined);
        showToast(nextPaused ? '已暂停自动派发新任务' : '已恢复自动派发');
        await refreshAll(false);
      } catch (err) {
        showToast(`切换失败：${(err as Error).message}`);
      }
    })();
  };

  document.getElementById('decConcBtn')!.onclick = () => {
    if (!boardState) return;
    const next = Math.max(1, boardState.snapshot.maxConcurrency - 1);
    void transport.updateRuntime(undefined, next).then(() => refreshAll(false)).catch(e => showToast((e as Error).message));
  };

  document.getElementById('incConcBtn')!.onclick = () => {
    if (!boardState) return;
    const next = Math.min(32, boardState.snapshot.maxConcurrency + 1);
    void transport.updateRuntime(undefined, next).then(() => refreshAll(false)).catch(e => showToast((e as Error).message));
  };

  document.getElementById('decTestConcBtn')!.onclick = () => {
    if (!boardState) return;
    const current = boardState.testQueue?.maxConcurrentTestRuns ?? boardState.snapshot.maxConcurrentTestRuns ?? 1;
    const next = Math.max(1, current - 1);
    void transport.updateRuntime(undefined, undefined, next)
      .then(() => { showToast(`测试/合并并发上限已调整为 ${next}`); return refreshAll(false); })
      .catch(e => showToast((e as Error).message));
  };

  document.getElementById('incTestConcBtn')!.onclick = () => {
    if (!boardState) return;
    const current = boardState.testQueue?.maxConcurrentTestRuns ?? boardState.snapshot.maxConcurrentTestRuns ?? 1;
    const next = Math.min(16, current + 1);
    void transport.updateRuntime(undefined, undefined, next)
      .then(() => { showToast(`测试/合并并发上限已调整为 ${next}`); return refreshAll(false); })
      .catch(e => showToast((e as Error).message));
  };

  document.getElementById('decCpuCoresBtn')!.onclick = () => {
    if (!boardState) return;
    const total = Math.max(1, boardState.snapshot.totalLogicalProcessors ?? 16);
    if (total <= 1) return;
    const current = boardState.snapshot.testMaxCpuCores ?? 0;
    const next = current <= 0 || current >= total ? total - 1 : Math.max(1, current - 1);
    void transport.updateRuntime(undefined, undefined, undefined, next)
      .then(() => { showToast(`后台测试核数已限制为 ${next}/${total} 核（下一步骤生效）`); return refreshAll(false); })
      .catch(e => showToast((e as Error).message));
  };

  document.getElementById('incCpuCoresBtn')!.onclick = () => {
    if (!boardState) return;
    const total = Math.max(1, boardState.snapshot.totalLogicalProcessors ?? 16);
    const current = boardState.snapshot.testMaxCpuCores ?? 0;
    if (current <= 0 || current >= total) {
      showToast(`当前已为不限（全部 ${total} 个逻辑核）`);
      return;
    }
    const next = current + 1 >= total ? 0 : current + 1;
    const label = next === 0 ? `不限（全部 ${total} 核）` : `${next}/${total} 核`;
    void transport.updateRuntime(undefined, undefined, undefined, next)
      .then(() => { showToast(`后台测试核数已调整为 ${label}（下一步骤生效）`); return refreshAll(false); })
      .catch(e => showToast((e as Error).message));
  };

  document.getElementById('mergeLockBadge')!.onclick = () => {
    if (!boardState?.snapshot.mergeLockTaskId) return;
    const lockedId = boardState.snapshot.mergeLockTaskId;
    if (!window.confirm(`确定手动解除工单 #${lockedId} 的合并独占锁，放行其他排队工单合入吗？`)) return;
    void transport.updateRuntime(undefined, undefined, undefined, undefined, true)
      .then(() => { showToast(`已手动解除 #${lockedId} 的合并独占锁`); return refreshAll(false); })
      .catch(e => showToast((e as Error).message));
  };

  // 筛选栏绑定
  filterTimePreset.onchange = () => {
    filterState.timePreset = filterTimePreset.value as FilterState['timePreset'];
    customTimeWrap.classList.toggle('hidden', filterState.timePreset !== 'custom');
    void refreshAll(false);
  };
  filterCustomFrom.onchange = () => {
    filterState.customFrom = filterCustomFrom.value;
    void refreshAll(false);
  };
  filterCustomTo.onchange = () => {
    filterState.customTo = filterCustomTo.value;
    void refreshAll(false);
  };
  filterTerminalOnly.onchange = () => {
    filterState.filterTerminalOnly = filterTerminalOnly.checked;
    void refreshAll(false);
  };
  filterTagSelect.onchange = () => {
    filterState.selectedTagId = filterTagSelect.value ? Number(filterTagSelect.value) : null;
    void refreshAll(false);
  };
  filterIncludeChildTags.onchange = () => {
    filterState.includeChildTags = filterIncludeChildTags.checked;
    void refreshAll(false);
  };
  filterIncludeArchived.onchange = () => {
    filterState.includeArchived = filterIncludeArchived.checked;
    void refreshAll(false);
  };
  filterSearch.oninput = () => {
    filterState.search = filterSearch.value;
    window.clearTimeout(searchDebounceTimer);
    searchDebounceTimer = window.setTimeout(() => { void refreshAll(true); }, 250);
  };
  document.getElementById('clearFilterBtn')!.onclick = () => {
    filterState.timePreset = 'all';
    filterState.customFrom = '';
    filterState.customTo = '';
    filterState.filterTerminalOnly = true;
    filterState.search = '';
    filterState.selectedTagId = null;
    filterState.includeChildTags = true;
    filterState.includeArchived = false;
    filterTimePreset.value = 'all';
    customTimeWrap.classList.add('hidden');
    filterCustomFrom.value = '';
    filterCustomTo.value = '';
    filterTerminalOnly.checked = true;
    filterTagSelect.value = '';
    filterIncludeChildTags.checked = true;
    filterIncludeArchived.checked = false;
    filterSearch.value = '';
    void refreshAll(false);
  };

  // 绑定现有会话弹窗提交
  document.getElementById('attachForm')!.addEventListener('submit', (ev) => {
    ev.preventDefault();
    void (async () => {
      try {
        const created = await transport.attachSession({
          sessionId: (document.getElementById('inAttachSessionId') as HTMLInputElement).value.trim(),
          title: (document.getElementById('inAttachTitle') as HTMLInputElement).value.trim() || undefined,
          description: (document.getElementById('inAttachDesc') as HTMLTextAreaElement).value.trim(),
          autoCompleteOnIdlePush: (document.getElementById('inAttachAutoComplete') as HTMLInputElement).checked
        });
        (document.getElementById('attachForm') as HTMLFormElement).reset();
        (document.getElementById('inAttachAutoComplete') as HTMLInputElement).checked = true;
        document.getElementById('attachModal')!.classList.add('hidden');
        showToast(`已绑定现有会话为工单 #${created.id}`);
        await refreshAll(false);
      } catch (err) {
        showToast(`绑定失败：${(err as Error).message}`);
      }
    })();
  });

  window.addEventListener('error', (ev) => {
    renderErrorState('看板脚本运行异常', ev.message || '未知脚本错误');
  });
  window.addEventListener('unhandledrejection', (ev) => {
    const reason = ev.reason instanceof Error ? ev.reason.message : String(ev.reason ?? '未知异步错误');
    renderErrorState('看板异步请求异常', reason);
  });

  void (async () => {
    try {
      await transport.connect(
        (initialPayload) => {
          boardState = initialPayload;
          renderMainView();
        },
        () => { void refreshAll(true); },
        (statusText) => {
          const sub = document.getElementById('bootSubText');
          if (sub && !boardState) sub.textContent = statusText;
        }
      );

      if (!boardState) {
        await refreshAll(false);
      }
    } catch (err) {
      renderErrorState('连接 AgentBoard 失败', (err as Error).message || String(err));
    }
  })();
}
