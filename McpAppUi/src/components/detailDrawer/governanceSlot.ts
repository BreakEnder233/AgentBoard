import type { BoardTransport } from '../../transport';
import type { TaskDetailPayload } from '../../types';
import { SCOPE_REVISION_STATUS_LABELS, esc, showToast } from '../../utils';
import { handleStaleRevisionConflict } from '../../utils/conflictGuard';
import { detailDrawerState, isDetailFoldOpen, setDetailFoldOpen, type DetailDrawerCallbacks } from './state';

export function renderGovernanceScopeSlot(
  payload: TaskDetailPayload,
  transport: BoardTransport,
  callbacks: DetailDrawerCallbacks
): void {
  const pendingHost = document.getElementById('detailSlotPendingGov');
  const host = document.getElementById('detailSlotGovernance');
  if (!host) return;
  const task = payload.detail.task;
  const gov = payload.detail.governance;
  const pendingCount = gov?.pendingExpandCount ?? 0;
  const hasGovernanceActivity = Boolean(
    gov && (pendingCount > 0 || (gov.scopeRevision ?? 0) > 0 || (gov.excludedScopeCount ?? 0) > 0 || ['Done', 'Cancelled', 'Failed'].includes(task.status))
  );

  if (!hasGovernanceActivity) {
    detailDrawerState.governanceDetailCache.delete(task.id);
    if (pendingHost) pendingHost.innerHTML = '';
    host.innerHTML = '';
    return;
  }

  const cached = detailDrawerState.governanceDetailCache.get(task.id);
  if (!cached && !detailDrawerState.governanceFetchInFlight.has(task.id)) {
    detailDrawerState.governanceFetchInFlight.add(task.id);
    void transport.getTaskGovernance(task.id)
      .then(res => {
        detailDrawerState.governanceDetailCache.set(task.id, res);
        if (detailDrawerState.mountedTaskId === task.id) {
          renderGovernanceScopeSlot(payload, transport, callbacks);
        }
      })
      .catch(() => {
        // ignore transient governance fetch failure
      })
      .finally(() => {
        detailDrawerState.governanceFetchInFlight.delete(task.id);
      });
  }

  const allRevisions = cached?.scopeRevisions || [];
  const pendingList = cached
    ? (cached.pendingScopeRevisions && cached.pendingScopeRevisions.length > 0
      ? cached.pendingScopeRevisions
      : allRevisions.filter(r => r.status === 'Pending'))
    : [];
  const historyList = allRevisions.filter(r => r.status !== 'Pending');

  if (pendingCount <= 0 && pendingList.length === 0 && historyList.length === 0) {
    if (pendingHost) pendingHost.innerHTML = '';
    host.innerHTML = '';
    return;
  }

  const renderStatusTag = (status: string): string => {
    const label = SCOPE_REVISION_STATUS_LABELS[status] || status;
    const cls = status === 'Approved'
      ? 'tag-hash'
      : status === 'Pending'
        ? 'tag-warn'
        : status === 'Rejected'
          ? 'tag-err'
          : '';
    return `<span class="tag ${cls}">${esc(label)}</span>`;
  };

  const pendingBlockHtml = pendingCount > 0 || pendingList.length > 0
    ? `
      <div class="section" style="border-color:color-mix(in srgb, var(--warn) 60%, var(--border));">
        <div class="section-head">
          <h3>⚠ 待审批扩范围申请（${Math.max(pendingCount, pendingList.length)} · r${task.revision ?? 1}）</h3>
          <button type="button" class="btn btn-xs" id="actRefreshGovScope">刷新申请</button>
        </div>
        ${pendingCount > 0 && pendingList.length === 0
          ? '<div class="text-muted" style="font-size:12px;">正在加载待审批扩范围明细…</div>'
          : pendingList.map(req => `
              <div class="checkpoint-row" style="margin-top:4px;flex-direction:column;align-items:stretch;gap:6px;">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                  <div style="min-width:0;flex:1;">
                    <div>
                      <strong>申请 #${req.id}</strong> ${renderStatusTag(req.status)}
                      ${req.isExcludedOverride ? ' <span class="tag tag-warn">黑名单精确豁免</span>' : ''}
                      · <span class="mono">${esc((req.addedPaths || []).join(', '))}</span>
                    </div>
                    ${req.reason ? `<div class="text-muted" style="font-size:11.5px;margin-top:2px;">理由：${esc(req.reason)}</div>` : ''}
                  </div>
                  <button type="button" class="btn btn-success btn-xs" data-approve-scope-id="${req.id}">✓ 批准扩范围</button>
                </div>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:11.5px;">
                  <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;">
                    <input type="checkbox" data-override-scope-id="${req.id}" ${req.isExcludedOverride ? 'checked' : ''} />
                    <span>允许黑名单精确豁免 (allowExcludedOverride)</span>
                  </label>
                  <input type="text" data-approval-text-id="${req.id}" placeholder="审批意见/豁免依据（豁免时必填）" style="flex:1;min-width:160px;font-size:11.5px;padding:2px 6px;" />
                </div>
              </div>
            `).join('')}
      </div>
    `
    : '';

  const govFoldOpen = isDetailFoldOpen(task.id, 'gov_history', false);
  const historyBlockHtml = historyList.length > 0
    ? `
      <details class="section detail-fold" id="detailGovHistoryFold" ${govFoldOpen ? 'open' : ''}>
        <summary class="detail-fold-summary">
          <span class="detail-fold-title">🛡 范围变更与豁免记录</span>
          <span class="detail-fold-meta">${historyList.length} 条 · r${task.revision ?? 1}</span>
        </summary>
        <div class="detail-fold-body">
          <div style="display:flex;justify-content:flex-end;margin-bottom:4px;">
            <button type="button" class="btn btn-xs" id="actRefreshGovHistory">刷新记录</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            ${historyList.slice().reverse().map(rev => `
              <div class="checkpoint-row" style="margin-top:2px;">
                <div style="min-width:0;flex:1;font-size:12px;">
                  <div>
                    <strong>#${rev.id}${rev.revision > 0 ? ` · Rev.${rev.revision}` : ''}</strong>
                    ${renderStatusTag(rev.status)}
                    ${rev.isExcludedOverride ? ' <span class="tag tag-warn">黑名单精确豁免</span>' : ''}
                    · <span class="mono">${esc((rev.addedPaths || []).join(', '))}</span>
                  </div>
                  ${(rev.approvalText || rev.reason) ? `<div class="text-muted" style="font-size:11.5px;margin-top:2px;">${esc(rev.approvalText || rev.reason || '')}</div>` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </details>
    `
    : '';

  if (pendingHost) {
    pendingHost.innerHTML = pendingBlockHtml;
    host.innerHTML = historyBlockHtml;
  } else {
    host.innerHTML = pendingBlockHtml + historyBlockHtml;
  }

  const historyFoldEl = document.getElementById('detailGovHistoryFold') as HTMLDetailsElement | null;
  if (historyFoldEl) {
    historyFoldEl.addEventListener('toggle', () => setDetailFoldOpen(task.id, 'gov_history', historyFoldEl.open));
  }

  const bindRefresh = (id: string) => {
    document.getElementById(id)?.addEventListener('click', () => {
      detailDrawerState.governanceDetailCache.delete(task.id);
      renderGovernanceScopeSlot(payload, transport, callbacks);
    });
  };
  bindRefresh('actRefreshGovScope');
  bindRefresh('actRefreshGovHistory');

  const approveScopeRoot = pendingHost || host;
  approveScopeRoot.querySelectorAll<HTMLButtonElement>('[data-approve-scope-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const pendingRevisionId = Number(btn.dataset.approveScopeId);
      const overrideEl = approveScopeRoot.querySelector<HTMLInputElement>(`[data-override-scope-id="${pendingRevisionId}"]`);
      const approvalInput = approveScopeRoot.querySelector<HTMLInputElement>(`[data-approval-text-id="${pendingRevisionId}"]`);
      const allowExcludedOverride = Boolean(overrideEl?.checked);
      const rawApprovalText = approvalInput?.value.trim() || '';
      const approvalText = rawApprovalText || (allowExcludedOverride ? '人工在看板 UI 批准黑名单精确豁免' : undefined);
      btn.disabled = true;
      void (async () => {
        try {
          await transport.approveExpandScope(task.id, {
            pendingRevisionId,
            allowExcludedOverride,
            ...(approvalText ? { approvalText } : {}),
            expectedRevision: task.revision
          });
          detailDrawerState.governanceDetailCache.delete(task.id);
          showToast(`工单 #${task.id} 扩范围申请 #${pendingRevisionId} 已批准${allowExcludedOverride ? '（含黑名单精确豁免）' : ''}`);
          await callbacks.onRefresh();
        } catch (err) {
          const handled = await handleStaleRevisionConflict(err, {
            actionLabel: `批准工单 #${task.id} 扩范围申请 #${pendingRevisionId}`,
            onRefresh: async () => {
              detailDrawerState.governanceDetailCache.delete(task.id);
              await callbacks.onRefresh();
            }
          });
          if (!handled) {
            showToast(`批准扩范围失败：${(err as Error).message}`);
          }
          btn.disabled = false;
        }
      })();
    });
  });
}
