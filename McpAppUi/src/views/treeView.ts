import type { BoardPayload, TagItem, TaskItem } from '../types';
import { STATUS_LABELS, esc, shortHash } from '../utils';
import { topoSortSiblings } from '../utils/topoSort';
import { computeFallbackSubtaskProgress, renderSubtaskProgressBar } from '../components/subtaskProgressBar';

type TreeSortMode = 'topo' | 'priority';
let currentSortMode: TreeSortMode = 'topo';

function renderDepPill(depId: number, taskMap: Map<number, TaskItem>, isExternal: boolean): string {
  const dep = taskMap.get(depId);
  if (!dep) {
    return `<button type="button" class="dep-pill ${isExternal ? 'dep-pill-ext' : ''}" data-tree-jump="${depId}" title="查看前置工单 #${depId}">${isExternal ? '↗ ' : '← '}#${depId}</button>`;
  }
  const isDone = dep.status === 'Done';
  const cls = isDone ? 'dep-pill-done' : isExternal ? 'dep-pill-ext' : 'dep-pill-wait';
  const icon = isDone ? '✓' : isExternal ? '↗' : '⏳';
  const tip = `${isExternal ? '外部前置' : '同级前置'} #${dep.id} [${STATUS_LABELS[dep.status] || dep.status}] ${dep.title}`;
  return `<button type="button" class="dep-pill ${cls}" data-tree-jump="${dep.id}" title="${esc(tip)}">${icon} #${dep.id}</button>`;
}

