import type {
  WorkflowDefinition,
  WorkflowDefinitionInputSpec,
  WorkflowStepDefinition
} from '../types';
import { isBuiltinTerminalTarget, normalizeStepKind, type DanglingEdgeInfo } from './dagLayout';

export const WORKFLOW_CLIPBOARD_TYPE = 'agentboard.workflow.nodes.v1' as const;
const CLIPBOARD_STORAGE_KEY = 'agentboard.workflow.clipboard.v1';

export interface WorkflowClipboardDanglingEdge {
  fromStepId: string;
  edgeKind: string;
  branchName?: string;
  exitName?: string;
  originalTarget: string;
}

export interface WorkflowClipboardPayload {
  type: typeof WORKFLOW_CLIPBOARD_TYPE;
  version: 1;
  copiedAtUtc: string;
  sourceWorkflowRef: string;
  steps: WorkflowStepDefinition[];
  referencedInputs: Record<string, WorkflowDefinitionInputSpec>;
  entryStepIds: string[];
  danglingEdges: WorkflowClipboardDanglingEdge[];
}

export interface SmartPasteResult {
  nextDef: WorkflowDefinition;
  pastedStepIds: string[];
  renamedMap: Record<string, string>;
  importedInputNames: string[];
  danglingByStep: Record<string, DanglingEdgeInfo[]>;
  anchoredFrom?: string | null;
  summary: string;
}

let memoryClipboard: WorkflowClipboardPayload | null = null;
const clipboardListeners = new Set<() => void>();
let storageListenerBound = false;

function cloneDeep<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function isValidClipboardPayload(raw: unknown): raw is WorkflowClipboardPayload {
  if (!raw || typeof raw !== 'object') return false;
  const obj = raw as Record<string, unknown>;
  return obj.type === WORKFLOW_CLIPBOARD_TYPE && obj.version === 1 && Array.isArray(obj.steps) && obj.steps.length > 0;
}

function notifyClipboardListeners(): void {
  for (const fn of clipboardListeners) {
    try {
      fn();
    } catch {
      // ignore listener errors
    }
  }
}

export function subscribeWorkflowClipboard(listener: () => void): () => void {
  clipboardListeners.add(listener);
  if (!storageListenerBound && typeof window !== 'undefined') {
    storageListenerBound = true;
    try {
      window.addEventListener('storage', (ev) => {
        if (ev.key === CLIPBOARD_STORAGE_KEY) {
          memoryClipboard = readClipboardFromLocalStorage();
          notifyClipboardListeners();
        }
      });
    } catch {
      // ignore sandbox restriction
    }
  }
  return () => {
    clipboardListeners.delete(listener);
  };
}

