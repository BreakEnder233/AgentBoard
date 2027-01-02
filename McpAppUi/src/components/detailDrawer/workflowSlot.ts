import type { BoardTransport } from '../../transport';
import type {
  TaskAttachment,
  TaskDetailPayload,
  TaskItem,
  TaskStorageFileInfo,
  WorkflowGraphPreview,
  WorkflowPendingApprovalPayload,
  WorkflowRunDetailPayload,
  WorkflowSpliceHistoryEntry,
  WorkflowStepExecutionSummary
} from '../../types';
import { copyTextWithToast, esc, formatDuration, formatTime, showToast } from '../../utils';
import { handleStaleRevisionConflict } from '../../utils/conflictGuard';
import { buildDagFromPreview } from '../../utils/dagLayout';
import {
  getWorkflowStepStatusMeta,
  renderWorkflowRoundAnalyticsHtml
} from '../../utils/workflowUi';
import { openImageLightbox } from '../attachmentWidgets';
import { createWorkflowDagCanvas } from '../workflowDagCanvas';
import {
  clearWorkflowApprovalCacheForRun,
  destroyDetailRuntimeCanvas,
  detailDrawerState,
  getWorkflowApprovalCacheKey,
  isDetailFoldOpen,
  setDetailFoldOpen,
  type DetailDrawerCallbacks,
  type DetailDrawerContext
} from './state';

interface ApprovalMaterialItem {
  key: string;
  label: string;
  relativePath?: string;
  rawPath?: string;
  isImage: boolean;
  isText: boolean;
  sizeBytes?: number;
  mimeType?: string;
  sourceTag?: string;
  fileInfo?: TaskStorageFileInfo;
  attachment?: TaskAttachment;
}

const IMAGE_EXT_RE = /\.(png|jpe?g|webp|gif|bmp|svg)$/i;
const TEXT_EXT_RE = /\.(md|markdown|txt|json|ya?ml|log|csv|xml|html?|cs|ts|tsx|js|py|sh|ps1)$/i;

function normalizeSlashes(p: string): string {
  return p.trim().replace(/\\/g, '/').replace(/^\.\/+/, '');
}

function getBaseName(p: string): string {
  const norm = normalizeSlashes(p);
  const idx = norm.lastIndexOf('/');
  return idx >= 0 ? norm.slice(idx + 1) : norm;
}

function matchWorkspaceFile(
  candidatePath: string,
  workspaceFiles: TaskStorageFileInfo[]
): TaskStorageFileInfo | undefined {
  const norm = normalizeSlashes(candidatePath).toLowerCase();
  if (!norm) return undefined;
  const exact = workspaceFiles.find(f =>
    normalizeSlashes(f.relativePath).toLowerCase() === norm ||
    normalizeSlashes(f.storagePath).toLowerCase() === norm
  );
  if (exact) return exact;
  const suffix = workspaceFiles.find(f =>
    norm.endsWith(`/${normalizeSlashes(f.relativePath).toLowerCase()}`) ||
    normalizeSlashes(f.storagePath).toLowerCase().endsWith(`/${norm}`)
  );
  if (suffix) return suffix;
  const base = getBaseName(norm);
  if (base) {
    return workspaceFiles.find(f => f.fileName.toLowerCase() === base);
  }
  return undefined;
}

function extractMentionedMaterialPaths(text: string): string[] {
  if (!text) return [];
  const found: string[] = [];
  const seen = new Set<string>();
  const pattern = /(?:[A-Za-z]:[\\/][^\s"'`<>()[\]]+|(?:[\w.-]+[\\/])*[\w.-]+\.(?:png|jpe?g|webp|gif|md|markdown|txt|json|ya?ml|log|pdf|html?))/gi;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text)) !== null) {
    const raw = match[0].replace(/[.,;:!?)\]]+$/, '');
    if (raw.length < 4) continue;
    const key = normalizeSlashes(raw).toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      found.push(raw);
    }
  }
  return found;
}

function collectApprovalMaterials(
  payload: TaskDetailPayload,
  pendingApproval: WorkflowPendingApprovalPayload | null,
  wfExecutions: WorkflowStepExecutionSummary[]
): ApprovalMaterialItem[] {
  const workspaceFiles = Array.isArray(payload.detail.workspaceFiles) ? payload.detail.workspaceFiles : [];
  const attachments = Array.isArray(payload.detail.attachments) ? payload.detail.attachments : [];
  const items: ApprovalMaterialItem[] = [];
  const seen = new Set<string>();

  const addFileInfo = (f: TaskStorageFileInfo, sourceTag?: string) => {
    const key = `ws:${normalizeSlashes(f.relativePath).toLowerCase()}`;
    if (seen.has(key)) return;
    seen.add(key);
    items.push({
      key,
      label: f.relativePath,
      relativePath: f.relativePath,
      rawPath: f.storagePath,
      isImage: f.isImage || IMAGE_EXT_RE.test(f.fileName),
      isText: f.isText || f.isMarkdown || TEXT_EXT_RE.test(f.fileName),
      sizeBytes: f.sizeBytes,
      mimeType: f.mimeType,
      sourceTag,
      fileInfo: f
    });
  };

  const addCandidatePath = (rawPath: string, sourceTag: string) => {
    const trimmed = rawPath?.trim();
    if (!trimmed) return;
    const matched = matchWorkspaceFile(trimmed, workspaceFiles);
    if (matched) {
      addFileInfo(matched, sourceTag);
      return;
    }
    const norm = normalizeSlashes(trimmed);
    const key = `raw:${norm.toLowerCase()}`;
    if (seen.has(key)) return;
    seen.add(key);
    const base = getBaseName(norm) || trimmed;
    const isAbs = /^[A-Za-z]:\//.test(norm) || norm.startsWith('/');
    items.push({
      key,
      label: isAbs ? base : norm,
      relativePath: isAbs ? undefined : norm,
      rawPath: trimmed,
      isImage: IMAGE_EXT_RE.test(base),
      isText: TEXT_EXT_RE.test(base),
      sourceTag
    });
  };

  // 1. 审批元数据显式声明的 artifactPaths
  if (Array.isArray(pendingApproval?.artifactPaths)) {
    for (const p of pendingApproval.artifactPaths) {
      addCandidatePath(p, '送审产物');
    }
  }

  // 2. 工作流近期步骤产出的 artifactPath（倒序最新优先）
  for (let i = wfExecutions.length - 1; i >= 0; i--) {
    const ap = wfExecutions[i]?.artifactPath;
    if (ap) addCandidatePath(ap, wfExecutions[i].stepId || '步骤产物');
  }

  // 3. 审批说明或等待原因中提到的路径/文件名
  const promptText = `${pendingApproval?.prompt || ''}\n${payload.detail.task.waitReason || ''}`;
  for (const mentioned of extractMentionedMaterialPaths(promptText)) {
    const matched = matchWorkspaceFile(mentioned, workspaceFiles);
    if (matched) {
      addFileInfo(matched, '审批提及');
    } else if (/^[A-Za-z]:[\\/]/.test(mentioned) || mentioned.startsWith('/')) {
      addCandidatePath(mentioned, '外部路径');
    }
  }

  // 4. 其余工单存储空间文件（对比图/图片优先，其次 Markdown/报告文档）
  const prioritizedWs = [...workspaceFiles].sort((a, b) => {
    const score = (f: TaskStorageFileInfo) => {
      const lower = f.relativePath.toLowerCase();
      if (f.isImage && (lower.includes('compare') || lower.includes('board'))) return 0;
      if (f.isImage) return 1;
      if (lower.includes('report') || lower.includes('brief') || f.role === 'walkthrough' || f.role === 'plan') return 2;
      if (f.isMarkdown || f.isText) return 3;
      return 4;
    };
    const diff = score(a) - score(b);
    if (diff !== 0) return diff;
    return b.updatedAtUtc.localeCompare(a.updatedAtUtc);
  });
  for (const f of prioritizedWs) {
    addFileInfo(f, f.role === 'walkthrough' ? 'Walkthrough' : f.role === 'plan' ? '方案' : undefined);
  }

  // 5. 未映射到 workspaceFiles 的工单附件
  for (const att of attachments) {
    if (att.relativePath && seen.has(`ws:${normalizeSlashes(att.relativePath).toLowerCase()}`)) {
      continue;
    }
    const key = `att:${att.id}`;
    if (seen.has(key)) continue;
    seen.add(key);
    items.push({
      key,
      label: att.fileName,
      relativePath: att.relativePath || undefined,
      rawPath: att.storagePath,
      isImage: att.isImage,
      isText: TEXT_EXT_RE.test(att.fileName),
      sizeBytes: att.sizeBytes,
      mimeType: att.mimeType,
      sourceTag: '附件',
      attachment: att
    });
  }

  return items;
}