export function renderTreeView(
  container: HTMLElement,
  boardState: BoardPayload,
  onSelectTask: (taskId: number) => void,
  onCreateSubtask: (parentTaskId: number) => void
): void {
  container.className = 'tree-page';
  const tasks = boardState.snapshot.tasks;
  const tagById = new Map<number, TagItem>(boardState.snapshot.tags.map(t => [t.id, t]));
  const taskMap = new Map<number, TaskItem>(tasks.map(t => [t.id, t]));
  const childrenByParent = new Map<number | null, TaskItem[]>();

  for (const t of tasks) {
    const pid = t.parentTaskId && taskMap.has(t.parentTaskId) ? t.parentTaskId : null;
    const list = childrenByParent.get(pid) || [];
    list.push(t);
    childrenByParent.set(pid, list);
  }

  const visited = new Set<number>();
  const serverProgress = boardState.snapshot.subtaskProgressByTaskId || {};

  const renderGroup = (siblings: TaskItem[], isRootLevel: boolean): string => {
    if (siblings.length === 0) return '';

    if (currentSortMode === 'priority') {
      const sorted = [...siblings].sort((a, b) => b.priority - a.priority || a.id - b.id);
      return sorted.map(task => renderNode(task, null, false)).join('');
    }

    const topo = topoSortSiblings(siblings, taskMap);
    const showWaveHeaders = topo.hasInternalDeps && topo.waveCount > 1 && !isRootLevel;
    const waveCounts = new Map<number, number>();
    for (const n of topo.nodes) {
      waveCounts.set(n.waveIndex, (waveCounts.get(n.waveIndex) || 0) + 1);
    }

    let lastWave = -1;
    const chunks: string[] = [];

    if (topo.hasCycle) {
      chunks.push('<div class="banner banner-err" style="margin:4px 0;">⚠ 检测到同级依赖存在环路，已自动将异常节点顺延至末尾展示。</div>');
    }

    for (const node of topo.nodes) {
      if (showWaveHeaders && node.waveIndex !== lastWave) {
        lastWave = node.waveIndex;
        const cnt = waveCounts.get(node.waveIndex) || 1;
        const label = node.inCycle
          ? '依赖环兜底'
          : `阶段 ${node.waveIndex + 1}${cnt > 1 ? ` · 可并行 ×${cnt}` : ''}`;
        chunks.push(`
          <div class="tree-wave-banner">
            <span class="wave-pill">${esc(label)}</span>
            ${node.waveIndex > 0 && !node.inCycle ? '<span class="text-faint">等待前置阶段完成</span>' : ''}
          </div>
        `);
      }

      const waveBadge = topo.hasInternalDeps && !showWaveHeaders
        ? `S${node.waveIndex + 1}`
        : null;
      chunks.push(renderNode(node.task, waveBadge, node.inCycle, node.inSiblingDeps, node.externalDeps));
    }

    return chunks.join('');
  };

  const renderNode = (
    task: TaskItem,
    waveBadge: string | null,
    inCycle: boolean,
    inSiblingDeps: number[] = [],
    externalDeps: number[] = []
  ): string => {
    if (visited.has(task.id)) return '';
    visited.add(task.id);
    const children = childrenByParent.get(task.id) || [];
    const progress = serverProgress[String(task.id)] || computeFallbackSubtaskProgress(children);
    const progressBadge = renderSubtaskProgressBar(progress, 'tree');
    const tagPills = (task.tagIds || []).map(id => {
      const tg = tagById.get(id);
      return tg ? `<span class="tag tag-custom" style="border-color:${esc(tg.color)};color:${esc(tg.color)};">${esc(tg.name)}</span>` : '';
    }).join('');

    const allDeps = currentSortMode === 'topo'
      ? [
          ...inSiblingDeps.map(id => renderDepPill(id, taskMap, false)),
          ...externalDeps.map(id => renderDepPill(id, taskMap, true))
        ]
      : (task.dependencyIds || []).map(id => renderDepPill(id, taskMap, false));

    const depsHtml = allDeps.length > 0 ? allDeps.join('') : '';
    const hashBadge = task.mergedCommitHash
      ? `<span class="tag tag-hash">${esc(shortHash(task.mergedCommitHash))}</span>`
      : task.deliveredBranchHash
        ? `<span class="tag tag-branch">分支@${esc(shortHash(task.deliveredBranchHash))}</span>`
        : '';

    const cardCls = task.status === 'Failed'
      ? 'is-failed'
      : task.status === 'PlanReady'
        ? 'is-plan'
        : '';
    const keyCls = task.status === 'Failed' ? 'task-key-err' : task.status === 'PlanReady' ? 'task-key-warn' : '';
    const childrenHtml = children.length > 0
      ? `<div class="tree-children">${renderGroup(children, false)}</div>`
      : '';

    return `
      <div class="tree-node">
        <div class="tree-node-card ${cardCls} ${inCycle ? 'is-cycle' : ''}" data-task-id="${task.id}">
          <div class="tree-node-left">
            ${waveBadge ? `<span class="wave-pill">${esc(waveBadge)}</span>` : ''}
            <span class="task-key task-key-sm ${keyCls}">#${task.id}</span>
            <span class="status-badge st-${esc(task.status)}">${esc(STATUS_LABELS[task.status] || task.status)}</span>
            <strong class="tree-node-title">${esc(task.title)}</strong>
          </div>
          <div class="tree-node-right">
            ${depsHtml}
            ${progressBadge}
            ${tagPills}
            ${hashBadge}
            <span class="text-faint mono">P${task.priority}</span>
            <button type="button" class="btn btn-ghost btn-xs tree-add-sub" data-parent-id="${task.id}" title="在此工单下派发子单">+ 子单</button>
          </div>
        </div>
        ${childrenHtml}
      </div>
    `;
  };

  const roots = childrenByParent.get(null) || [];
  const html = roots.length > 0
    ? renderGroup(roots, true)
    : '<div class="empty-col" style="padding:28px;">当前筛选条件下暂无工单。</div>';

  container.innerHTML = `
    <div class="tree-card">
      <div class="tree-header">
        <div>
          <h3>父子工单拆解与依赖树（共 ${tasks.length} 条）</h3>
          <span class="text-muted">子单默认按前置依赖拓扑分阶段排列，绿勾表示前置已满足、橙色表示等待中、蓝色为跨父单依赖</span>
        </div>
        <div class="view-switch">
          <button type="button" class="view-btn ${currentSortMode === 'topo' ? 'active' : ''}" data-tree-sort="topo">拓扑顺序</button>
          <button type="button" class="view-btn ${currentSortMode === 'priority' ? 'active' : ''}" data-tree-sort="priority">按优先级</button>
        </div>
      </div>
      <div class="tree-list">${html}</div>
    </div>
  `;

  container.querySelectorAll<HTMLButtonElement>('[data-tree-sort]').forEach(btn => {
    btn.onclick = () => {
      currentSortMode = (btn.dataset.treeSort as TreeSortMode) || 'topo';
      renderTreeView(container, boardState, onSelectTask, onCreateSubtask);
    };
  });

  container.querySelectorAll<HTMLElement>('.tree-node-card').forEach(el => {
    el.onclick = () => onSelectTask(Number(el.dataset.taskId));
  });

  container.querySelectorAll<HTMLButtonElement>('[data-tree-jump]').forEach(btn => {
    btn.onclick = (ev) => {
      ev.stopPropagation();
      onSelectTask(Number(btn.dataset.treeJump));
    };
  });

  container.querySelectorAll<HTMLButtonElement>('.tree-add-sub').forEach(btn => {
    btn.onclick = (ev) => {
      ev.stopPropagation();
      onCreateSubtask(Number(btn.dataset.parentId));
    };
  });
}
