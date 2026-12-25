import type { BoardActivityEvent, FollowConnectionState } from '../types';
import { esc, formatShortTime, showToast } from '../utils';
import { svgIcon } from '../utils/icons';

const STORAGE_KEY_ENABLED = 'agentboard.followAgent.enabled';
const FLASH_DURATION_MS = 2400;
const BANNER_AUTO_HIDE_MS = 9000;
const MAX_RECENT_EVENTS = 12;

const AGENT_ACTOR_KINDS = new Set(['agent', 'cli', 'workflow']);
const PURE_MODIFIER_KEYS = new Set([
  'Shift',
  'Control',
  'Alt',
  'Meta',
  'CapsLock',
  'NumLock',
  'ScrollLock',
  'AltGraph'
]);

export interface FollowAgentCallbacks {
  onLocateTask: (taskId: number, targetType?: string) => void;
  onOpenTaskDetail: (taskId: number) => void;
  onRollbackCheckpoint: (taskId: number) => void;
  onReconnect: () => void;
}

export interface FollowAgentController {
  getState(): FollowConnectionState;
  isEnabled(): boolean;
  setEnabled(enabled: boolean): void;
  resume(): void;
  pause(reason?: string): void;
  setConnectionState(state: 'Connecting' | 'Connected' | 'Reconnecting' | 'Disconnected'): void;
  setRepoMeta(meta: { repoName?: string; boardRevision?: number; latestSeq?: number }): void;
  handleActivity(event: BoardActivityEvent): void;
  handleResyncRequired(info: { reason?: string; sinceSeq?: number; oldestBufferedSeq?: number; latestSeq?: number }): void;
  renderPopover(): void;
  destroy(): void;
}

function readStoredEnabled(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY_ENABLED) === '1';
  } catch {
    return false;
  }
}

function writeStoredEnabled(enabled: boolean): void {
  try {
    window.localStorage.setItem(STORAGE_KEY_ENABLED, enabled ? '1' : '0');
  } catch {
    // ignore restricted storage
  }
}

function isInsideFollowControl(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return Boolean(
    target.closest('[data-follow-control]')
    || target.closest('#followAgentBtn')
    || target.closest('#followAgentPopover')
    || target.closest('#followAgentBanner')
  );
}

function describeActorKind(actorKind: string): string {
  switch (actorKind) {
    case 'agent': return 'Agent';
    case 'cli': return 'CLI';
    case 'workflow': return 'Workflow';
    case 'human': return '人工';
    default: return '系统';
  }
}

function describeTargetType(targetType: string): string {
  switch (targetType) {
    case 'plan': return '方案';
    case 'scope': return '范围';
    case 'review': return '评审';
    case 'test': return '测试';
    case 'workflow_step': return '工作流';
    case 'file': return '文件';
    case 'checkpoint': return '检查点';
    default: return '工单';
  }
}

function describeStateBadge(state: FollowConnectionState): { label: string; dotClass: string } {
  switch (state) {
    case 'Following':
      return { label: '跟随中', dotClass: 'is-following' };
    case 'Waiting':
      return { label: '待命跟随', dotClass: 'is-following' };
    case 'Paused':
      return { label: '已暂停', dotClass: 'is-paused' };
    case 'Connected':
      return { label: '跟随关', dotClass: 'is-connected' };
    case 'Connecting':
      return { label: '连接中', dotClass: 'is-connecting' };
    case 'Reconnecting':
      return { label: '重连中', dotClass: 'is-reconnecting' };
    case 'Disconnected':
    default:
      return { label: '已断开', dotClass: 'is-disconnected' };
  }
}