function renderApprovalMaterialsHtml(materials: ApprovalMaterialItem[], storageDirPath?: string | null): string {
  const images = materials.filter(m => m.isImage && (m.fileInfo || m.attachment));
  const docsAndOthers = materials.filter(m => !(m.isImage && (m.fileInfo || m.attachment)));

  const imgCardsHtml = images.length > 0
    ? `
      <div class="wf-approval-img-grid">
        ${images.slice(0, 6).map((item, idx) => `
          <div class="wf-approval-img-card" data-approval-mat-idx="${materials.indexOf(item)}">
            <button type="button" class="wf-approval-thumb-btn" data-approval-open-img="${materials.indexOf(item)}" title="点击放大查看：${esc(item.label)}">
              <img class="wf-approval-thumb" data-approval-lazy-img="${materials.indexOf(item)}" alt="${esc(item.label)}" />
              <span class="wf-approval-thumb-zoom">🔍 放大</span>
            </button>
            <div class="wf-approval-img-meta">
              <a href="javascript:void(0)" class="wf-material-link mono" data-approval-open-img="${materials.indexOf(item)}" title="${esc(item.rawPath || item.label)}">${esc(item.label)}</a>
              ${item.sourceTag && idx < 3 ? `<span class="tag">${esc(item.sourceTag)}</span>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    `
    : '';

  const docRowsHtml = docsAndOthers.length > 0
    ? `
      <div class="wf-approval-file-list">
        ${docsAndOthers.slice(0, 12).map(item => {
          const matIdx = materials.indexOf(item);
          const sizeStr = typeof item.sizeBytes === 'number'
            ? (item.sizeBytes < 1024 ? `${item.sizeBytes} B` : `${(item.sizeBytes / 1024).toFixed(1)} KB`)
            : '';
          const canPreviewDoc = Boolean(item.relativePath && item.isText);
          const canDownload = Boolean(item.fileInfo || item.attachment);
          const icon = item.isImage ? '🖼' : canPreviewDoc ? '📄' : '📎';
          return `
            <div class="wf-approval-file-row">
              <a href="javascript:void(0)" class="wf-material-link mono" data-approval-open-mat="${matIdx}" title="${esc(item.rawPath || item.label)}">
                <span>${icon}</span>
                <span class="wf-material-link-text">${esc(item.label)}</span>
              </a>
              <span class="wf-approval-file-actions">
                ${item.sourceTag ? `<span class="tag">${esc(item.sourceTag)}</span>` : ''}
                ${sizeStr ? `<span class="text-faint mono" style="font-size:10.5px;">${esc(sizeStr)}</span>` : ''}
                ${canPreviewDoc ? `<button type="button" class="btn btn-xs" data-approval-open-mat="${matIdx}">📖 预览</button>` : ''}
                ${canDownload ? `<button type="button" class="btn btn-xs" data-approval-dl-mat="${matIdx}" title="下载">⬇</button>` : ''}
                ${item.rawPath ? `<button type="button" class="btn btn-xs" data-approval-copy-mat="${matIdx}" title="复制路径">📋</button>` : ''}
              </span>
            </div>
          `;
        }).join('')}
      </div>
    `
    : '';

  return `
    <div class="wf-approval-materials">
      <div class="wf-approval-materials-head">
        <span>📎 送审材料（${materials.length} 项）</span>
        <div class="action-bar" style="gap:4px;">
          ${storageDirPath ? '<button type="button" class="btn btn-xs" id="actWfApprovalOpenFolder" title="在系统文件管理器中打开工单文件空间">📂 打开文件空间</button>' : ''}
          ${storageDirPath ? '<button type="button" class="btn btn-xs" id="actWfApprovalCopyFolder" title="复制文件空间路径">📋 复制目录</button>' : ''}
        </div>
      </div>
      ${materials.length > 0
        ? `${imgCardsHtml}${docRowsHtml}`
        : '<div class="text-muted" style="font-size:11.5px;">当前工单存储空间暂无关联文件，可点击右侧「打开文件空间」或查看下方需求与信箱。</div>'}
    </div>
  `;
}

function buildSplicedStepSet(wfRun: WorkflowRunDetailPayload | undefined): Map<string, WorkflowSpliceHistoryEntry> {
  const map = new Map<string, WorkflowSpliceHistoryEntry>();
  const history = wfRun?.run?.spliceHistory;
  if (!Array.isArray(history)) return map;
  for (const entry of history) {
    if (!entry) continue;
    if (entry.insertedEntryStepId) map.set(entry.insertedEntryStepId, entry);
    if (Array.isArray(entry.insertedStepIds)) {
      for (const sid of entry.insertedStepIds) {
        if (sid) map.set(sid, entry);
      }
    }
  }
  return map;
}

function renderWorkflowSpliceHistoryHtml(wfRun: WorkflowRunDetailPayload | undefined): string {
  const run = wfRun?.run;
  if (!run) return '';
  const history = Array.isArray(run.spliceHistory) ? run.spliceHistory : [];
  const graphVersion = Math.max(1, run.graphVersion ?? 1);
  if (history.length === 0 && graphVersion <= 1) {
    return '';
  }

  const rowsHtml = history.slice().reverse().map(entry => {
    const anchorLabel = `${entry.anchorStepId}${entry.anchorExit ? `:${entry.anchorExit}` : ''}${entry.anchorBranch ? `@${entry.anchorBranch}` : ''}`;
    const stepBtns = (entry.insertedStepIds || []).map(sid =>
      `<button type="button" class="btn btn-ghost btn-xs mono" data-focus-splice-step="${esc(sid)}" title="在拓扑图中定位此热插桩节点">${esc(sid)}</button>`
    ).join('');
    return `
      <div class="wf-splice-row">
        <div class="wf-splice-row-head">
          <span class="tag tag-splice mono">⚡ v${entry.graphVersionBefore}→v${entry.graphVersionAfter}</span>
          <span class="tag tag-wf mono">${esc(entry.operation)}</span>
          <span class="tag mono" title="插桩锚点">锚点: ${esc(anchorLabel)}</span>
          <span class="tag mono" title="插入的 Brick">${esc(entry.brickRef)}</span>
          ${entry.draftId ? `<span class="tag tag-warn mono">draft:${esc(entry.draftId)}</span>` : ''}
          <span class="text-faint" style="margin-left:auto;font-size:10.5px;">${entry.actor ? `${esc(entry.actor)} · ` : ''}${esc(formatTime(entry.createdAtUtc))}</span>
        </div>
        ${entry.reason ? `<div class="wf-splice-reason">${esc(entry.reason)}</div>` : ''}
        ${stepBtns ? `<div class="wf-splice-steps"><span class="text-faint" style="font-size:10.5px;">插入节点:</span>${stepBtns}</div>` : ''}
      </div>
    `;
  }).join('');

  return `
    <div class="wf-splice-box">
      <div class="wf-loop-head">
        <strong>⚡ 运行期热插桩历史（GraphVersion v${graphVersion} · ${history.length} 次）</strong>
        <span class="text-faint" style="font-size:11px;">高亮节点为运行期单调热插桩注入，点击节点 ID 可定位</span>
      </div>
      <div class="wf-splice-list">${rowsHtml || '<div class="text-faint" style="font-size:11px;">暂无插桩明细</div>'}</div>
    </div>
  `;
}

function renderWorkflowStepProgressHtml(
  task: TaskItem,
  wfRun: WorkflowRunDetailPayload | undefined,
  preview: WorkflowGraphPreview | null | undefined
): string {
  const executions = Array.isArray(wfRun?.executions) ? wfRun.executions : [];
  const splicedMap = buildSplicedStepSet(wfRun);
  const latestExecByStep = new Map<string, WorkflowStepExecutionSummary>();
  for (const ex of executions) {
    latestExecByStep.set(ex.stepId, ex);
  }

  const orderedNodes: Array<{ id: string; label: string; kind: string; parallelBranchIds?: string[] | null }> = [];
  if (preview?.nodes?.length) {
    for (const node of preview.nodes) {
      orderedNodes.push({
        id: node.id,
        label: node.label || node.id,
        kind: node.kind || 'step',
        parallelBranchIds: node.parallelBranchIds
      });
    }
  } else {
    const seen = new Set<string>();
    for (const ex of executions) {
      if (ex.stepId.includes('/') && seen.has(ex.stepId.split('/')[0])) continue;
      if (seen.has(ex.stepId)) continue;
      seen.add(ex.stepId);
      orderedNodes.push({
        id: ex.stepId,
        label: ex.stepId,
        kind: ex.stepKind
      });
    }
    if (wfRun?.run?.currentStepId && !seen.has(wfRun.run.currentStepId)) {
      orderedNodes.push({
        id: wfRun.run.currentStepId,
        label: wfRun.run.currentStepId,
        kind: 'step'
      });
    }
  }

  if (orderedNodes.length === 0) {
    return `
      <div class="text-muted" style="font-size:12px;">
        ${task.workflowRunId ? '正在加载工作流步骤进度…' : '工作流已绑定，等待调度器启动工作流实例后展示步骤进度。'}
      </div>
    `;
  }

  const currentStepId = wfRun?.run?.currentStepId || '';
  const runStatus = wfRun?.run?.status || (task.status === 'Queued' ? 'Pending' : task.status);

  const pillsHtml = orderedNodes.map((node, idx) => {
    const ex = latestExecByStep.get(node.id);
    const isCurrent = currentStepId === node.id;
    let derivedStatus = ex?.status || 'Pending';
    if (isCurrent && task.status === 'Waiting' && task.waitKind === 'WorkflowApproval') {
      derivedStatus = 'WaitingApproval';
    } else if (isCurrent && runStatus === 'WaitingVerify') {
      if (!ex || ex.status === 'Pending' || ex.status === 'Running' || ex.status === 'WaitingVerify') {
        derivedStatus = 'WaitingVerify';
      }
    } else if (isCurrent && runStatus === 'WaitingMerge') {
      if (!ex || ex.status === 'Pending' || ex.status === 'Running' || ex.status === 'WaitingMerge') {
        derivedStatus = 'WaitingMerge';
      }
    } else if (isCurrent && (runStatus === 'Running' || task.status === 'Running')) {
      if (!ex || ex.status === 'Pending' || ex.status === 'Running') {
        derivedStatus = 'Running';
      }
    }
    const meta = getWorkflowStepStatusMeta(derivedStatus);
    const iterText = ex && (ex.globalAttempt > 1 || ex.loopIteration > 0)
      ? `<span class="wf-step-iter">#${ex.globalAttempt}${ex.loopIteration > 0 ? `/L${ex.loopIteration}` : ''}</span>`
      : '';
    let parallelBadge = '';
    if (node.kind.toLowerCase() === 'parallel') {
      const branchIds = node.parallelBranchIds?.length
        ? node.parallelBranchIds
        : [...new Set(executions.filter(e => e.stepId.startsWith(`${node.id}/`)).map(e => e.stepId))];
      if (branchIds.length > 0) {
        const doneCount = branchIds.filter(bid => {
          const be = latestExecByStep.get(bid);
          return be && (be.status === 'Completed' || be.status === 'Done' || be.status === 'Skipped');
        }).length;
        parallelBadge = `<span class="wf-step-iter">⑂${doneCount}/${branchIds.length}</span>`;
      }
    }
    const spliceEntry = splicedMap.get(node.id);
    const spliceBadge = spliceEntry
      ? `<span class="wf-step-iter wf-step-splice-badge" title="${esc(`运行期热插桩 v${spliceEntry.graphVersionAfter} · ${spliceEntry.operation}`)}">⚡v${spliceEntry.graphVersionAfter}</span>`
      : '';
    return `
      ${idx > 0 ? '<span class="wf-step-arrow" aria-hidden="true">→</span>' : ''}
      <div class="wf-step-pill ${meta.cls}${isCurrent ? ' is-current' : ''}${spliceEntry ? ' is-spliced-step' : ''}" title="${esc(`${node.id} (${node.kind}) · ${meta.label}${spliceEntry ? ` · Splice v${spliceEntry.graphVersionAfter}` : ''}`)}">
        <span class="wf-step-icon">${meta.icon}</span>
        <span class="wf-step-name">${esc(node.label)}</span>
        <span class="wf-step-kind">${esc(node.kind)}</span>
        ${spliceBadge}
        ${parallelBadge}
        ${iterText}
      </div>
    `;
  }).join('');

  return `<div class="wf-progress-strip">${pillsHtml}</div>`;
}

function renderActiveParallelBranchesHtml(wfRun: WorkflowRunDetailPayload | undefined): string {
  if (!wfRun?.run) return '';
  const activeBranches = wfRun.run.activeParallelBranches || [];
  const currentStepId = wfRun.run.currentStepId || '';
  const executions = Array.isArray(wfRun.executions) ? wfRun.executions : [];
  const currentBranchExecs = currentStepId
    ? executions.filter(e => e.stepId.startsWith(`${currentStepId}/`))
    : [];

  if (activeBranches.length === 0 && currentBranchExecs.length === 0) {
    return '';
  }

  const rows = activeBranches.length > 0
    ? activeBranches.map(ab => {
        const sm = getWorkflowStepStatusMeta(ab.status);
        return `<span class="tag ${sm.cls}" title="${esc(`${ab.compiledBranchId}${ab.sessionId ? ` · 会话 ${ab.sessionId}` : ''}${ab.error ? ` · ${ab.error}` : ''}`)}">${sm.icon} ⑂ ${esc(ab.branchId)}${ab.model ? ` (${esc(ab.model)})` : ''}${ab.sessionId ? ` · ${esc(ab.sessionId.slice(0, 6))}` : ''}</span>`;
      })
    : currentBranchExecs.map(ex => {
        const sm = getWorkflowStepStatusMeta(ex.status);
        const brName = ex.stepId.slice(currentStepId.length + 1);
        return `<span class="tag ${sm.cls}" title="${esc(`${ex.stepId} · ${sm.label}`)}">${sm.icon} ⑂ ${esc(brName)}${ex.model ? ` (${esc(ex.model)})` : ''}${ex.verdict ? ` · ${esc(ex.verdict)}` : ''}</span>`;
      });

  return `
    <div class="wf-parallel-active-strip">
      <span class="text-muted" style="font-size:11px;font-weight:600;">并行分支状态：</span>
      ${rows.join('')}
    </div>
  `;
}

function renderWorkflowLoopRecordsHtml(
  wfRun: WorkflowRunDetailPayload | undefined,
  preview: WorkflowGraphPreview | null | undefined
): string {
  if (!wfRun?.run) return '';
  const loopEntries = Object.entries(wfRun.run.loopDomainIterations || {});
  const boundaries = Array.isArray(preview?.loopBoundaries) ? preview!.loopBoundaries : [];
  const executions = Array.isArray(wfRun.executions) ? wfRun.executions : [];

  const domainBadges = loopEntries.map(([domainId, count]) => {
    const boundary = boundaries.find(b => b.loopKey === domainId || b.subflowDomainId === domainId || b.stepId === domainId);
    const maxText = boundary ? ` / ${boundary.maxIterations} (超限→${boundary.onMaxIterations})` : '';
    return `<span class="tag tag-wf" title="循环域 ${esc(domainId)}">🔁 ${esc(domainId)}: ${count}${esc(maxText)}</span>`;
  });

  if (domainBadges.length === 0 && executions.length === 0) {
    return '';
  }

  const rowsHtml = executions.slice(-12).reverse().map(ex => {
    const meta = getWorkflowStepStatusMeta(ex.status);
    const edgeText = ex.transitionEdgeKind ? `边:${ex.transitionEdgeKind}` : '';
    const verdictText = ex.verdict ? `结论:${ex.verdict}` : '';
    const nextText = ex.nextStepId ? `→ ${ex.nextStepId}` : '';
    const loopTag = ex.loopIteration > 0 ? `循环#${ex.loopIteration}` : `第${ex.globalAttempt}次`;
    const note = ex.error || ex.summary || '';
    const dur = ex.endedAtUtc
      ? formatDuration(Math.max(0, (new Date(ex.endedAtUtc).getTime() - new Date(ex.startedAtUtc).getTime()) / 1000))
      : '进行中';
    return `
      <div class="wf-exec-row">
        <span class="wf-exec-badge ${meta.cls}">${meta.icon} ${esc(ex.stepId)}</span>
        <span class="tag">${esc(ex.stepKind)}</span>
        <span class="tag">${esc(loopTag)}</span>
        ${edgeText ? `<span class="tag tag-plan">${esc(edgeText)}</span>` : ''}
        ${verdictText ? `<span class="tag">${esc(verdictText)}</span>` : ''}
        ${nextText ? `<span class="tag">${esc(nextText)}</span>` : ''}
        <span class="text-faint wf-exec-dur">${esc(dur)}</span>
        ${note ? `<div class="wf-exec-note">${esc(note)}</div>` : ''}
      </div>
    `;
  }).join('');

  return `
    <div class="wf-loop-box">
      <div class="wf-loop-head">
        <strong>执行与循环轮次记录</strong>
        <div class="wf-loop-domains">${domainBadges.join(' ') || '<span class="text-faint">暂无有界循环迭代</span>'}</div>
      </div>
      ${rowsHtml ? `<div class="wf-exec-list">${rowsHtml}</div>` : ''}
    </div>
  `;
}

export function renderWorkflowDetailSlot(
  payload: TaskDetailPayload,
  transport: BoardTransport,
  callbacks: DetailDrawerCallbacks,
  _ctx: DetailDrawerContext,
  _sessionOpenHint: string
): void {
  const approvalHost = document.getElementById('detailSlotWorkflowApproval');
  const host = document.getElementById('detailSlotWorkflow');
  if (!host) return;
  const task = payload.detail.task;
  const isWorkflowTask = task.executionMode === 'Workflow' || Boolean(task.workflowId || task.workflowRunId);
  if (!isWorkflowTask) {
    destroyDetailRuntimeCanvas();
    if (approvalHost) approvalHost.innerHTML = '';
    host.innerHTML = '';
    delete host.dataset.wfSig;
    return;
  }

  const runId = task.workflowRunId || '';
  const wfRun = runId ? detailDrawerState.workflowRunCache.get(runId) : undefined;
  const wfAnalytics = runId ? detailDrawerState.workflowAnalyticsCache.get(runId) : undefined;
  const wfAnalyticsErr = runId ? detailDrawerState.workflowAnalyticsError.get(runId) : undefined;
  const wfExecutions = Array.isArray(wfRun?.executions) ? wfRun.executions : [];
  const previewPayload = task.workflowId ? detailDrawerState.workflowPreviewCache.get(task.workflowId) : undefined;
  const effectivePreview = wfRun?.graphPreview || previewPayload?.preview || null;
  const isApprovalWait = task.status === 'Waiting' && task.waitKind === 'WorkflowApproval';
  const escalationInfo = !isApprovalWait && wfRun?.run?.status === 'Escalated' ? (wfRun.escalation || null) : null;
  const isEscalatedDecision = Boolean(runId && escalationInfo && (escalationInfo.canApproveOverride || escalationInfo.canRemediate));
  const approvalCacheKey = runId ? getWorkflowApprovalCacheKey(runId, wfRun) : '';
  const cachedApproval = approvalCacheKey ? detailDrawerState.workflowApprovalCache.get(approvalCacheKey) : undefined;
  const pendingApproval = cachedApproval || wfRun?.pendingApproval || null;
  const approvalErr = approvalCacheKey ? detailDrawerState.workflowApprovalError.get(approvalCacheKey) : undefined;
  const maxSteps = wfRun?.maxTotalSteps || effectivePreview?.maxTotalSteps || 50;
  const graphVersion = Math.max(1, wfRun?.run?.graphVersion ?? 1);
  const spliceCount = wfRun?.run?.spliceCount ?? (wfRun?.run?.spliceHistory?.length ?? 0);
  const workspaceFiles = Array.isArray(payload.detail.workspaceFiles) ? payload.detail.workspaceFiles : [];
  const attachments = Array.isArray(payload.detail.attachments) ? payload.detail.attachments : [];
  const wfFoldOpen = isDetailFoldOpen(task.id, 'workflow', false);

  const sig = JSON.stringify({
    taskId: task.id,
    status: task.status,
    waitKind: task.waitKind,
    waitReason: task.waitReason,
    workflowId: task.workflowId,
    runId,
    runStatus: wfRun?.run?.status,
    currentStepId: wfRun?.run?.currentStepId,
    currentExecutionId: wfRun?.run?.currentExecutionId,
    currentRound: wfRun?.run?.currentRound,
    graphVersion,
    spliceCount,
    budgetExceeded: wfRun?.run?.budgetExceededTriggered,
    activeBranches: wfRun?.run?.activeParallelBranches?.map(b => `${b.branchId}:${b.status}:${b.sessionId || ''}`),
    totalSteps: wfRun?.run?.totalStepsExecuted,
    maxSteps,
    execLen: wfExecutions.length,
    lastExec: wfExecutions[wfExecutions.length - 1]?.status,
    lastExecUpdated: wfExecutions[wfExecutions.length - 1]?.endedAtUtc,
    previewNodeCount: effectivePreview?.nodes?.length ?? 0,
    hasLivePreview: Boolean(wfRun?.graphPreview?.nodes?.length),
    approvalStep: pendingApproval?.stepId,
    approvalNonce: pendingApproval?.approvalNonce || '',
    approvalArtifacts: pendingApproval?.artifactPaths || [],
    requireNoteOnReject: Boolean(pendingApproval?.requireNoteOnReject),
    approvalErr,
    escalationStep: escalationInfo?.escalatedStepId || '',
    escalationCanApprove: Boolean(escalationInfo?.canApproveOverride),
    escalationFinalTarget: escalationInfo?.finalApproveTargetStepId || '',
    escalationRemediateTarget: escalationInfo?.remediateTargetStepId || '',
    wsFileSig: workspaceFiles.map(f => `${f.relativePath}:${f.updatedAtUtc}`).join('|'),
    attCount: attachments.length,
    analyticsRounds: wfAnalytics?.rounds?.length ?? -1,
    analyticsTokens: wfAnalytics ? `${wfAnalytics.totalInputTokens}:${wfAnalytics.totalOutputTokens}:${wfAnalytics.totalCachedTokens}:${wfAnalytics.totalEstimatedCostUsd}` : '',
    analyticsErr: wfAnalyticsErr || '',
    viewMode: detailDrawerState.detailWfViewMode,
    wfFoldOpen
  });

  if (host.dataset.wfSig === sig) {
    return;
  }

  // 在重新渲染前保存用户在审批/升级裁决意见框中的草稿，避免后台轮询或状态切换冲掉输入。
  const prevNoteEl = (document.getElementById('wfApprovalNote') || document.getElementById('wfEscalationNote')) as HTMLTextAreaElement | null;
  if (prevNoteEl && runId) {
    detailDrawerState.workflowApprovalDraftByRun.set(runId, prevNoteEl.value);
  }
  destroyDetailRuntimeCanvas();
  host.dataset.wfSig = sig;

  let approvalCardHtml = '';
  let approvalMaterials: ApprovalMaterialItem[] = [];
  const approvalStorageDir = pendingApproval?.storageDirPath || escalationInfo?.storageDirPath || payload.detail.storageDirPath || null;
  if (isApprovalWait && runId) {
    const nonce = pendingApproval?.approvalNonce || '';
    const promptText = pendingApproval?.prompt || task.waitReason || '工作流执行至人工审批关卡，请审阅当前产物的质量与范围后决定批准继续或驳回修改。';
    const draftVal = detailDrawerState.workflowApprovalDraftByRun.get(runId) || '';
    approvalMaterials = collectApprovalMaterials(payload, pendingApproval, wfExecutions);
    const materialsHtml = renderApprovalMaterialsHtml(approvalMaterials, approvalStorageDir);
    approvalCardHtml = `
      <div class="wf-approval-card">
        <div class="wf-approval-head">
          <span class="wf-approval-title">⚠ 工作流人工审批关卡</span>
          <span class="action-bar" style="gap:4px;">
            <span class="tag tag-warn">${esc(pendingApproval?.stepId || wfRun?.run?.currentStepId || 'approval')}</span>
            ${pendingApproval?.requireNoteOnReject ? '<span class="tag tag-warn">驳回必填说明</span>' : ''}
          </span>
        </div>
        <div class="wf-approval-prompt">${esc(promptText)}</div>
        ${materialsHtml}
        <textarea id="wfApprovalNote" rows="2" placeholder="${pendingApproval?.requireNoteOnReject ? '填写审批意见（驳回时必须填写原因说明）...' : '填写审批意见或驳回修改指导（驳回时建议填写原因）...'}">${esc(draftVal)}</textarea>
        <div class="action-bar" style="justify-content:space-between;align-items:center;">
          <span class="text-faint" style="font-size:11px;">
            ${nonce
              ? '审批凭证已就绪，点击批准或驳回将立即驱动工作流推进。'
              : approvalErr
                ? `获取审批凭证失败：${esc(approvalErr)}`
                : '正在通过安全通道获取审批凭证 (approvalNonce)…'}
          </span>
          <div class="action-bar">
            ${!nonce ? '<button type="button" class="btn btn-sm" id="actWfRefreshApproval">刷新审批凭证</button>' : ''}
            <button type="button" class="btn btn-danger btn-sm" id="actWfReject" ${nonce ? '' : 'disabled'}>✕ 驳回</button>
            <button type="button" class="btn btn-success btn-sm" id="actWfApprove" ${nonce ? '' : 'disabled'}>✓ 批准并继续</button>
          </div>
        </div>
      </div>
    `;
  } else if (isEscalatedDecision && runId && escalationInfo) {
    const draftVal = detailDrawerState.workflowApprovalDraftByRun.get(runId) || '';
    const syntheticApproval: WorkflowPendingApprovalPayload = {
      runId,
      waitingApproval: false,
      stepId: escalationInfo.escalatedStepId,
      prompt: escalationInfo.reason,
      artifactPaths: escalationInfo.artifactPaths || [],
      storageDirPath: escalationInfo.storageDirPath || payload.detail.storageDirPath || null
    };
    approvalMaterials = collectApprovalMaterials(payload, syntheticApproval, wfExecutions);
    const materialsHtml = renderApprovalMaterialsHtml(approvalMaterials, approvalStorageDir);
    const finalTargetId = escalationInfo.finalApproveTargetStepId || escalationInfo.overrideTargetStepId || '';
    const approveBtnLabel = escalationInfo.autoApproveApprovalStepId
      ? `✓ 人类批准放行（→ ${finalTargetId}）`
      : `✓ 人类豁免放行（→ ${finalTargetId}）`;
    const approveHint = escalationInfo.autoApproveApprovalStepId
      ? `点击批准将由人类直接豁免 ${escalationInfo.escalatedStepId} 并同步批准 ${escalationInfo.autoApproveApprovalStepId}，直接进入 ${finalTargetId}。`
      : (escalationInfo.canApproveOverride
        ? `点击批准将由人类豁免 ${escalationInfo.escalatedStepId} 并推进至 ${finalTargetId}。`
        : '当前升级步骤没有可跳过放行的下游节点，请填写修订意见退回精修或中止工单。');
    approvalCardHtml = `
      <div class="wf-approval-card">
        <div class="wf-approval-head">
          <span class="wf-approval-title">⚠ 工作流熔断升级 · 人类裁决</span>
          <span class="action-bar" style="gap:4px;">
            <span class="tag tag-err">${esc(escalationInfo.escalatedStepId)}</span>
            <span class="tag tag-warn">Escalated</span>
          </span>
        </div>
        <div class="wf-approval-prompt">${esc(escalationInfo.reason || '工作流达到循环上限或触发熔断，请审阅下方取证产物与报告后由人类拍板。')}</div>
        ${materialsHtml}
        <textarea id="wfEscalationNote" rows="2" placeholder="可选填写人类放行说明，或填写具体修订指导意见后点击退回精修...">${esc(draftVal)}</textarea>
        <div class="action-bar" style="justify-content:space-between;align-items:center;">
          <span class="text-faint" style="font-size:11px;">${esc(approveHint)}</span>
          <div class="action-bar">
            ${escalationInfo.canRemediate ? `<button type="button" class="btn btn-warn btn-sm" id="actWfEscRemediate">↩ 带意见退回精修（→ ${esc(escalationInfo.remediateTargetStepId || '')}）</button>` : ''}
            ${escalationInfo.canApproveOverride ? `<button type="button" class="btn btn-success btn-sm" id="actWfEscApprove">${esc(approveBtnLabel)}</button>` : ''}
          </div>
        </div>
      </div>
    `;
  }

  const totalExecuted = wfRun?.run?.totalStepsExecuted ?? 0;
  const runStatusText = wfRun?.run?.status || (task.workflowRunId ? '加载中…' : '待启动');
  const currentRound = wfRun?.run?.currentRound ?? (wfAnalytics?.rounds?.length || 0);
  const canRenderGraph = Boolean(effectivePreview?.nodes?.length);
  const useGraphView = canRenderGraph && detailDrawerState.detailWfViewMode === 'graph';
  const graphVersionBadgeHtml = wfRun?.run
    ? (spliceCount > 0
        ? `<span class="tag tag-splice mono" title="运行期已发生 ${spliceCount} 次热插桩">⚡ v${graphVersion} · ${spliceCount} Splice</span>`
        : `<span class="tag mono" title="编译图版本">v${graphVersion}</span>`)
    : '';
  const analyticsHtml = runId
    ? renderWorkflowRoundAnalyticsHtml(wfAnalytics, {
        loading: !wfAnalytics && !wfAnalyticsErr,
        error: wfAnalyticsErr,
        refreshBtnId: 'actWfRefreshAnalytics',
        budgetExceededTriggered: wfRun?.run?.budgetExceededTriggered
      })
    : '';

  if (approvalHost) {
    approvalHost.innerHTML = approvalCardHtml;
  }

  host.innerHTML = `
    ${approvalHost ? '' : approvalCardHtml}
    <details class="section detail-fold wf-panel-section" id="detailWfFold" ${wfFoldOpen ? 'open' : ''}>
      <summary class="detail-fold-summary">
        <span class="detail-fold-title">⚙️ 工作流执行进度与拓扑</span>
        <span class="detail-fold-meta">
          <code>${esc(task.workflowId || 'Workflow')}</code>
          ${graphVersionBadgeHtml}
          · 状态 <strong>${esc(runStatusText)}</strong>
          · 步数 ${totalExecuted}/${maxSteps}
          ${currentRound > 0 ? ` · R${currentRound}` : ''}
          ${wfRun?.run?.currentStepId ? ` · 当前 <code>${esc(wfRun.run.currentStepId)}</code>` : ''}
        </span>
      </summary>
      <div class="detail-fold-body">
        ${canRenderGraph ? `<div class="action-bar" style="justify-content:flex-end;margin-bottom:6px;"><button type="button" class="btn btn-xs" id="actWfToggleViewMode" title="切换交互式运行态图与精简步骤条">${useGraphView ? '切换精简条' : '切换图视图'}</button></div>` : ''}
        ${useGraphView ? '<div id="detailWfGraphHost"></div>' : renderWorkflowStepProgressHtml(task, wfRun, effectivePreview)}
        ${renderActiveParallelBranchesHtml(wfRun)}
        ${renderWorkflowSpliceHistoryHtml(wfRun)}
        ${renderWorkflowLoopRecordsHtml(wfRun, effectivePreview)}
        ${analyticsHtml}
      </div>
    </details>
  `;

  const mountGraphIfVisible = () => {
    if (!useGraphView || !effectivePreview) return;
    const foldEl = document.getElementById('detailWfFold') as HTMLDetailsElement | null;
    if (foldEl && !foldEl.open) return;
    const graphHost = document.getElementById('detailWfGraphHost');
    if (!graphHost || detailDrawerState.detailRuntimeCanvas) return;
    detailDrawerState.detailRuntimeCanvas = createWorkflowDagCanvas(graphHost, {
      mode: 'runtime',
      direction: 'LR',
      readOnly: true
    });
    detailDrawerState.detailRuntimeCanvas.render(buildDagFromPreview(effectivePreview), {
      direction: 'LR',
      readOnly: true,
      fitIfFirst: true,
      runtimeOverlay: {
        run: wfRun?.run,
        executions: wfExecutions,
        currentPrompt: wfRun?.currentPrompt,
        isApprovalWait,
        onOpenArtifact: (artifactPath) => {
          callbacks.onOpenDocument({
            taskId: task.id,
            taskTitle: task.title,
            relativePath: artifactPath,
            mode: 'preview'
          });
        }
      }
    });
  };

  const wfFoldEl = document.getElementById('detailWfFold') as HTMLDetailsElement | null;
  if (wfFoldEl) {
    wfFoldEl.addEventListener('toggle', () => {
      setDetailFoldOpen(task.id, 'workflow', wfFoldEl.open);
      if (wfFoldEl.open) {
        mountGraphIfVisible();
      }
    });
  }

  document.getElementById('actWfToggleViewMode')?.addEventListener('click', () => {
    detailDrawerState.detailWfViewMode = detailDrawerState.detailWfViewMode === 'graph' ? 'strip' : 'graph';
    delete host.dataset.wfSig;
    renderWorkflowDetailSlot(payload, transport, callbacks, _ctx, _sessionOpenHint);
  });

  document.getElementById('actWfRefreshAnalytics')?.addEventListener('click', () => {
    if (!runId) return;
    detailDrawerState.workflowAnalyticsLastFetchAt.delete(runId);
    detailDrawerState.workflowAnalyticsError.delete(runId);
    void transport.getWorkflowAnalytics({ runId, includeRounds: true })
      .then(res => {
        detailDrawerState.workflowAnalyticsCache.set(runId, res);
        detailDrawerState.workflowAnalyticsLastFetchAt.set(runId, Date.now());
        if (detailDrawerState.mountedTaskId === task.id) {
          delete host.dataset.wfSig;
          renderWorkflowDetailSlot(payload, transport, callbacks, _ctx, _sessionOpenHint);
        }
      })
      .catch(err => {
        detailDrawerState.workflowAnalyticsError.set(runId, (err as Error).message);
        if (detailDrawerState.mountedTaskId === task.id) {
          delete host.dataset.wfSig;
          renderWorkflowDetailSlot(payload, transport, callbacks, _ctx, _sessionOpenHint);
        }
      });
  });

  mountGraphIfVisible();

  host.querySelectorAll<HTMLButtonElement>('[data-focus-splice-step]').forEach(btn => {
    btn.onclick = () => {
      const sid = btn.dataset.focusSpliceStep;
      if (!sid) return;
      if (wfFoldEl && !wfFoldEl.open) {
        wfFoldEl.open = true;
        setDetailFoldOpen(task.id, 'workflow', true);
      }
      if (detailDrawerState.detailWfViewMode !== 'graph' && canRenderGraph) {
        detailDrawerState.detailWfViewMode = 'graph';
        delete host.dataset.wfSig;
        renderWorkflowDetailSlot(payload, transport, callbacks, _ctx, _sessionOpenHint);
      }
      mountGraphIfVisible();
      detailDrawerState.detailRuntimeCanvas?.centerOnNodes([sid]);
    };
  });

  if ((isApprovalWait || isEscalatedDecision) && runId) {
    const approvalScope = approvalHost || host;
    const openMaterialImage = (item: ApprovalMaterialItem) => {
      if (item.attachment) {
        void openImageLightbox(item.attachment, transport);
        return;
      }
      if (item.fileInfo) {
        const f = item.fileInfo;
        void transport.getTaskFileUrl(task.id, f.relativePath, f.mimeType).then(url => {
          const fakeAtt: TaskAttachment = {
            id: f.attachmentId || `file:${task.id}:${f.relativePath}`,
            taskId: task.id,
            ownerKind: 'Task',
            fileName: f.fileName,
            mimeType: f.mimeType,
            sizeBytes: f.sizeBytes,
            isImage: true,
            storagePath: f.storagePath,
            relativePath: f.relativePath,
            createdAtUtc: f.updatedAtUtc,
            downloadUrl: url
          };
          void openImageLightbox(fakeAtt, transport, url);
        }).catch(err => showToast(`打开图片预览失败：${(err as Error).message}`));
      }
    };

    // 异步加载送审图片缩略图
    approvalScope.querySelectorAll<HTMLImageElement>('img[data-approval-lazy-img]').forEach(img => {
      const idx = Number(img.dataset.approvalLazyImg);
      const item = approvalMaterials[idx];
      if (!item) return;
      if (item.attachment) {
        const cachedUrl = transport.getCachedAttachmentPreviewUrl(item.attachment);
        if (cachedUrl) {
          img.src = cachedUrl;
        } else {
          void transport.getAttachmentPreviewUrl(item.attachment).then(url => {
            img.src = url;
          }).catch(() => {});
        }
      } else if (item.fileInfo) {
        void transport.getTaskFileUrl(task.id, item.fileInfo.relativePath, item.fileInfo.mimeType).then(url => {
          img.src = url;
        }).catch(() => {});
      }
    });

    approvalScope.querySelectorAll<HTMLElement>('[data-approval-open-img]').forEach(el => {
      el.onclick = (ev) => {
        ev.preventDefault();
        const idx = Number(el.dataset.approvalOpenImg);
        const item = approvalMaterials[idx];
        if (item) openMaterialImage(item);
      };
    });

    approvalScope.querySelectorAll<HTMLElement>('[data-approval-open-mat]').forEach(el => {
      el.onclick = (ev) => {
        ev.preventDefault();
        const idx = Number(el.dataset.approvalOpenMat);
        const item = approvalMaterials[idx];
        if (!item) return;
        if (item.isImage && (item.fileInfo || item.attachment)) {
          openMaterialImage(item);
          return;
        }
        if (item.relativePath && item.isText) {
          callbacks.onOpenDocument({
            taskId: task.id,
            taskTitle: task.title,
            relativePath: item.relativePath,
            mode: 'preview',
            readOnly: true
          });
          return;
        }
        if (item.fileInfo) {
          void transport.downloadTaskFile(task.id, item.fileInfo.relativePath, item.fileInfo.fileName)
            .catch(err => showToast(`下载失败：${(err as Error).message}`));
          return;
        }
        if (item.attachment) {
          void transport.downloadAttachment(item.attachment)
            .catch(err => showToast(`下载失败：${(err as Error).message}`));
          return;
        }
        if (item.rawPath) {
          copyTextWithToast(item.rawPath, '已复制材料路径');
        }
      };
    });

    approvalScope.querySelectorAll<HTMLButtonElement>('[data-approval-dl-mat]').forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.approvalDlMat);
        const item = approvalMaterials[idx];
        if (!item) return;
        if (item.fileInfo) {
          void transport.downloadTaskFile(task.id, item.fileInfo.relativePath, item.fileInfo.fileName)
            .catch(err => showToast(`下载失败：${(err as Error).message}`));
        } else if (item.attachment) {
          void transport.downloadAttachment(item.attachment)
            .catch(err => showToast(`下载失败：${(err as Error).message}`));
        }
      };
    });

    approvalScope.querySelectorAll<HTMLButtonElement>('[data-approval-copy-mat]').forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.approvalCopyMat);
        const item = approvalMaterials[idx];
        if (item?.rawPath) copyTextWithToast(item.rawPath, '已复制送审材料路径');
      };
    });

    const openFolderBtn = approvalScope.querySelector<HTMLButtonElement>('#actWfApprovalOpenFolder');
    if (openFolderBtn) {
      openFolderBtn.onclick = () => {
        void transport.openTaskStorageFolder(task.id)
          .then(res => showToast(res.message || `已打开工单 #${task.id} 文件空间`))
          .catch(err => showToast(`打开文件空间失败：${(err as Error).message}`));
      };
    }

    const copyFolderBtn = approvalScope.querySelector<HTMLButtonElement>('#actWfApprovalCopyFolder');
    if (copyFolderBtn && approvalStorageDir) {
      copyFolderBtn.onclick = () => copyTextWithToast(approvalStorageDir, '已复制文件空间路径');
    }

    const noteEl = document.getElementById('wfApprovalNote') as HTMLTextAreaElement | null;
    if (noteEl) {
      noteEl.oninput = () => {
        detailDrawerState.workflowApprovalDraftByRun.set(runId, noteEl.value);
      };
    }

    const refreshApprovalMetadata = () => {
      clearWorkflowApprovalCacheForRun(runId);
      const key = getWorkflowApprovalCacheKey(runId, detailDrawerState.workflowRunCache.get(runId));
      void transport.getWorkflowApproval(runId).then(res => {
        detailDrawerState.workflowApprovalCache.set(key, res);
        detailDrawerState.workflowApprovalError.delete(key);
        try {
          renderWorkflowDetailSlot(payload, transport, callbacks, _ctx, _sessionOpenHint);
        } catch (renderErr) {
          showToast(`刷新工作流视图失败：${(renderErr as Error).message}`);
        }
      }).catch(err => {
        detailDrawerState.workflowApprovalError.set(key, (err as Error).message);
        try {
          renderWorkflowDetailSlot(payload, transport, callbacks, _ctx, _sessionOpenHint);
        } catch {
          // ignore render errors during error recovery
        }
      });
    };

    const refreshBtn = document.getElementById('actWfRefreshApproval') as HTMLButtonElement | null;
    if (refreshBtn) {
      refreshBtn.onclick = refreshApprovalMetadata;
    }

    const resolveApproval = async (approved: boolean) => {
      const approveBtn = document.getElementById('actWfApprove') as HTMLButtonElement | null;
      const rejectBtn = document.getElementById('actWfReject') as HTMLButtonElement | null;
      try {
        const currentRun = detailDrawerState.workflowRunCache.get(runId);
        const currentKey = getWorkflowApprovalCacheKey(runId, currentRun);
        const latestApproval = detailDrawerState.workflowApprovalCache.get(currentKey) || currentRun?.pendingApproval;
        const nonce = latestApproval?.approvalNonce;
        if (!nonce) {
          showToast('尚未获取到审批凭证 (approvalNonce)，请稍候或点击刷新审批凭证');
          return;
        }
        const noteElNow = document.getElementById('wfApprovalNote') as HTMLTextAreaElement | null;
        const note = noteElNow?.value.trim() || undefined;
        if (!approved && latestApproval?.requireNoteOnReject && !note) {
          showToast('该审批步骤要求驳回时必须填写原因说明');
          noteElNow?.focus();
          return;
        }
        if (approveBtn) approveBtn.disabled = true;
        if (rejectBtn) rejectBtn.disabled = true;
        await transport.resolveWorkflowApproval(runId, {
          approved,
          approvalNonce: nonce,
          note,
          expectedTaskRevision: task.revision
        });
        detailDrawerState.workflowApprovalDraftByRun.delete(runId);
        clearWorkflowApprovalCacheForRun(runId);
        detailDrawerState.workflowRunLastFetchAt.delete(runId);
        showToast(approved ? '已批准工作流审批，工作流将继续推进' : '已驳回当前工作流步骤');
        await callbacks.onRefresh();
      } catch (err) {
        const handled = await handleStaleRevisionConflict(err, {
          actionLabel: `工作流审批（工单 #${task.id}）`,
          onRefresh: () => callbacks.onRefresh()
        });
        if (!handled) {
          showToast(`工作流审批操作失败：${(err as Error).message}`);
        }
        clearWorkflowApprovalCacheForRun(runId);
        detailDrawerState.workflowRunLastFetchAt.delete(runId);
        refreshApprovalMetadata();
        if (approveBtn) approveBtn.disabled = false;
        if (rejectBtn) rejectBtn.disabled = false;
      }
    };

    const approveBtn = document.getElementById('actWfApprove');
    if (approveBtn) approveBtn.onclick = () => { void resolveApproval(true); };
    const rejectBtn = document.getElementById('actWfReject');
    if (rejectBtn) rejectBtn.onclick = () => { void resolveApproval(false); };

    const escNoteEl = document.getElementById('wfEscalationNote') as HTMLTextAreaElement | null;
    if (escNoteEl) {
      escNoteEl.oninput = () => {
        detailDrawerState.workflowApprovalDraftByRun.set(runId, escNoteEl.value);
      };
    }

    const resolveEscalation = async (decision: 'approve' | 'remediate') => {
      const escApproveBtn = document.getElementById('actWfEscApprove') as HTMLButtonElement | null;
      const escRemediateBtn = document.getElementById('actWfEscRemediate') as HTMLButtonElement | null;
      try {
        const noteNow = (document.getElementById('wfEscalationNote') as HTMLTextAreaElement | null)?.value.trim() || undefined;
        if (escApproveBtn) escApproveBtn.disabled = true;
        if (escRemediateBtn) escRemediateBtn.disabled = true;
        await transport.resolveWorkflowEscalation(runId, {
          decision,
          note: noteNow,
          autoApprovePreDeliveryApproval: true,
          expectedTaskRevision: task.revision
        });
        detailDrawerState.workflowApprovalDraftByRun.delete(runId);
        detailDrawerState.workflowRunLastFetchAt.delete(runId);
        showToast(decision === 'approve'
          ? '人类升级裁决已批准放行，工作流将继续推进交付'
          : '已附带意见退回精修步骤继续执行');
        await callbacks.onRefresh();
      } catch (err) {
        const handled = await handleStaleRevisionConflict(err, {
          actionLabel: `工作流升级裁决（工单 #${task.id}）`,
          onRefresh: () => callbacks.onRefresh()
        });
        if (!handled) {
          showToast(`工作流升级裁决失败：${(err as Error).message}`);
        }
        detailDrawerState.workflowRunLastFetchAt.delete(runId);
        if (escApproveBtn) escApproveBtn.disabled = false;
        if (escRemediateBtn) escRemediateBtn.disabled = false;
      }
    };

    const escApproveBtn = document.getElementById('actWfEscApprove');
    if (escApproveBtn) escApproveBtn.onclick = () => { void resolveEscalation('approve'); };
    const escRemediateBtn = document.getElementById('actWfEscRemediate');
    if (escRemediateBtn) escRemediateBtn.onclick = () => { void resolveEscalation('remediate'); };
  }
}

