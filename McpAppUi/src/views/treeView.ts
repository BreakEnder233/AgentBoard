import type { BoardPayload, TagItem, TaskItem } from '../types';
import { STATUS_LABELS, esc, shortHash } from '../utils';
import { computeFallbackSubtaskProgress, renderSubtaskProgressBar } from '../components/subtaskProgressBar';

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

  for (const list of childrenByParent.values()) {
    list.sort((a, b) => b.priority - a.priority || a.id - b.id);
  }

  const visited = new Set<number>();

  const serverProgress = boardState.snapshot.subtaskProgressByTaskId || {};

  const renderNode = (task: TaskItem, depth: number): string => {
    if (visited.has(task.id)) return '';
    visited.add(task.id);
    const children = childrenByParent.get(task.id) || [];
    const progress = serverProgress[String(task.id)] || computeFallbackSubtaskProgress(children);
    const progressBadge = renderSubtaskProgressBar(progress, 'tree');
    const tagPills = (task.tagIds || []).map(id => {
      const tg = tagById.get(id);
      return tg ? `<span class="tag tag-custom" style="border-color:${esc(tg.color)};color:${esc(tg.color)};">${esc(tg.name)}</span>` : '';
    }).join('');
    const depsText = task.dependencyIds?.length
      ? `<span class="tag">前置: ${task.dependencyIds.map(id => `#${id}`).join(', ')}</span>`
      : '';
    const hashBadge = task.mergedCommitHash
      ? `<span class="tag tag-hash">${esc(shortHash(task.mergedCommitHash))}</span>`
      : task.deliveredBranchHash
        ? `<span class="tag tag-branch">分支@${esc(shortHash(task.deliveredBranchHash))}</span>`
        : '';

    return `
      <div class="tree-node" style="margin-left:${depth * 22}px;">
        <div class="tree-node-card" data-task-id="${task.id}">
          <div class="tree-node-left">
            <span class="status-badge st-${esc(task.status)}">${esc(STATUS_LABELS[task.status] || task.status)}</span>
            <span class="task-id">#${task.id}</span>
            <strong class="tree-node-title">${esc(task.title)}</strong>
          </div>
          <div class="tree-node-right">
            <span class="tag tag-prio">P${task.priority}</span>
            <span class="tag">${esc(task.model)}</span>
            ${progressBadge}
            ${tagPills}
            ${depsText}
            ${hashBadge}
            <button class="btn btn-sm tree-add-sub" data-parent-id="${task.id}" title="在此工单下派发子单">+ 子单</button>
          </div>
        </div>
        ${children.map(c => renderNode(c, depth + 1)).join('')}
      </div>
    `;
  };

  const roots = childrenByParent.get(null) || [];
  const html = roots.length > 0
    ? roots.map(r => renderNode(r, 0)).join('')
    : '<div class="empty-col" style="padding:28px;text-align:center;">当前筛选条件下暂无工单。</div>';

  container.innerHTML = `
    <div class="timeline-card">
      <div class="timeline-card-header">
        <h3>父子工单拆解与依赖树（共 ${tasks.length} 条）</h3>
        <span class="task-id">父子层级表达拆解关系，标签颜色表达工单类型</span>
      </div>
      <div class="tree-list">${html}</div>
    </div>
  `;

  container.querySelectorAll<HTMLElement>('.tree-node-card').forEach(el => {
    el.onclick = () => onSelectTask(Number(el.dataset.taskId));
  });
  container.querySelectorAll<HTMLButtonElement>('.tree-add-sub').forEach(btn => {
    btn.onclick = (ev) => {
      ev.stopPropagation();
      onCreateSubtask(Number(btn.dataset.parentId));
    };
  });
}