export function createFollowAgentController(callbacks: FollowAgentCallbacks): FollowAgentController {
  const pillBtn = document.getElementById('followAgentBtn');
  const dotEl = document.getElementById('followAgentDot');
  const labelEl = document.getElementById('followAgentText');
  const popoverEl = document.getElementById('followAgentPopover');
  const bannerEl = document.getElementById('followAgentBanner');

  let enabled = readStoredEnabled();
  let paused = false;
  let pauseReason = '';
  let transportState: 'Connecting' | 'Connected' | 'Reconnecting' | 'Disconnected' = 'Connecting';
  let repoName = '';
  let boardRevision = 0;
  let latestSeq = 0;
  let lastAgentEvent: BoardActivityEvent | null = null;
  let recentEvents: BoardActivityEvent[] = [];
  let activeFlashTimer: number | undefined;
  let bannerTimer: number | undefined;
  let activeBannerEvent: BoardActivityEvent | null = null;

  const computeState = (): FollowConnectionState => {
    if (transportState === 'Connecting') return 'Connecting';
    if (transportState === 'Reconnecting') return 'Reconnecting';
    if (transportState === 'Disconnected') return 'Disconnected';
    if (!enabled) return 'Connected';
    if (paused) return 'Paused';
    return lastAgentEvent ? 'Following' : 'Waiting';
  };

  const renderTopbarButton = () => {
    if (!pillBtn || !dotEl || !labelEl) return;
    const state = computeState();
    const { label, dotClass } = describeStateBadge(state);
    pillBtn.dataset.followState = state;
    pillBtn.classList.toggle('is-follow-active', state === 'Following' || state === 'Waiting');
    pillBtn.classList.toggle('is-follow-paused', state === 'Paused');
    dotEl.className = `live-dot follow-dot ${dotClass}`;
    labelEl.textContent = label;
    pillBtn.title = `跟随智能体 (${state}) · 仓库修订 r${boardRevision} · SSE #${latestSeq}`;
  };

  const clearBannerTimer = () => {
    if (bannerTimer !== undefined) {
      window.clearTimeout(bannerTimer);
      bannerTimer = undefined;
    }
  };

  const hideBanner = () => {
    clearBannerTimer();
    activeBannerEvent = null;
    if (bannerEl) {
      bannerEl.classList.add('hidden');
      bannerEl.innerHTML = '';
    }
  };

  const renderBanner = (evt: BoardActivityEvent, isPausedHint = false) => {
    if (!bannerEl) return;
    activeBannerEvent = evt;
    clearBannerTimer();
    const taskTag = evt.taskId ? `#${evt.taskId}` : '看板';
    const revTag = evt.revision ? ` · r${evt.revision}` : '';
    const actorLabel = describeActorKind(evt.actorKind);
    const targetLabel = describeTargetType(evt.targetType);
    bannerEl.innerHTML = `
      <div class="follow-banner-main">
        <div class="follow-banner-head">
          <span class="tag tag-branch">${esc(actorLabel)} · ${esc(targetLabel)}</span>
          <strong class="mono">${esc(taskTag)}${esc(revTag)}</strong>
          <span class="text-faint">${esc(formatShortTime(evt.atUtc))}</span>
          ${isPausedHint ? '<span class="tag tag-warn">已暂停跟随（人工操作中）</span>' : ''}
        </div>
        <div class="follow-banner-summary">${esc(evt.summary || evt.eventKind)}</div>
      </div>
      <div class="follow-banner-actions">
        ${isPausedHint ? '<button type="button" class="btn btn-primary btn-xs" id="followBannerResumeBtn" data-follow-control="1">继续跟随</button>' : ''}
        ${evt.taskId ? `<button type="button" class="btn btn-xs" id="followBannerLocateBtn" data-follow-control="1">${svgIcon('eye', 12)}<span>定位</span></button>` : ''}
        ${evt.taskId ? `<button type="button" class="btn btn-xs" id="followBannerDetailBtn" data-follow-control="1">查看详情</button>` : ''}
        ${evt.taskId ? `<button type="button" class="btn btn-warn btn-xs" id="followBannerRollbackBtn" data-follow-control="1">回滚检查点</button>` : ''}
        <button type="button" class="btn btn-ghost btn-xs" id="followBannerCloseBtn" data-follow-control="1" title="关闭提示">✕</button>
      </div>
    `;
    bannerEl.classList.remove('hidden');

    bannerEl.querySelector<HTMLButtonElement>('#followBannerResumeBtn')?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      resume();
    });
    bannerEl.querySelector<HTMLButtonElement>('#followBannerLocateBtn')?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      if (evt.taskId) {
        callbacks.onLocateTask(evt.taskId, evt.targetType);
        flashTaskTargets(evt.taskId);
      }
    });
    bannerEl.querySelector<HTMLButtonElement>('#followBannerDetailBtn')?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      if (evt.taskId) {
        callbacks.onOpenTaskDetail(evt.taskId);
      }
    });
    bannerEl.querySelector<HTMLButtonElement>('#followBannerRollbackBtn')?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      if (evt.taskId) {
        callbacks.onRollbackCheckpoint(evt.taskId);
      }
    });
    bannerEl.querySelector<HTMLButtonElement>('#followBannerCloseBtn')?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      hideBanner();
    });

    bannerTimer = window.setTimeout(() => {
      hideBanner();
    }, BANNER_AUTO_HIDE_MS);
  };

  const flashTaskTargets = (taskId: number) => {
    if (activeFlashTimer !== undefined) {
      window.clearTimeout(activeFlashTimer);
      activeFlashTimer = undefined;
    }

    document.querySelectorAll<HTMLElement>('[data-agent-flash]').forEach(el => {
      delete el.dataset.agentFlash;
    });

    const applyFlash = () => {
      const cardEl = document.querySelector<HTMLElement>(`.task-row-card[data-task-id="${taskId}"]`);
      if (cardEl) {
        cardEl.dataset.agentFlash = 'true';
      }
      const detailIdEl = document.getElementById('detailId');
      const drawerEl = document.getElementById('detailDrawer');
      if (drawerEl && !drawerEl.classList.contains('hidden') && detailIdEl?.textContent === `#${taskId}`) {
        const modalCard = drawerEl.querySelector<HTMLElement>('.modal-detail-card');
        if (modalCard) {
          modalCard.dataset.agentFlash = 'true';
        }
      }
    };

    window.requestAnimationFrame(() => {
      applyFlash();
      window.setTimeout(applyFlash, 160);
    });

    activeFlashTimer = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>('[data-agent-flash]').forEach(el => {
        delete el.dataset.agentFlash;
      });
      activeFlashTimer = undefined;
    }, FLASH_DURATION_MS);
  };

  const renderPopover = () => {
    if (!popoverEl) return;
    const state = computeState();
    const { label, dotClass } = describeStateBadge(state);
    const lastTimeText = lastAgentEvent ? formatShortTime(lastAgentEvent.atUtc) : '暂无';
    const lastSummaryText = lastAgentEvent
      ? `${lastAgentEvent.taskId ? `#${lastAgentEvent.taskId} ` : ''}${lastAgentEvent.summary || lastAgentEvent.eventKind}`
      : '等待 Agent / CLI / Workflow 活动事件…';

    const recentHtml = recentEvents.length > 0
      ? recentEvents.slice(0, 6).map(evt => `
          <button type="button" class="follow-event-row" data-follow-jump="${evt.taskId ?? ''}" data-follow-control="1">
            <div class="follow-event-top">
              <span class="tag">${esc(describeActorKind(evt.actorKind))}</span>
              <span class="mono">${evt.taskId ? `#${evt.taskId}` : '全局'}${evt.revision ? ` · r${evt.revision}` : ''}</span>
              <span class="text-faint" style="margin-left:auto;">${esc(formatShortTime(evt.atUtc))}</span>
            </div>
            <div class="follow-event-summary">${esc(evt.summary || evt.eventKind)}</div>
          </button>
        `).join('')
      : '<div class="text-muted" style="font-size:11.5px;padding:6px 2px;">尚无结构化活动记录</div>';

    popoverEl.innerHTML = `
      <div class="follow-pop-head" data-follow-control="1">
        <div style="display:flex;align-items:center;gap:7px;">
          <i class="live-dot follow-dot ${dotClass}"></i>
          <strong>Follow Agent · ${esc(label)}</strong>
          <span class="tag mono">${esc(state)}</span>
        </div>
        <button type="button" class="btn btn-xs ${enabled ? 'btn-primary' : ''}" id="followPopToggleBtn" data-follow-control="1">
          ${enabled ? '关闭跟随' : '开启跟随'}
        </button>
      </div>
      ${paused && enabled ? `
        <div class="banner banner-warn" style="margin:6px 0;padding:7px 9px;font-size:11.5px;" data-follow-control="1">
          <div>检测到人工操作${pauseReason ? `（${esc(pauseReason)}）` : ''}，已自动暂停镜头跟随（后台仍实时同步）。</div>
          <div style="margin-top:6px;">
            <button type="button" class="btn btn-primary btn-xs" id="followPopResumeBtn" data-follow-control="1">▶ 继续跟随</button>
          </div>
        </div>
      ` : ''}
      <div class="follow-pop-meta" data-follow-control="1">
        <div class="kv-k">当前仓库</div><div class="mono">${esc(repoName || '-')} · 修订合计 r${boardRevision}</div>
        <div class="kv-k">事件游标</div><div class="mono">SSE seq #${latestSeq}</div>
        <div class="kv-k">最近提交</div><div>${esc(lastTimeText)} · <span class="text-muted">${esc(lastSummaryText)}</span></div>
      </div>
      <div class="action-bar" style="justify-content:space-between;margin:8px 0 6px;" data-follow-control="1">
        <span class="text-faint" style="font-size:11px;">人工点击/滚轮/按键即自动暂停，绝不抢焦点</span>
        <button type="button" class="btn btn-xs" id="followPopReconnectBtn" data-follow-control="1">${svgIcon('refresh', 11)}<span>重连</span></button>
      </div>
      <div class="follow-event-list" data-follow-control="1">
        ${recentHtml}
      </div>
    `;

    popoverEl.querySelector<HTMLButtonElement>('#followPopToggleBtn')?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      setEnabled(!enabled);
    });
    popoverEl.querySelector<HTMLButtonElement>('#followPopResumeBtn')?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      resume();
    });
    popoverEl.querySelector<HTMLButtonElement>('#followPopReconnectBtn')?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      callbacks.onReconnect();
      showToast('正在重新连接实时事件流...');
    });
    popoverEl.querySelectorAll<HTMLButtonElement>('[data-follow-jump]').forEach(btn => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const tid = Number(btn.dataset.followJump);
        if (Number.isFinite(tid) && tid > 0) {
          callbacks.onLocateTask(tid);
          flashTaskTargets(tid);
          callbacks.onOpenTaskDetail(tid);
        }
      });
    });
  };

  const pause = (reason = '') => {
    if (!enabled || paused) return;
    paused = true;
    pauseReason = reason;
    renderTopbarButton();
    if (popoverEl && !popoverEl.classList.contains('hidden')) {
      renderPopover();
    }
    if (activeBannerEvent && bannerEl && !bannerEl.classList.contains('hidden')) {
      renderBanner(activeBannerEvent, true);
    }
  };

  const resume = () => {
    enabled = true;
    paused = false;
    pauseReason = '';
    writeStoredEnabled(true);
    renderTopbarButton();
    if (popoverEl && !popoverEl.classList.contains('hidden')) {
      renderPopover();
    }
    if (lastAgentEvent?.taskId) {
      callbacks.onLocateTask(lastAgentEvent.taskId, lastAgentEvent.targetType);
      flashTaskTargets(lastAgentEvent.taskId);
      renderBanner(lastAgentEvent, false);
    } else {
      showToast('已恢复 Follow Agent 实时跟随');
    }
  };

  const setEnabled = (nextEnabled: boolean) => {
    enabled = nextEnabled;
    paused = false;
    pauseReason = '';
    writeStoredEnabled(enabled);
    if (!enabled) {
      hideBanner();
    }
    renderTopbarButton();
    if (popoverEl && !popoverEl.classList.contains('hidden')) {
      renderPopover();
    }
    showToast(enabled ? '已开启「跟随智能体」模式（人工操作自动暂停）' : '已关闭「跟随智能体」模式');
  };

  const onUserPointerDown = (ev: PointerEvent) => {
    if (!enabled || paused) return;
    if (isInsideFollowControl(ev.target)) return;
    pause('指针交互');
  };

  const onUserWheel = (ev: WheelEvent) => {
    if (!enabled || paused) return;
    if (isInsideFollowControl(ev.target)) return;
    pause('滚轮浏览');
  };

  const onUserKeyDown = (ev: KeyboardEvent) => {
    if (!enabled || paused) return;
    if (PURE_MODIFIER_KEYS.has(ev.key)) return;
    if (isInsideFollowControl(ev.target)) return;
    pause('键盘输入');
  };

  window.addEventListener('pointerdown', onUserPointerDown, { capture: true, passive: true });
  window.addEventListener('wheel', onUserWheel, { capture: true, passive: true });
  window.addEventListener('keydown', onUserKeyDown, { capture: true, passive: true });

  renderTopbarButton();

  return {
    getState: computeState,
    isEnabled: () => enabled,
    setEnabled,
    resume,
    pause,
    setConnectionState(nextState) {
      transportState = nextState;
      renderTopbarButton();
      if (popoverEl && !popoverEl.classList.contains('hidden')) {
        renderPopover();
      }
    },
    setRepoMeta(meta) {
      if (meta.repoName !== undefined) repoName = meta.repoName;
      if (typeof meta.boardRevision === 'number') boardRevision = meta.boardRevision;
      if (typeof meta.latestSeq === 'number' && meta.latestSeq > latestSeq) latestSeq = meta.latestSeq;
      renderTopbarButton();
      if (popoverEl && !popoverEl.classList.contains('hidden')) {
        renderPopover();
      }
    },
    handleActivity(event) {
      if (typeof event.seq === 'number' && event.seq > latestSeq) {
        latestSeq = event.seq;
      }
      recentEvents = [event, ...recentEvents.filter(e => e.seq !== event.seq)].slice(0, MAX_RECENT_EVENTS);
      const isAgentCommitted = AGENT_ACTOR_KINDS.has((event.actorKind || '').toLowerCase());
      if (isAgentCommitted) {
        lastAgentEvent = event;
      }
      renderTopbarButton();
      if (popoverEl && !popoverEl.classList.contains('hidden')) {
        renderPopover();
      }

      if (!enabled || !isAgentCommitted) {
        return;
      }

      if (paused) {
        // 暂停态绝不抢焦点或滚动，仅后台静默同步状态
        return;
      }

      if (event.taskId) {
        callbacks.onLocateTask(event.taskId, event.targetType);
        flashTaskTargets(event.taskId);
      }
      renderBanner(event, false);
    },
    handleResyncRequired(info) {
      if (typeof info.latestSeq === 'number' && info.latestSeq > latestSeq) {
        latestSeq = info.latestSeq;
      }
      renderTopbarButton();
      if (popoverEl && !popoverEl.classList.contains('hidden')) {
        renderPopover();
      }
    },
    renderPopover,
    destroy() {
      window.removeEventListener('pointerdown', onUserPointerDown, { capture: true });
      window.removeEventListener('wheel', onUserWheel, { capture: true });
      window.removeEventListener('keydown', onUserKeyDown, { capture: true });
      clearBannerTimer();
      if (activeFlashTimer !== undefined) {
        window.clearTimeout(activeFlashTimer);
      }
    }
  };
}