export async function hydrateWorkflowData(
  payload: TaskDetailPayload,
  transport: BoardTransport,
  onHydrated: (runUpdated: boolean) => void
): Promise<void> {
  const task = payload.detail.task;
  const isWorkflowTask = task.executionMode === 'Workflow' || Boolean(task.workflowId || task.workflowRunId);
  if (!isWorkflowTask) return;

  const tasks: Array<Promise<boolean>> = [];

  if (task.workflowId && !detailDrawerState.workflowPreviewCache.has(task.workflowId)) {
    const key = `preview:${task.workflowId}`;
    if (!detailDrawerState.workflowFetchInFlight.has(key)) {
      detailDrawerState.workflowFetchInFlight.add(key);
      tasks.push(
        transport.validateWorkflow(task.workflowId)
          .then(res => {
            detailDrawerState.workflowPreviewCache.set(task.workflowId!, res);
            return true;
          })
          .catch(() => false)
          .finally(() => { detailDrawerState.workflowFetchInFlight.delete(key); })
      );
    }
  }

  let runUpdated = false;
  if (task.workflowRunId) {
    const runId = task.workflowRunId;
    const cachedRun = detailDrawerState.workflowRunCache.get(runId);
    const lastAt = detailDrawerState.workflowRunLastFetchAt.get(runId) || 0;
    const isTerminalTask = ['Done', 'Cancelled'].includes(task.status);
    const shouldRefreshRun = !cachedRun || (!isTerminalTask && Date.now() - lastAt > 3000);
    if (shouldRefreshRun) {
      const key = `run:${runId}`;
      if (!detailDrawerState.workflowFetchInFlight.has(key)) {
        detailDrawerState.workflowFetchInFlight.add(key);
        detailDrawerState.workflowRunLastFetchAt.set(runId, Date.now());
        tasks.push(
          transport.getWorkflowRun(runId)
            .then(res => {
              if (!res?.run) return false;
              detailDrawerState.workflowRunCache.set(runId, res);
              if (res.run.status !== 'WaitingApproval' && !res.run.waitingApproval) {
                clearWorkflowApprovalCacheForRun(runId);
              } else if (res.pendingApproval?.approvalNonce) {
                const approvalKey = getWorkflowApprovalCacheKey(runId, res);
                detailDrawerState.workflowApprovalCache.set(approvalKey, res.pendingApproval);
                detailDrawerState.workflowApprovalError.delete(approvalKey);
              }
              runUpdated = true;
              return true;
            })
            .catch(() => false)
            .finally(() => { detailDrawerState.workflowFetchInFlight.delete(key); })
        );
      }
    }

    const cachedAnalytics = detailDrawerState.workflowAnalyticsCache.get(runId);
    const lastAnalyticsAt = detailDrawerState.workflowAnalyticsLastFetchAt.get(runId) || 0;
    const shouldRefreshAnalytics = !cachedAnalytics || (!isTerminalTask && Date.now() - lastAnalyticsAt > 5000);
    if (shouldRefreshAnalytics) {
      const aKey = `analytics:${runId}`;
      if (!detailDrawerState.workflowFetchInFlight.has(aKey)) {
        detailDrawerState.workflowFetchInFlight.add(aKey);
        detailDrawerState.workflowAnalyticsLastFetchAt.set(runId, Date.now());
        tasks.push(
          transport.getWorkflowAnalytics({ runId, includeRounds: true })
            .then(res => {
              detailDrawerState.workflowAnalyticsCache.set(runId, res);
              detailDrawerState.workflowAnalyticsError.delete(runId);
              return true;
            })
            .catch(err => {
              detailDrawerState.workflowAnalyticsError.set(runId, (err as Error).message);
              return true;
            })
            .finally(() => { detailDrawerState.workflowFetchInFlight.delete(aKey); })
        );
      }
    }

    const isApprovalWait = task.status === 'Waiting' && task.waitKind === 'WorkflowApproval';
    if (isApprovalWait) {
      const currentRun = detailDrawerState.workflowRunCache.get(runId);
      const approvalKey = getWorkflowApprovalCacheKey(runId, currentRun);
      const hasNonce = Boolean(currentRun?.pendingApproval?.approvalNonce || detailDrawerState.workflowApprovalCache.get(approvalKey)?.approvalNonce);
      const appKey = `approval:${approvalKey}`;
      if (!hasNonce && !detailDrawerState.workflowFetchInFlight.has(appKey)) {
        detailDrawerState.workflowFetchInFlight.add(appKey);
        tasks.push(
          transport.getWorkflowApproval(runId)
            .then(res => {
              const latestKey = getWorkflowApprovalCacheKey(runId, detailDrawerState.workflowRunCache.get(runId));
              detailDrawerState.workflowApprovalCache.set(latestKey, res);
              detailDrawerState.workflowApprovalError.delete(latestKey);
              return true;
            })
            .catch(err => {
              const latestKey = getWorkflowApprovalCacheKey(runId, detailDrawerState.workflowRunCache.get(runId));
              detailDrawerState.workflowApprovalError.set(latestKey, (err as Error).message);
              return true;
            })
            .finally(() => { detailDrawerState.workflowFetchInFlight.delete(appKey); })
        );
      }
    } else {
      clearWorkflowApprovalCacheForRun(runId);
    }
  }

  if (tasks.length === 0) return;
  try {
    const results = await Promise.all(tasks);
    if (detailDrawerState.mountedTaskId !== task.id) return;
    if (results.some(Boolean)) {
      onHydrated(runUpdated);
    }
  } catch (err) {
    showToast(`同步工作流详情失败：${(err as Error).message}`);
  }
}