function readClipboardFromLocalStorage(): WorkflowClipboardPayload | null {
  try {
    const raw = window.localStorage.getItem(CLIPBOARD_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return isValidClipboardPayload(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function getWorkflowClipboard(): WorkflowClipboardPayload | null {
  if (memoryClipboard) return memoryClipboard;
  const stored = readClipboardFromLocalStorage();
  if (stored) memoryClipboard = stored;
  return memoryClipboard;
}

export function clearWorkflowClipboard(): void {
  memoryClipboard = null;
  try {
    window.localStorage.removeItem(CLIPBOARD_STORAGE_KEY);
  } catch {
    // ignore sandbox restriction
  }
  notifyClipboardListeners();
}

export function saveWorkflowClipboard(payload: WorkflowClipboardPayload): void {
  memoryClipboard = cloneDeep(payload);
  try {
    window.localStorage.setItem(CLIPBOARD_STORAGE_KEY, JSON.stringify(memoryClipboard));
  } catch {
    // MCP sandbox may disallow localStorage
  }
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      void navigator.clipboard.writeText(JSON.stringify(memoryClipboard, null, 2)).catch(() => undefined);
    }
  } catch {
    // best-effort system clipboard
  }
  notifyClipboardListeners();
}

function listStepOutgoingRefs(step: WorkflowStepDefinition): Array<{
  edgeKind: string;
  target: string;
  branchName?: string;
  exitName?: string;
}> {
  const out: Array<{ edgeKind: string; target: string; branchName?: string; exitName?: string }> = [];
  const push = (edgeKind: string, val?: string | null, branchName?: string, exitName?: string) => {
    const t = (val || '').trim();
    if (t) out.push({ edgeKind, target: t, branchName, exitName });
  };
  push('next', step.next);
  push('onApprove', step.onApprove);
  push('onReject', step.onReject);
  push('onPass', step.onPass);
  push('onFail', step.onFail);
  push('onMergeFail', step.onMergeFail);
  push('onMaxIterations', step.onMaxIterations);
  for (const b of step.branches || []) {
    push('decisionBranch', b.target, b.name);
  }
  for (const [exName, target] of Object.entries(step.exits || {})) {
    push('subflowExit', target, undefined, exName);
  }
  return out;
}

function collectReferencedInputNames(steps: WorkflowStepDefinition[]): Set<string> {
  const names = new Set<string>();
  const raw = JSON.stringify(steps);
  const templateRe = /\{\{\s*inputs\.([a-zA-Z0-9_-]+)/g;
  let m: RegExpExecArray | null;
  while ((m = templateRe.exec(raw)) !== null) {
    names.add(m[1]);
  }
  const scanWhen = (expr?: string | null) => {
    if (!expr) return;
    const whenRe = /\binputs\.([a-zA-Z0-9_-]+)/g;
    let wm: RegExpExecArray | null;
    while ((wm = whenRe.exec(expr)) !== null) {
      names.add(wm[1]);
    }
  };
  for (const s of steps) {
    scanWhen(s.when);
    for (const pb of s.parallelBranches || []) {
      scanWhen(pb.when);
    }
  }
  return names;
}

/**
 * 提取选中节点子图，按拓扑序打包为版本化剪贴板负载 agentboard.workflow.nodes.v1。
 */
export function extractWorkflowClipboardPayload(
  def: WorkflowDefinition,
  selectedStepIds: string[],
  sourceWorkflowRef: string
): WorkflowClipboardPayload | null {
  const selectedSet = new Set(selectedStepIds);
  const selectedSteps = (def.steps || []).filter(s => selectedSet.has(s.id));
  if (selectedSteps.length === 0) return null;

  // 拓扑排序选中节点
  const inDeg = new Map<string, number>();
  const adj = new Map<string, string[]>();
  for (const s of selectedSteps) {
    inDeg.set(s.id, 0);
    adj.set(s.id, []);
  }
  const danglingEdges: WorkflowClipboardDanglingEdge[] = [];
  for (const s of selectedSteps) {
    for (const ref of listStepOutgoingRefs(s)) {
      if (selectedSet.has(ref.target)) {
        if (ref.target !== s.id) {
          adj.get(s.id)!.push(ref.target);
          inDeg.set(ref.target, (inDeg.get(ref.target) || 0) + 1);
        }
      } else if (!isBuiltinTerminalTarget(ref.target)) {
        danglingEdges.push({
          fromStepId: s.id,
          edgeKind: ref.edgeKind,
          branchName: ref.branchName,
          exitName: ref.exitName,
          originalTarget: ref.target
        });
      }
    }
  }

  const entryStepIds = selectedSteps.filter(s => (inDeg.get(s.id) || 0) === 0).map(s => s.id);
  const orderedIds: string[] = [];
  const queue = [...entryStepIds];
  const seen = new Set<string>(queue);
  const remIn = new Map(inDeg);
  while (queue.length > 0) {
    const u = queue.shift()!;
    orderedIds.push(u);
    for (const v of adj.get(u) || []) {
      const nextDeg = (remIn.get(v) || 1) - 1;
      remIn.set(v, nextDeg);
      if (nextDeg <= 0 && !seen.has(v)) {
        seen.add(v);
        queue.push(v);
      }
    }
  }
  for (const s of selectedSteps) {
    if (!seen.has(s.id)) orderedIds.push(s.id);
  }
  const stepById = new Map(selectedSteps.map(s => [s.id, s]));
  const orderedSteps = orderedIds.map(id => cloneDeep(stepById.get(id)!));

  const refInputNames = collectReferencedInputNames(orderedSteps);
  const referencedInputs: Record<string, WorkflowDefinitionInputSpec> = {};
  for (const name of refInputNames) {
    if (def.inputs && def.inputs[name]) {
      referencedInputs[name] = cloneDeep(def.inputs[name]);
    }
  }

  return {
    type: WORKFLOW_CLIPBOARD_TYPE,
    version: 1,
    copiedAtUtc: new Date().toISOString(),
    sourceWorkflowRef: sourceWorkflowRef || def.id || 'draft',
    steps: orderedSteps,
    referencedInputs,
    entryStepIds: entryStepIds.length > 0 ? entryStepIds : [orderedSteps[0].id],
    danglingEdges
  };
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function rewriteStepIdRef(ref: string, renameMap: Record<string, string>): string {
  if (renameMap[ref]) return renameMap[ref];
  const slashIdx = ref.indexOf('/');
  if (slashIdx > 0) {
    const prefix = ref.slice(0, slashIdx);
    if (renameMap[prefix]) {
      return `${renameMap[prefix]}${ref.slice(slashIdx)}`;
    }
  }
  return ref;
}

function rewriteStepTemplateStrings<T>(obj: T, renameMap: Record<string, string>): T {
  const renamedOldIds = Object.keys(renameMap).filter(oldId => renameMap[oldId] !== oldId);
  if (renamedOldIds.length === 0) return obj;
  // 按长度降序替换避免前缀互相干扰
  renamedOldIds.sort((a, b) => b.length - a.length);
  const pattern = new RegExp(`(\\{\\{\\s*steps\\.)(${renamedOldIds.map(escapeRegExp).join('|')})(\\.|\\/|\\s*\\}\\})`, 'g');
  const bareExprPattern = new RegExp(`(\\bsteps\\.)(${renamedOldIds.map(escapeRegExp).join('|')})(\\.|\\/)`, 'g');
  const walk = (val: unknown, key?: string): unknown => {
    if (typeof val === 'string') {
      let next = val.replace(pattern, (_m, p1: string, oldId: string, p3: string) => `${p1}${renameMap[oldId] || oldId}${p3}`);
      if (key === 'expression') {
        next = next.replace(bareExprPattern, (_m, p1: string, oldId: string, p3: string) => `${p1}${renameMap[oldId] || oldId}${p3}`);
      }
      return next;
    }
    if (Array.isArray(val)) {
      if (key === 'stepIds') {
        return val.map(item => (typeof item === 'string' ? rewriteStepIdRef(item, renameMap) : walk(item)));
      }
      return val.map(item => walk(item));
    }
    if (val && typeof val === 'object') {
      const out: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(val)) {
        if (k === 'againstStepId' && typeof v === 'string') {
          out[k] = rewriteStepIdRef(v, renameMap);
        } else {
          out[k] = walk(v, k);
        }
      }
      return out;
    }
    return val;
  };
  return walk(obj) as T;
}

function allocateUniqueStepId(baseId: string, usedIds: Set<string>): string {
  const clean = baseId.replace(/[^a-zA-Z0-9_-]/g, '_') || 'step';
  if (!usedIds.has(clean)) {
    usedIds.add(clean);
    return clean;
  }
  const stem = clean.replace(/_\d+$/, '');
  let idx = 2;
  while (usedIds.has(`${stem}_${idx}`)) idx++;
  const next = `${stem}_${idx}`;
  usedIds.add(next);
  return next;
}

/**
 * 跨工作流智能粘贴：
 * - ID 冲突自动重命名（review -> review_2）；
 * - 内部边与 {{steps.<oldId>.*}} 全量重写；
 * - 外部悬空边安全清空并标待连线（绝不静默误连，同名节点给出建议）；
 * - 可选接在单选锚点节点后粘贴；
 * - 自动导入缺失 inputs。
 */
export function smartPasteWorkflowNodes(
  targetDef: WorkflowDefinition,
  payload: WorkflowClipboardPayload,
  options: { anchorStepId?: string | null } = {}
): SmartPasteResult {
  const nextDef = cloneDeep(targetDef);
  nextDef.steps = nextDef.steps || [];
  nextDef.inputs = nextDef.inputs || {};

  const existingIdSet = new Set(nextDef.steps.map(s => s.id));
  const usedIds = new Set(existingIdSet);
  const copiedSet = new Set(payload.steps.map(s => s.id));

  const renameMap: Record<string, string> = {};
  for (const s of payload.steps) {
    renameMap[s.id] = allocateUniqueStepId(s.id, usedIds);
  }

  const danglingByStep: Record<string, DanglingEdgeInfo[]> = {};
  const recordDangling = (
    newFromId: string,
    edgeKind: string,
    originalTarget: string,
    branchName?: string,
    exitName?: string
  ) => {
    const arr = danglingByStep[newFromId] || [];
    arr.push({
      fromStepId: newFromId,
      edgeKind,
      branchName,
      exitName,
      originalTarget,
      suggestedTarget: existingIdSet.has(originalTarget) ? originalTarget : undefined
    });
    danglingByStep[newFromId] = arr;
  };

  const rewriteTarget = (
    newFromId: string,
    edgeKind: string,
    target: string | null | undefined,
    branchName?: string,
    exitName?: string
  ): string | undefined => {
    const t = (target || '').trim();
    if (!t) return undefined;
    if (isBuiltinTerminalTarget(t)) return t;
    if (copiedSet.has(t)) return renameMap[t];
    // 外部悬空边：安全清空，绝不静默误连
    recordDangling(newFromId, edgeKind, t, branchName, exitName);
    return undefined;
  };

  const pastedSteps: WorkflowStepDefinition[] = [];
  for (const rawStep of payload.steps) {
    const step = rewriteStepTemplateStrings(cloneDeep(rawStep), renameMap);
    const newId = renameMap[rawStep.id];
    step.id = newId;

    if (step.next) step.next = rewriteTarget(newId, 'next', step.next);
    if (step.onApprove) step.onApprove = rewriteTarget(newId, 'onApprove', step.onApprove);
    if (step.onReject) step.onReject = rewriteTarget(newId, 'onReject', step.onReject);
    if (step.onPass) step.onPass = rewriteTarget(newId, 'onPass', step.onPass);
    if (step.onFail) step.onFail = rewriteTarget(newId, 'onFail', step.onFail);
    if (step.onMergeFail) step.onMergeFail = rewriteTarget(newId, 'onMergeFail', step.onMergeFail);
    if (step.onMaxIterations) step.onMaxIterations = rewriteTarget(newId, 'onMaxIterations', step.onMaxIterations);
    if (Array.isArray(step.branches)) {
      step.branches = step.branches.map(b => ({
        ...b,
        target: rewriteTarget(newId, 'decisionBranch', b.target, b.name) || ''
      }));
    }
    if (step.exits && typeof step.exits === 'object') {
      const nextExits: Record<string, string> = {};
      for (const [exName, target] of Object.entries(step.exits)) {
        const mapped = rewriteTarget(newId, 'subflowExit', target, undefined, exName);
        if (mapped) nextExits[exName] = mapped;
      }
      step.exits = nextExits;
    }

    pastedSteps.push(step);
  }

  // 若指定了单选锚点节点，尝试将锚点主出边接到首个粘贴入口节点
  let anchoredFrom: string | null = null;
  const firstEntryNewId = payload.entryStepIds[0] ? renameMap[payload.entryStepIds[0]] : pastedSteps[0]?.id;
  if (options.anchorStepId && firstEntryNewId) {
    const anchor = nextDef.steps.find(s => s.id === options.anchorStepId);
    if (anchor) {
      const ak = normalizeStepKind(anchor.kind);
      if (ak === 'agent' || ak === 'parallel') {
        anchor.next = firstEntryNewId;
        anchoredFrom = anchor.id;
      } else if (ak === 'approval') {
        anchor.onApprove = firstEntryNewId;
        anchoredFrom = anchor.id;
      } else if (ak === 'verify' || ak === 'publish') {
        anchor.onPass = firstEntryNewId;
        anchoredFrom = anchor.id;
      }
    }
  }

  nextDef.steps.push(...pastedSteps);
  if (!nextDef.entry && firstEntryNewId) {
    nextDef.entry = firstEntryNewId;
  }

  const importedInputNames: string[] = [];
  for (const [name, spec] of Object.entries(payload.referencedInputs || {})) {
    if (!nextDef.inputs[name]) {
      nextDef.inputs[name] = cloneDeep(spec);
      importedInputNames.push(name);
    }
  }

  const renamedCount = Object.entries(renameMap).filter(([o, n]) => o !== n).length;
  const danglingCount = Object.values(danglingByStep).reduce((sum, arr) => sum + arr.length, 0);
  const parts = [`已粘贴 ${pastedSteps.length} 个节点`];
  if (renamedCount > 0) parts.push(`重命名 ${renamedCount} 个冲突 ID`);
  if (importedInputNames.length > 0) parts.push(`自动导入 ${importedInputNames.length} 个 inputs`);
  if (anchoredFrom) parts.push(`已接在 ${anchoredFrom} 后`);
  if (danglingCount > 0) parts.push(`${danglingCount} 条外部悬空边待连线`);

  return {
    nextDef,
    pastedStepIds: pastedSteps.map(s => s.id),
    renamedMap: renameMap,
    importedInputNames,
    danglingByStep,
    anchoredFrom,
    summary: parts.join(' · ')
  };
}

/**
 * 将选中节点提取为独立 Subflow 定义（自动生成 inputs 与 exits）。
 */
export function extractSubflowDefinition(
  sourceDef: WorkflowDefinition,
  selectedStepIds: string[],
  newId: string,
  newName: string
): WorkflowDefinition | null {
  const payload = extractWorkflowClipboardPayload(sourceDef, selectedStepIds, sourceDef.id);
  if (!payload || payload.steps.length === 0) return null;

  const selectedSet = new Set(payload.steps.map(s => s.id));
  const exits: string[] = [];
  const ensureExit = (rawName: string): string => {
    const clean = rawName.toLowerCase().replace(/[^a-z0-9_-]/g, '_') || 'done';
    if (!exits.includes(clean)) exits.push(clean);
    return clean;
  };

  const steps = cloneDeep(payload.steps).map(step => {
    const mapOrExit = (edgeKind: string, target?: string | null, branchName?: string): string | undefined => {
      const t = (target || '').trim();
      if (!t) return undefined;
      if (selectedSet.has(t) || isBuiltinTerminalTarget(t)) return t;
      const hint = branchName || (edgeKind === 'onFail' || edgeKind === 'onReject' ? 'fail' : 'done');
      return ensureExit(hint);
    };
    if (step.next) step.next = mapOrExit('next', step.next);
    if (step.onApprove) step.onApprove = mapOrExit('onApprove', step.onApprove);
    if (step.onReject) step.onReject = mapOrExit('onReject', step.onReject);
    if (step.onPass) step.onPass = mapOrExit('onPass', step.onPass);
    if (step.onFail) step.onFail = mapOrExit('onFail', step.onFail);
    if (step.onMergeFail) step.onMergeFail = mapOrExit('onMergeFail', step.onMergeFail);
    if (step.onMaxIterations) step.onMaxIterations = mapOrExit('onMaxIterations', step.onMaxIterations);
    if (step.exits && typeof step.exits === 'object') {
      const mappedExits: Record<string, string> = {};
      for (const [exName, target] of Object.entries(step.exits)) {
        const mapped = mapOrExit('subflowExit', target, exName);
        if (mapped) mappedExits[exName] = mapped;
      }
      step.exits = mappedExits;
    }
    if (Array.isArray(step.branches)) {
      step.branches = step.branches.map(b => {
        const nextBranch = {
          ...b,
          target: mapOrExit('decisionBranch', b.target, b.name) || ensureExit(b.name || 'done')
        };
        delete nextBranch.startsNewRound;
        return nextBranch;
      });
    }
    return step;
  });

  if (exits.length === 0) {
    exits.push('done');
  }

  return {
    schemaVersion: 1,
    id: newId,
    name: newName || newId,
    description: `从 ${sourceDef.id || 'workflow'} 提取的子流程`,
    kind: 'subflow',
    entry: payload.entryStepIds[0] || steps[0].id,
    maxTotalSteps: 25,
    inputs: payload.referencedInputs,
    exits,
    steps
  };
}

/**
 * 单步 ID 级联重命名（同步更新 entry、所有边目标、againstStepId 与 {{steps.<oldId>.*}}）。
 */
export function renameStepIdCascade(
  def: WorkflowDefinition,
  oldId: string,
  newId: string
): WorkflowDefinition {
  const trimmed = newId.trim();
  if (!trimmed || trimmed === oldId) return def;
  const map = { [oldId]: trimmed };
  const next = rewriteStepTemplateStrings(cloneDeep(def), map);
  if (next.entry === oldId) next.entry = trimmed;
  if (next.budgets?.onBudgetExceeded === oldId) {
    next.budgets = { ...next.budgets, onBudgetExceeded: trimmed };
  }
  for (const s of next.steps || []) {
    if (s.id === oldId) s.id = trimmed;
    if (s.next === oldId) s.next = trimmed;
    if (s.onApprove === oldId) s.onApprove = trimmed;
    if (s.onReject === oldId) s.onReject = trimmed;
    if (s.onPass === oldId) s.onPass = trimmed;
    if (s.onFail === oldId) s.onFail = trimmed;
    if (s.onMergeFail === oldId) s.onMergeFail = trimmed;
    if (s.onMaxIterations === oldId) s.onMaxIterations = trimmed;
    if (Array.isArray(s.branches)) {
      for (const b of s.branches) {
        if (b.target === oldId) b.target = trimmed;
      }
    }
    if (s.exits) {
      for (const k of Object.keys(s.exits)) {
        if (s.exits[k] === oldId) s.exits[k] = trimmed;
      }
    }
  }
  return next;
}
