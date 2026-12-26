import type { BoardTransport } from '../../transport';
import type { TaskDetailPayload } from '../../types';
import { SCOPE_REVISION_STATUS_LABELS, esc, showToast } from '../../utils';
import { handleStaleRevisionConflict } from '../../utils/conflictGuard';
import { detailDrawerState, type DetailDrawerCallbacks } from './state';

export function renderGovernanceScopeSlot(
  payload: TaskDetailPayload,
  transport: BoardTransport,
  callbacks: DetailDrawerCallbacks
): void {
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

  host.innerHTML = `
    <div class="section" style="${pendingCount > 0 ? 'border-color:color-mix(in srgb, var(--warn) 60%, var(--border));' : ''}">
      <div class="section-head">
        <h3>${pendingCount > 0 ? `⚠ 待审批扩范围申请（${pendingCount} · r${task.revision ?? 1}）` : `🛡 范围变更与豁免记录（${historyList.length} · r${task.revision ?? 1}）`}</h3>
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
      ${historyList.length > 0
        ? `
          <div style="margin-top:${pendingList.length > 0 ? '8px' : '2px'};display:flex;flex-direction:column;gap:4px;">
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
        `
        : ''}
    </div>
  `;

  host.querySelector<HTMLButtonElement>('#actRefreshGovScope')?.addEventListener('click', () => {
    detailDrawerState.governanceDetailCache.delete(task.id);
    renderGovernanceScopeSlot(payload, transport, callbacks);
  });

  host.querySelectorAll<HTMLButtonElement>('[data-approve-scope-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const pendingRevisionId = Number(btn.dataset.approveScopeId);
      const overrideEl = host.querySelector<HTMLInputElement>(`[data-override-scope-id="${pendingRevisionId}"]`);
      const approvalInput = host.querySelector<HTMLInputElement>(`[data-approval-text-id="${pendingRevisionId}"]`);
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
