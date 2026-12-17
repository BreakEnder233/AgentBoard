import type { TaskItem } from '../types';

export interface TopoSortedNode {
  task: TaskItem;
  waveIndex: number;
  inSiblingDeps: number[];
  indirectSiblingDeps: number[];
  externalDeps: number[];
  inCycle: boolean;
}

export interface TopoSortResult {
  nodes: TopoSortedNode[];
  waveCount: number;
  hasInternalDeps: boolean;
  hasCycle: boolean;
}

function compareStable(a: TaskItem, b: TaskItem): number {
  return (b.priority ?? 0) - (a.priority ?? 0) || a.id - b.id;
}

/**
 * 基于分层 Kahn 算法的稳定拓扑排序：
 * - 严格按兄弟间依赖分层（waveIndex = max(前置兄弟 waveIndex) + 1）
 * - 支持穿透跨父单的间接依赖（如 子单A -> 外部单X -> 子单C）
 * - 同层按优先级降序 + 编号升序保持稳定不跳动
 * - 若历史脏数据存在局部环，安全兜底放至末尾并标记 inCycle
 */
export function topoSortSiblings(
  siblings: TaskItem[],
  allTasksById?: Map<number, TaskItem>
): TopoSortResult {
  if (siblings.length <= 1) {
    return {
      nodes: siblings.map(task => ({
        task,
        waveIndex: 0,
        inSiblingDeps: [],
        indirectSiblingDeps: [],
        externalDeps: (task.dependencyIds || []).filter(id => id !== task.id),
        inCycle: false
      })),
      waveCount: siblings.length > 0 ? 1 : 0,
      hasInternalDeps: false,
      hasCycle: false
    };
  }

  const siblingSet = new Set<number>(siblings.map(t => t.id));
  const siblingMap = new Map<number, TaskItem>(siblings.map(t => [t.id, t]));

  const inSiblingDepsMap = new Map<number, number[]>();
  const indirectDepsMap = new Map<number, number[]>();
  const externalDepsMap = new Map<number, number[]>();
  const inDegree = new Map<number, number>();
  const dependents = new Map<number, number[]>();

  for (const t of siblings) {
    inSiblingDepsMap.set(t.id, []);
    indirectDepsMap.set(t.id, []);
    externalDepsMap.set(t.id, []);
    inDegree.set(t.id, 0);
    dependents.set(t.id, []);
  }

  // 记忆化查找某个外部节点向上可达的本同级集合祖先，用于跨父穿透。
  const reachableSiblingsCache = new Map<number, Set<number>>();
  const findReachableSiblings = (nodeId: number, visiting: Set<number>): Set<number> => {
    const cached = reachableSiblingsCache.get(nodeId);
    if (cached) return cached;
    if (visiting.has(nodeId)) return new Set<number>();

    visiting.add(nodeId);
    const result = new Set<number>();
    const node = allTasksById?.get(nodeId);
    if (node) {
      for (const depId of node.dependencyIds || []) {
        if (siblingSet.has(depId)) {
          result.add(depId);
        } else {
          for (const anc of findReachableSiblings(depId, visiting)) {
            result.add(anc);
          }
        }
      }
    }
    visiting.delete(nodeId);
    reachableSiblingsCache.set(nodeId, result);
    return result;
  };

  let hasInternalDeps = false;

  for (const t of siblings) {
    const edgeSources = new Set<number>();
    const directList = inSiblingDepsMap.get(t.id)!;
    const indirectList = indirectDepsMap.get(t.id)!;
    const externalList = externalDepsMap.get(t.id)!;

    for (const depId of t.dependencyIds || []) {
      if (depId === t.id) continue;
      if (siblingSet.has(depId)) {
        if (!directList.includes(depId)) directList.push(depId);
        edgeSources.add(depId);
      } else {
        if (!externalList.includes(depId)) externalList.push(depId);
        if (allTasksById) {
          const indirectAncestors = findReachableSiblings(depId, new Set<number>());
          for (const anc of indirectAncestors) {
            if (anc !== t.id && !directList.includes(anc) && !indirectList.includes(anc)) {
              indirectList.push(anc);
              edgeSources.add(anc);
            }
          }
        }
      }
    }

    for (const srcId of edgeSources) {
      hasInternalDeps = true;
      dependents.get(srcId)!.push(t.id);
      inDegree.set(t.id, (inDegree.get(t.id) || 0) + 1);
    }
  }

  const wave = new Map<number, number>();
  const ready: TaskItem[] = [];
  for (const t of siblings) {
    wave.set(t.id, 0);
    if ((inDegree.get(t.id) || 0) === 0) {
      ready.push(t);
    }
  }

  const sortReady = () => {
    ready.sort((a, b) => (wave.get(a.id) || 0) - (wave.get(b.id) || 0) || compareStable(a, b));
  };
  sortReady();

  const orderedIds: number[] = [];
  while (ready.length > 0) {
    const current = ready.shift()!;
    orderedIds.push(current.id);
    const curWave = wave.get(current.id) || 0;

    let pushed = false;
    for (const nextId of dependents.get(current.id) || []) {
      const nextWave = Math.max(wave.get(nextId) || 0, curWave + 1);
      wave.set(nextId, nextWave);
      const deg = (inDegree.get(nextId) || 0) - 1;
      inDegree.set(nextId, deg);
      if (deg === 0) {
        ready.push(siblingMap.get(nextId)!);
        pushed = true;
      }
    }
    if (pushed) {
      sortReady();
    }
  }

  const placed = new Set<number>(orderedIds);
  const maxWaveSoFar = orderedIds.reduce((m, id) => Math.max(m, wave.get(id) || 0), 0);
  const remaining = siblings.filter(t => !placed.has(t.id));
  const hasCycle = remaining.length > 0;

  if (hasCycle) {
    remaining.sort((a, b) => (inDegree.get(a.id) || 0) - (inDegree.get(b.id) || 0) || compareStable(a, b));
  }

  const nodes: TopoSortedNode[] = [];
  for (const id of orderedIds) {
    nodes.push({
      task: siblingMap.get(id)!,
      waveIndex: wave.get(id) || 0,
      inSiblingDeps: inSiblingDepsMap.get(id) || [],
      indirectSiblingDeps: indirectDepsMap.get(id) || [],
      externalDeps: externalDepsMap.get(id) || [],
      inCycle: false
    });
  }

  const cycleWave = orderedIds.length > 0 ? maxWaveSoFar + 1 : 0;
  for (const t of remaining) {
    nodes.push({
      task: t,
      waveIndex: cycleWave,
      inSiblingDeps: inSiblingDepsMap.get(t.id) || [],
      indirectSiblingDeps: indirectDepsMap.get(t.id) || [],
      externalDeps: externalDepsMap.get(t.id) || [],
      inCycle: true
    });
  }

  const waveCount = nodes.length > 0 ? Math.max(...nodes.map(n => n.waveIndex)) + 1 : 0;
  return { nodes, waveCount, hasInternalDeps, hasCycle };
}
