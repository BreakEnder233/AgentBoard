import type { BoardTransport } from '../transport';
import type {
  BoardPayload,
  WorkflowDefinition,
  WorkflowDiagnosticItem,
  WorkflowGraphPreview,
  WorkflowLibrarySummary,
  WorkflowSchemaDescription,
  WorkflowSkillSummary,
  WorkflowStepDefinition
} from '../types';
import { confirmAction, copyTextWithToast, esc, showToast } from '../utils';
import { getTopModalId } from '../utils/modalManager';
import { invalidateWorkflowCatalogCache } from '../utils/workflowUi';
import {
  buildDagFromDefinition,
  buildDagFromPreview,
  normalizeStepKind,
  type DagDirection,
  type DanglingEdgeInfo,
  type PositionedDagEdge
} from '../utils/dagLayout';
import {
  clearWorkflowClipboard,
  extractSubflowDefinition,
  extractWorkflowClipboardPayload,
  getWorkflowClipboard,
  saveWorkflowClipboard,
  smartPasteWorkflowNodes,
  subscribeWorkflowClipboard
} from '../utils/workflowClipboard';
import {
  createWorkflowDagCanvas,
  type CanvasViewport,
  type WorkflowDagCanvasController
} from '../components/workflowDagCanvas';
import {
  createWorkflowPropertyInspector,
  type WorkflowInspectorController
} from '../components/workflowPropertyInspector';

export interface WorkflowStudioCallbacks {
  onLibraryChanged?: () => Promise<void> | void;
  onStartSessionLocal?: (workflowId: string) => void;
  onSelectedRefChange?: (ref: string | null) => void;
  onOpenUserTierConfig?: () => void;
}

export interface WorkflowStudioController {
  mount(hostEl: HTMLElement, boardState: BoardPayload | null, initialRef?: string | null): Promise<void>;
  unmount(): void;
  updateBoardState(boardState: BoardPayload | null): void;
  openRef(ref: string): Promise<void>;
  refreshCatalogOnly(): Promise<void>;
  resetForRepositoryChange(): void;
  getSelectedRef(): string | null;
  hasUnsavedDraft(): boolean;
}

type StudioPane = 'canvas' | 'yaml' | 'mermaid';
type GraphViewMode = 'author' | 'flattened';

interface HistoryEntry {
  def: WorkflowDefinition;
  selectedStepIds: string[];
  danglingByStep: Record<string, DanglingEdgeInfo[]>;
}

const MAX_UNDO_STEPS = 50;

function cloneDef<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj)) as T;
}

function createStarterDefinition(kind: 'workflow' | 'subflow' = 'workflow'): WorkflowDefinition {
  if (kind === 'subflow') {
    return {
      schemaVersion: 1,
      id: 'custom-subflow',
      name: '自定义子流程',
      description: '可复用的子流程模板',
      kind: 'subflow',
      entry: 'step_1',
      maxTotalSteps: 20,
      inputs: {},
      exits: ['done'],
      steps: [
        {
          id: 'step_1',
          title: '执行子步骤',
          kind: 'agent',
          workspace: 'isolated',
          session: 'fresh',
          prompt: '请完成子流程任务并汇报结果。',
          next: 'done'
        }
      ]
    };
  }
  return {
    schemaVersion: 1,
    id: 'custom-flow',
    name: '自定义工作流',
    description: '多步骤可视化编排工作流',
    kind: 'workflow',
    entry: 'implement',
    maxTotalSteps: 40,
    inputs: {},
    steps: [
      {
        id: 'implement',
        title: '实现需求',
        kind: 'agent',
        workspace: 'isolated',
        session: 'fresh',
        prompt: '请完成需求开发并提交改动。',
        next: 'verify_tests'
      },
      {
        id: 'verify_tests',
        title: '运行托管测试',
        kind: 'verify',
        mode: 'test_queue',
        verifyPreset: 'default',
        maxIterations: 3,
        onMaxIterations: '$escalate',
        onPass: 'deliver_main',
        onFail: 'implement'
      },
      {
        id: 'deliver_main',
        title: '提交交付队列',
        kind: 'deliver',
        mode: 'auto',
        onMergeFail: 'implement'
      }
    ]
  };
}

function layerBadgeHtml(layer: string): string {
  if (layer === 'Repo') return '<span class="tag tag-branch">Repo</span>';
  if (layer === 'Global') return '<span class="tag tag-plan">Global</span>';
  return '<span class="tag">Builtin</span>';
}

export function createWorkflowStudioView(
  transport: BoardTransport,
  callbacks: WorkflowStudioCallbacks = {}
): WorkflowStudioController {
  // 持久状态：切换视图不丢失草稿、视口、撤销栈、剪贴板
  let mountedHost: HTMLElement | null = null;
  let boardState: BoardPayload | null = null;
  let workflows: WorkflowLibrarySummary[] = [];
  let hasRepoLibrary = false;
  let skills: WorkflowSkillSummary[] = [];
  let schema: WorkflowSchemaDescription | null = null;
  let skillsLoaded = false;

  let searchQuery = '';
  let layerFilter = '';
  let kindFilter = '';
  let includeShadowed = true;

  let selectedRef: string | null = null;
  let loadedLayer: string = 'Global';
  let loadedReadOnly = false;
  let loadedSourceSha256 = '';
  let diskConflictSha: string | null = null;
  let diskConflictIgnoredSha: string | null = null;

  let draftDef: WorkflowDefinition | null = null;
  let draftYaml = '';
  let draftScope: 'global' | 'repo' = 'global';
  let draftHasComments = false;
  let visualCommentWarned = false;
  let isDirty = false;
  let yamlDirtyFromDef = false;
  let isNewDraft = false;
  let trustCommandVerify = false;
  let lastBoardInspectorSig = '';

  let preview: WorkflowGraphPreview | null = null;
  let diagnostics: WorkflowDiagnosticItem[] = [];
  let hasCommandVerify = false;
  let sessionLocalCompatible = false;

  let activePane: StudioPane = 'canvas';
  let graphViewMode: GraphViewMode = 'author';
  let direction: DagDirection = 'TD';
  let interactionTool: 'pan' | 'select' = 'pan';
  let savedViewport: CanvasViewport | null = null;

  let selectedStepIds: string[] = [];
  let selectedEdge: PositionedDagEdge | null = null;
  let danglingByStep: Record<string, DanglingEdgeInfo[]> = {};

  let undoStack: HistoryEntry[] = [];
  let redoStack: HistoryEntry[] = [];

  let libraryDrawerOpen = false;
  let narrowSheetOpen = false;

  let canvasCtrl: WorkflowDagCanvasController | null = null;
  let inspectorCtrl: WorkflowInspectorController | null = null;
  let serializeTimer: number | undefined;
  let serializeSeq = 0;
  let unsubscribeClipboard: (() => void) | null = null;
  let keydownHandler: ((ev: KeyboardEvent) => void) | null = null;

  const isMounted = () => Boolean(mountedHost && mountedHost.querySelector('.wf-studio'));

  const cancelPendingSync = () => {
    window.clearTimeout(serializeTimer);
    serializeTimer = undefined;
    serializeSeq++;
  };

  const computeBoardInspectorSig = (state: BoardPayload | null): string => {
    if (!state) return '';
    return JSON.stringify({
      repoId: state.activeRepositoryId || '',
      defaultAdapter: state.config?.defaultAdapter || '',
      defaultModel: state.config?.defaultModel || '',
      verifyPresets: state.config?.verifyPresets || [],
      tiers: state.userConfig?.modelTiers || null,
      adapters: (state.adapters || []).map(a => `${a.name}:${a.isAvailable}:${a.statusSummary || ''}`)
    });
  };

  const pushUndoSnapshot = () => {
    if (!draftDef) return;
    undoStack.push({
      def: cloneDef(draftDef),
      selectedStepIds: [...selectedStepIds],
      danglingByStep: cloneDef(danglingByStep)
    });
    if (undoStack.length > MAX_UNDO_STEPS) undoStack.shift();
    redoStack = [];
  };

  const syncFromDefinition = async (immediate = false): Promise<boolean> => {
    if (!draftDef) return false;
    window.clearTimeout(serializeTimer);
    serializeTimer = undefined;
    const run = async (): Promise<boolean> => {
      if (!draftDef) return false;
      const seq = ++serializeSeq;
      try {
        const res = await transport.serializeWorkflow({
          definition: draftDef,
          workflowId: draftDef.id || 'custom-flow',
          scope: draftScope
        });
        if (seq !== serializeSeq) return false;
        draftYaml = res.yamlContent || draftYaml;
        yamlDirtyFromDef = false;
        preview = res.preview || null;
        diagnostics = res.diagnostics || [];
        hasCommandVerify = Boolean(res.hasCommandVerify);
        sessionLocalCompatible = Boolean(res.sessionLocalCompatible);
        updateYamlAndMetaUi();
        renderCanvasOnly();
        return true;
      } catch (err) {
        if (seq !== serializeSeq) return false;
        diagnostics = [{ code: 'SERIALIZE_ERROR', message: (err as Error).message }];
        updateDiagnosticsUi();
        return false;
      }
    };
    if (immediate) {
      return await run();
    } else {
      serializeTimer = window.setTimeout(() => { void run(); }, 220);
      return true;
    }
  };

  const syncFromYaml = async (): Promise<boolean> => {
    const seq = ++serializeSeq;
    try {
      const res = await transport.parseWorkflow({
        yamlContent: draftYaml,
        workflowId: draftDef?.id || undefined,
        scope: draftScope
      });
      if (seq !== serializeSeq) return false;
      if (res.definition) draftDef = res.definition;
      draftHasComments = Boolean(res.hasComments);
      preview = res.preview || null;
      diagnostics = res.diagnostics || [];
      hasCommandVerify = Boolean(res.hasCommandVerify);
      sessionLocalCompatible = Boolean(res.sessionLocalCompatible);
      updateYamlAndMetaUi();
      renderCanvasAndInspector();
      return res.valid;
    } catch (err) {
      diagnostics = [{ code: 'PARSE_ERROR', message: (err as Error).message }];
      updateDiagnosticsUi();
      return false;
    }
  };

  const mutateDefinition = async (
    mutator: (draft: WorkflowDefinition) => void,
    _label?: string,
    opts: { skipCommentPrompt?: boolean; nextSelection?: string[]; nextDangling?: Record<string, DanglingEdgeInfo[]> } = {}
  ): Promise<boolean> => {
    if (!draftDef) return false;
    if (loadedReadOnly) {
      showToast('内置模板只读，请先点击「派生副本」或粘贴时一键派生');
      return false;
    }
    if (draftHasComments && !visualCommentWarned && !opts.skipCommentPrompt) {
      const ok = await confirmAction(
        '该 YAML 包含手工 # 注释。可视化编辑重新序列化后会移除手工注释；如需完整保留注释，请切换至「YAML 源码」标签页直接编辑。\n\n是否继续可视化编辑？',
        'YAML 注释保留提示',
        '继续可视化编辑'
      );
      if (!ok) return false;
      visualCommentWarned = true;
    }

    pushUndoSnapshot();
    mutator(draftDef);
    if (opts.nextSelection) selectedStepIds = opts.nextSelection;
    if (opts.nextDangling) danglingByStep = opts.nextDangling;
    isDirty = true;
    yamlDirtyFromDef = true;
    renderToolbarState();
    renderCanvasAndInspector();
    void syncFromDefinition(false);
    return true;
  };

  const applyUndoRedo = (dir: 'undo' | 'redo') => {
    if (!draftDef || loadedReadOnly) return;
    const src = dir === 'undo' ? undoStack : redoStack;
    const dst = dir === 'undo' ? redoStack : undoStack;
    const entry = src.pop();
    if (!entry) return;
    dst.push({
      def: cloneDef(draftDef),
      selectedStepIds: [...selectedStepIds],
      danglingByStep: cloneDef(danglingByStep)
    });
    draftDef = entry.def;
    selectedStepIds = entry.selectedStepIds;
    danglingByStep = entry.danglingByStep;
    selectedEdge = null;
    isDirty = true;
    yamlDirtyFromDef = true;
    renderToolbarState();
    renderCanvasAndInspector();
    void syncFromDefinition(false);
  };

  const loadSkillsAndSchema = async () => {
    if (skillsLoaded) return;
    skillsLoaded = true;
    try {
      const [skRes, scRes] = await Promise.all([
        transport.listSkills().catch(() => null),
        transport.getWorkflowSchema().catch(() => null)
      ]);
      if (skRes?.skills) skills = skRes.skills;
      if (scRes) schema = scRes;
      if (isMounted()) renderInspectorOnly();
    } catch {
      // non-fatal
    }
  };

  const loadCatalog = async (autoOpenRef?: string | null) => {
    try {
      const res = await transport.listWorkflows({ includeShadowed: true });
      workflows = res.workflows || [];
      hasRepoLibrary = Boolean(res.hasRepoLibrary);
      if (!hasRepoLibrary && draftScope === 'repo') {
        draftScope = 'global';
      }

      // 检查当前打开流程的磁盘 SHA 是否发生变化（避免后台轮询静默覆盖草稿）
      if (selectedRef && !isNewDraft) {
        const latest = workflows.find(w => w.canonicalRef === selectedRef);
        if (latest && loadedSourceSha256 && latest.sourceSha256 && latest.sourceSha256 !== loadedSourceSha256) {
          if (latest.sourceSha256 !== diskConflictIgnoredSha) {
            diskConflictSha = latest.sourceSha256;
          }
        }
      }

      if (isMounted()) {
        renderSidebarList();
        renderDiskConflictBanner();
      }

      const targetRef = autoOpenRef || (!draftDef ? (selectedRef || workflows[0]?.canonicalRef || null) : null);
      if (targetRef && targetRef !== selectedRef) {
        await loadWorkflowByRef(targetRef, true);
      } else if (targetRef && !draftDef) {
        await loadWorkflowByRef(targetRef, true);
      }
    } catch (err) {
      if (isMounted()) {
        const listEl = mountedHost!.querySelector<HTMLElement>('#wfStudioList');
        if (listEl) listEl.innerHTML = `<div class="banner banner-err">${esc((err as Error).message)}</div>`;
      }
    }
  };

  const loadWorkflowByRef = async (ref: string, skipDirtyConfirm = false) => {
    if (!skipDirtyConfirm && isDirty) {
      const ok = await confirmAction('当前工作流有未保存改动，切换将丢弃草稿。确定切换吗？', '未保存改动', '丢弃并切换', true);
      if (!ok) return;
    }
    cancelPendingSync();
    try {
      const item = await transport.getWorkflow(ref);
      selectedRef = item.canonicalRef;
      loadedLayer = item.layer;
      loadedReadOnly = Boolean(item.isReadOnly);
      loadedSourceSha256 = item.sourceSha256 || '';
      diskConflictSha = null;
      diskConflictIgnoredSha = null;
      draftYaml = item.yamlContent || '';
      draftDef = item.definition ? cloneDef(item.definition) : null;
      draftHasComments = Boolean(item.hasComments);
      visualCommentWarned = false;
      draftScope = item.layer === 'Repo' && hasRepoLibrary ? 'repo' : 'global';
      isDirty = false;
      yamlDirtyFromDef = false;
      isNewDraft = false;
      trustCommandVerify = false;
      preview = item.preview || null;
      diagnostics = item.diagnostics || [];
      hasCommandVerify = Boolean(item.hasCommandVerify);
      sessionLocalCompatible = typeof item.sessionLocalCompatible === 'boolean'
        ? item.sessionLocalCompatible
        : Boolean(item.valid && !item.hasCommandVerify);
      selectedStepIds = [];
      selectedEdge = null;
      danglingByStep = {};
      undoStack = [];
      redoStack = [];
      savedViewport = null;
      libraryDrawerOpen = false;
      narrowSheetOpen = false;

      // 若缺少 definition（解析失败），切到 YAML 源码页方便修正
      if (!draftDef) {
        activePane = 'yaml';
      }

      callbacks.onSelectedRefChange?.(selectedRef);
      if (isMounted()) {
        renderAllPanes(true);
      }
    } catch (err) {
      showToast(`加载工作流失败：${(err as Error).message}`);
    }
  };

  const startNewWorkflow = async (kind: 'workflow' | 'subflow') => {
    if (isDirty) {
      const ok = await confirmAction('当前草稿尚未保存，新建将替换当前编辑区。确定继续吗？', '新建工作流', '继续新建', true);
      if (!ok) return;
    }
    cancelPendingSync();
    const def = createStarterDefinition(kind);
    selectedRef = null;
    loadedLayer = hasRepoLibrary ? 'Repo' : 'Global';
    loadedReadOnly = false;
    loadedSourceSha256 = '';
    diskConflictSha = null;
    diskConflictIgnoredSha = null;
    draftDef = def;
    draftScope = hasRepoLibrary ? 'repo' : 'global';
    draftHasComments = false;
    visualCommentWarned = false;
    isDirty = true;
    yamlDirtyFromDef = true;
    isNewDraft = true;
    trustCommandVerify = false;
    selectedStepIds = [];
    selectedEdge = null;
    danglingByStep = {};
    undoStack = [];
    redoStack = [];
    savedViewport = null;
    activePane = 'canvas';
    graphViewMode = 'author';
    libraryDrawerOpen = false;
    callbacks.onSelectedRefChange?.(null);
    if (isMounted()) renderAllPanes(true);
    await syncFromDefinition(true);
  };

  const forkCurrentToCustom = async (): Promise<boolean> => {
    if (!draftDef) return false;
    cancelPendingSync();
    const baseId = (draftDef.id || 'custom-flow').replace(/[^a-z0-9/_-]/gi, '-').toLowerCase();
    const nextId = baseId.endsWith('-custom') ? `${baseId}-2` : `${baseId}-custom`;
    draftDef = cloneDef(draftDef);
    draftDef.id = nextId;
    draftDef.name = `${draftDef.name || baseId} (自定义副本)`;
    selectedRef = null;
    loadedReadOnly = false;
    loadedSourceSha256 = '';
    diskConflictSha = null;
    draftScope = hasRepoLibrary ? 'repo' : 'global';
    loadedLayer = draftScope === 'repo' ? 'Repo' : 'Global';
    isDirty = true;
    yamlDirtyFromDef = true;
    isNewDraft = true;
    graphViewMode = 'author';
    undoStack = [];
    redoStack = [];
    callbacks.onSelectedRefChange?.(null);
    if (isMounted()) renderAllPanes(false);
    await syncFromDefinition(true);
    showToast(`已派生自定义副本 ${nextId}，可自由编辑并保存`);
    return true;
  };

  const handleCopySelection = () => {
    if (!draftDef || selectedStepIds.length === 0) {
      showToast('请先在画布中选中至少 1 个节点');
      return;
    }
    const payload = extractWorkflowClipboardPayload(draftDef, selectedStepIds, selectedRef || draftDef.id || 'draft');
    if (!payload) return;
    saveWorkflowClipboard(payload);
    showToast(`已复制 ${payload.steps.length} 个节点（可跨工作流粘贴）`);
    renderClipboardTray();
  };

  const handleSmartPaste = async (anchorAfterSelected = false) => {
    const payload = getWorkflowClipboard();
    if (!payload) {
      showToast('剪贴板为空，请先在任意工作流中复制节点');
      return;
    }
    if (!draftDef) {
      await startNewWorkflow('workflow');
    }
    if (!draftDef) return;

    if (loadedReadOnly) {
      const ok = await confirmAction(
        `当前打开的是只读内置模板 (${selectedRef || draftDef.id})。\n是否一键派生自定义副本并将剪贴板中的 ${payload.steps.length} 个节点粘贴进去？`,
        '派生副本并粘贴',
        '派生并粘贴'
      );
      if (!ok) return;
      await forkCurrentToCustom();
    }

    const anchorStepId = anchorAfterSelected && selectedStepIds.length === 1 ? selectedStepIds[0] : null;
    const res = smartPasteWorkflowNodes(draftDef, payload, { anchorStepId });
    const mergedDangling: Record<string, DanglingEdgeInfo[]> = { ...danglingByStep };
    for (const [sid, list] of Object.entries(res.danglingByStep)) {
      mergedDangling[sid] = [...(mergedDangling[sid] || []), ...list];
    }

    const ok = await mutateDefinition(
      d => {
        d.entry = res.nextDef.entry;
        d.inputs = res.nextDef.inputs;
        d.steps = res.nextDef.steps;
      },
      '智能粘贴节点',
      { nextSelection: res.pastedStepIds, nextDangling: mergedDangling }
    );
    if (ok) {
      activePane = 'canvas';
      graphViewMode = 'author';
      renderAllPanes(false);
      window.requestAnimationFrame(() => canvasCtrl?.centerOnNodes(res.pastedStepIds));
      showToast(res.summary);
    }
  };

  const handleDeleteSelection = async () => {
    if (!draftDef || loadedReadOnly) return;
    if (selectedEdge) {
      const edge = selectedEdge;
      await mutateDefinition(d => {
        const st = d.steps.find(s => s.id === edge.from);
        if (!st) return;
        if (edge.kind === 'next' && st.next === edge.to) st.next = undefined;
        else if (edge.kind === 'onApprove' && st.onApprove === edge.to) st.onApprove = undefined;
        else if (edge.kind === 'onReject' && st.onReject === edge.to) st.onReject = undefined;
        else if (edge.kind === 'onPass' && st.onPass === edge.to) st.onPass = undefined;
        else if (edge.kind === 'onFail' && st.onFail === edge.to) st.onFail = undefined;
        else if (edge.kind === 'onMergeFail' && st.onMergeFail === edge.to) st.onMergeFail = undefined;
        else if (edge.kind === 'decisionBranch' && st.branches) {
          st.branches = st.branches.filter(b => !(b.target === edge.to && (!edge.branchName || b.name === edge.branchName)));
        } else if (edge.kind === 'subflowExit' && st.exits && edge.exitName) {
          delete st.exits[edge.exitName];
        }
      }, '删除连线');
      selectedEdge = null;
      return;
    }
    if (selectedStepIds.length === 0) return;
    const delSet = new Set(selectedStepIds);
    await mutateDefinition(d => {
      d.steps = d.steps.filter(s => !delSet.has(s.id));
      for (const s of d.steps) {
        if (s.next && delSet.has(s.next)) s.next = undefined;
        if (s.onApprove && delSet.has(s.onApprove)) s.onApprove = undefined;
        if (s.onReject && delSet.has(s.onReject)) s.onReject = undefined;
        if (s.onPass && delSet.has(s.onPass)) s.onPass = undefined;
        if (s.onFail && delSet.has(s.onFail)) s.onFail = undefined;
        if (s.onMergeFail && delSet.has(s.onMergeFail)) s.onMergeFail = undefined;
        if (s.onMaxIterations && delSet.has(s.onMaxIterations)) s.onMaxIterations = undefined;
        if (s.branches) s.branches = s.branches.map(b => (delSet.has(b.target) ? { ...b, target: '' } : b));
        if (s.exits) {
          for (const k of Object.keys(s.exits)) {
            if (delSet.has(s.exits[k])) delete s.exits[k];
          }
        }
      }
      if (delSet.has(d.entry)) d.entry = d.steps[0]?.id || '';
      if (d.budgets?.onBudgetExceeded && delSet.has(d.budgets.onBudgetExceeded)) {
        d.budgets = { ...d.budgets, onBudgetExceeded: undefined };
      }
    }, '删除选中步骤', { nextSelection: [] });
    for (const id of delSet) delete danglingByStep[id];
  };

  const handleAddStep = async (kind: string) => {
    if (!draftDef) {
      await startNewWorkflow('workflow');
    }
    if (!draftDef) return;
    if (loadedReadOnly) {
      const ok = await confirmAction('内置模板只读，是否先派生自定义副本再添加节点？', '派生副本', '派生副本');
      if (!ok) return;
      await forkCurrentToCustom();
    }
    const existingIds = new Set(draftDef.steps.map(s => s.id));
    let n = 1;
    let newId = `${kind}_${n}`;
    while (existingIds.has(newId)) { n++; newId = `${kind}_${n}`; }

    const titleMap: Record<string, string> = {
      agent: '执行步骤',
      parallel: '并行只读评审',
      approval: '人工审批',
      verify: '自动化验证',
      decision: '分支决策',
      publish: '分阶段推分支',
      deliver: '终态交付',
      subflow: '调用子流程'
    };
    const newStep: WorkflowStepDefinition = {
      id: newId,
      title: titleMap[kind] || kind,
      kind
    };
    if (kind === 'agent') {
      newStep.workspace = 'isolated';
      newStep.session = 'fresh';
      newStep.prompt = '请完成本步骤任务并汇报结果。';
    } else if (kind === 'parallel') {
      newStep.joinMode = 'all';
      newStep.parallelBranches = [
        {
          id: 'reviewer_a',
          title: '独立评审 A',
          workspace: 'read_only',
          session: 'fresh',
          prompt: '请独立审查当前变更并输出审查报告。',
          outputs: [{ path: 'review-a.md', required: true }]
        },
        {
          id: 'reviewer_b',
          title: '独立评审 B',
          workspace: 'read_only',
          session: 'fresh',
          prompt: '请从独立视角审查当前变更并输出审查报告。',
          outputs: [{ path: 'review-b.md', required: true }]
        }
      ];
    } else if (kind === 'verify') {
      newStep.mode = 'test_queue';
      newStep.verifyPreset = 'default';
    } else if (kind === 'publish') {
      newStep.mode = 'push_branch';
    } else if (kind === 'deliver') {
      newStep.mode = 'auto';
    } else if (kind === 'decision') {
      newStep.branches = [{ name: 'pass', target: '', role: 'pass' }, { name: 'fail', target: '', role: 'fail' }];
    } else if (kind === 'subflow') {
      newStep.uses = workflows.find(w => w.kind === 'Subflow')?.canonicalRef || '';
      newStep.exits = { done: '' };
    }

    const anchorId = selectedStepIds.length === 1 ? selectedStepIds[0] : null;
    const ok = await mutateDefinition(d => {
      d.steps.push(newStep);
      if (!d.entry) d.entry = newId;
      if (anchorId) {
        const anchor = d.steps.find(s => s.id === anchorId);
        if (anchor) {
          const ak = normalizeStepKind(anchor.kind);
          if ((ak === 'agent' || ak === 'parallel') && !anchor.next) anchor.next = newId;
          else if (ak === 'approval' && !anchor.onApprove) anchor.onApprove = newId;
          else if ((ak === 'verify' || ak === 'publish') && !anchor.onPass) anchor.onPass = newId;
        }
      }
    }, `添加节点 ${newId}`, { nextSelection: [newId] });

    if (ok) {
      activePane = 'canvas';
      graphViewMode = 'author';
      renderAllPanes(false);
      window.requestAnimationFrame(() => canvasCtrl?.centerOnNodes([newId]));
    }
  };

  const handleSaveAsSubflow = async () => {
    if (!draftDef || selectedStepIds.length === 0) return;
    const base = `${(draftDef.id || 'flow').replace(/[^a-z0-9_-]/gi, '-')}-sub`;
    const subDef = extractSubflowDefinition(draftDef, selectedStepIds, base, `${draftDef.name || '子流程'} · 提取`);
    if (!subDef) return;
    if (isDirty) {
      const ok = await confirmAction('将打开新提取的子流程草稿，当前未保存的父流程改动会丢失。确定继续吗？', '另存为子流程', '继续提取', true);
      if (!ok) return;
    }
    selectedRef = null;
    loadedReadOnly = false;
    loadedSourceSha256 = '';
    diskConflictSha = null;
    draftDef = subDef;
    draftScope = hasRepoLibrary ? 'repo' : 'global';
    loadedLayer = draftScope === 'repo' ? 'Repo' : 'Global';
    cancelPendingSync();
    isDirty = true;
    yamlDirtyFromDef = true;
    isNewDraft = true;
    selectedStepIds = [];
    danglingByStep = {};
    undoStack = [];
    redoStack = [];
    activePane = 'canvas';
    graphViewMode = 'author';
    callbacks.onSelectedRefChange?.(null);
    renderAllPanes(true);
    await syncFromDefinition(true);
    showToast(`已从选中节点提取子流程 ${subDef.id}，请确认 exits 后保存`);
  };

  const handleSaveWorkflow = async (forceOverwrite = false) => {
    if (activePane === 'yaml') {
      await syncFromYaml();
    } else if (draftDef) {
      // Flush any focused inspector input/textarea onchange before serializing
      const inspectorEl = mountedHost?.querySelector<HTMLElement>('#wfStudioInspector');
      const activeEl = document.activeElement as HTMLElement | null;
      if (inspectorEl && activeEl && inspectorEl.contains(activeEl)) {
        activeEl.blur();
        await Promise.resolve();
      }
      if (yamlDirtyFromDef || !draftYaml.trim()) {
        const serialized = await syncFromDefinition(true);
        if (!serialized) {
          showToast('工作流 YAML 序列化失败，请检查属性配置后重试');
          return;
        }
      }
    }
    const bareId = (draftDef?.id || '').trim();
    if (!bareId) {
      showToast('请先在属性检查器或 YAML 中填写有效的流程 ID');
      return;
    }
    if (draftScope === 'repo' && !hasRepoLibrary) {
      showToast('当前无活跃仓库，请保存至全局库 (Global)');
      draftScope = 'global';
      return;
    }
    if (hasCommandVerify && transport.mode === 'mcp') {
      showToast('安全策略禁止经 MCP 保存含 verify(command) 的工作流，请在 Web 看板人工授信保存');
      return;
    }
    if (hasCommandVerify && !trustCommandVerify) {
      showToast('含 verify(command) 的工作流须先勾选「人工授信 verify(command)」');
      return;
    }

    const expectedSha = !forceOverwrite && !isNewDraft && selectedRef === `${draftScope}:${bareId}` && loadedSourceSha256
      ? loadedSourceSha256
      : undefined;

    try {
      const saved = await transport.saveWorkflow({
        workflowId: bareId,
        yamlContent: draftYaml,
        scope: draftScope,
        trustCommandVerify: transport.mode === 'web' && hasCommandVerify && trustCommandVerify,
        expectedSourceSha256: expectedSha
      });
      invalidateWorkflowCatalogCache();
      loadedSourceSha256 = saved.sourceSha256 || '';
      selectedRef = saved.canonicalRef;
      loadedLayer = saved.layer;
      loadedReadOnly = false;
      isDirty = false;
      yamlDirtyFromDef = false;
      isNewDraft = false;
      diskConflictSha = null;
      diskConflictIgnoredSha = null;
      showToast(`已保存工作流：${saved.canonicalRef}`);
      callbacks.onSelectedRefChange?.(selectedRef);
      await loadCatalog(saved.canonicalRef);
      await callbacks.onLibraryChanged?.();
      renderToolbarState();
      renderDiskConflictBanner();
    } catch (err) {
      const e = err as Error & { status?: number; code?: string; actualSourceSha256?: string };
      if (e.status === 409 || e.code === 'WORKFLOW_CONFLICT' || e.message.includes('WORKFLOW_CONFLICT')) {
        diskConflictSha = e.actualSourceSha256 || 'updated';
        renderDiskConflictBanner();
        showToast('保存冲突：磁盘上的工作流已被其他会话修改，请选择重新加载或强制覆盖');
      } else {
        showToast(`保存失败：${e.message}`);
      }
    }
  };

  const handleDeleteWorkflow = async () => {
    if (!selectedRef || loadedReadOnly || isNewDraft) return;
    const layer = loadedLayer === 'Repo' ? 'repo' : 'global';
    const ok = await confirmAction(`确定删除工作流 ${selectedRef} 吗？删除后无法恢复。`, '删除工作流', '确认删除', true);
    if (!ok) return;
    cancelPendingSync();
    try {
      await transport.deleteWorkflow(selectedRef, layer);
      invalidateWorkflowCatalogCache();
      showToast(`已删除工作流：${selectedRef}`);
      selectedRef = null;
      draftDef = null;
      isDirty = false;
      yamlDirtyFromDef = false;
      await loadCatalog();
      await callbacks.onLibraryChanged?.();
    } catch (err) {
      showToast(`删除失败：${(err as Error).message}`);
    }
  };

  // ==================== DOM 局部刷新函数 ====================

  const renderSidebarList = () => {
    if (!mountedHost) return;
    const listEl = mountedHost.querySelector<HTMLElement>('#wfStudioList');
    if (!listEl) return;
    const q = searchQuery.trim().toLowerCase();
    const filtered = workflows.filter(w => {
      if (!includeShadowed && w.shadowedBy) return false;
      if (layerFilter && w.layer !== layerFilter) return false;
      if (kindFilter && w.kind !== kindFilter) return false;
      if (!q) return true;
      return `${w.canonicalRef} ${w.bareId} ${w.name} ${w.description}`.toLowerCase().includes(q);
    });

    if (filtered.length === 0) {
      listEl.innerHTML = '<div class="empty-col" style="padding:16px;">未匹配到工作流模板</div>';
      return;
    }

    listEl.innerHTML = filtered.map(w => {
      const active = selectedRef === w.canonicalRef && !isNewDraft;
      return `
        <button type="button" class="wf-lib-item ${active ? 'is-selected' : ''}" data-studio-ref="${esc(w.canonicalRef)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${esc(w.name || w.bareId)}</strong>
            ${layerBadgeHtml(w.layer)}
          </div>
          <div class="wf-lib-item-ref mono">${esc(w.canonicalRef)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">${w.kind === 'Subflow' ? '子流程' : '主流程'}</span>
            ${w.isReadOnly ? '<span class="tag">只读</span>' : ''}
            ${w.hasCommandVerify ? '<span class="tag tag-warn">command</span>' : ''}
            ${w.shadowedBy ? `<span class="tag tag-warn">被 ${esc(w.shadowedBy)} 遮蔽</span>` : ''}
          </div>
        </button>
      `;
    }).join('');

    listEl.querySelectorAll<HTMLButtonElement>('[data-studio-ref]').forEach(btn => {
      btn.onclick = () => {
        const ref = btn.dataset.studioRef;
        if (ref) void loadWorkflowByRef(ref);
      };
    });
  };

  const renderClipboardTray = () => {
    if (!mountedHost) return;
    const trayEl = mountedHost.querySelector<HTMLElement>('#wfClipboardTray');
    if (!trayEl) return;
    const clip = getWorkflowClipboard();
    if (!clip) {
      trayEl.classList.add('hidden');
      trayEl.innerHTML = '';
      return;
    }
    const canAnchor = selectedStepIds.length === 1;
    trayEl.classList.remove('hidden');
    trayEl.innerHTML = `
      <span class="wf-clip-info">📋 已复制 <strong>${clip.steps.length}</strong> 个节点 <span class="text-muted mono">(${esc(clip.sourceWorkflowRef)})</span></span>
      <div class="action-bar" style="gap:4px;">
        <button type="button" class="btn btn-primary btn-xs" id="wfClipPasteBtn" title="智能粘贴到当前工作流 (Ctrl+V)">粘贴 Ctrl+V</button>
        ${canAnchor ? `<button type="button" class="btn btn-xs" id="wfClipPasteAfterBtn" title="接在所选节点 ${esc(selectedStepIds[0])} 后粘贴">接在选中后</button>` : ''}
        <button type="button" class="btn btn-ghost btn-xs" id="wfClipClearBtn" title="清空节点剪贴板">✕</button>
      </div>
    `;
    trayEl.querySelector('#wfClipPasteBtn')?.addEventListener('click', () => { void handleSmartPaste(false); });
    trayEl.querySelector('#wfClipPasteAfterBtn')?.addEventListener('click', () => { void handleSmartPaste(true); });
    trayEl.querySelector('#wfClipClearBtn')?.addEventListener('click', () => { clearWorkflowClipboard(); });
  };

  const renderDiskConflictBanner = () => {
    if (!mountedHost) return;
    const el = mountedHost.querySelector<HTMLElement>('#wfDiskConflictBanner');
    if (!el) return;
    if (!diskConflictSha) {
      el.classList.add('hidden');
      el.innerHTML = '';
      return;
    }
    el.classList.remove('hidden');
    el.innerHTML = `
      <span>⚠ 磁盘版本已更新${isDirty ? '（当前草稿有未保存修改）' : ''} · 请选择处理方式：</span>
      <div class="action-bar" style="gap:5px;">
        <button type="button" class="btn btn-sm" id="wfReloadDiskBtn">重新加载</button>
        ${isDirty ? '<button type="button" class="btn btn-warn btn-sm" id="wfForceOverwriteBtn">强制覆盖保存</button>' : ''}
        <button type="button" class="btn btn-ghost btn-sm" id="wfIgnoreDiskBtn">忽略</button>
      </div>
    `;
    el.querySelector('#wfReloadDiskBtn')?.addEventListener('click', () => {
      if (selectedRef) void loadWorkflowByRef(selectedRef, true);
    });
    el.querySelector('#wfForceOverwriteBtn')?.addEventListener('click', () => {
      void handleSaveWorkflow(true);
    });
    el.querySelector('#wfIgnoreDiskBtn')?.addEventListener('click', () => {
      diskConflictIgnoredSha = diskConflictSha;
      diskConflictSha = null;
      renderDiskConflictBanner();
    });
  };

  const updateDiagnosticsUi = () => {
    if (!mountedHost) return;
    const bar = mountedHost.querySelector<HTMLElement>('#wfStudioDiagBar');
    if (!bar) return;
    if (diagnostics.length === 0) {
      bar.classList.add('hidden');
      bar.innerHTML = '';
      return;
    }
    const errCount = diagnostics.filter(d => !d.isWarning).length;
    bar.classList.remove('hidden');
    bar.innerHTML = `
      <div class="wf-diag-chips">
        ${diagnostics.slice(0, 6).map(d => `
          <button type="button" class="wf-diag-chip ${d.isWarning ? 'is-warn' : 'is-err'}" data-diag-step="${esc(d.stepId || '')}" title="${esc(d.message)}">
            ${d.isWarning ? '⚠' : '✕'} [${esc(d.code)}] ${d.stepId ? `${esc(d.stepId)}: ` : ''}${esc(d.message)}
          </button>
        `).join('')}
        ${diagnostics.length > 6 ? `<span class="text-muted" style="font-size:11px;">+${diagnostics.length - 6} 条诊断</span>` : ''}
      </div>
      <span class="text-faint" style="font-size:11px;white-space:nowrap;">${errCount > 0 ? `${errCount} 错误` : '仅警告'}</span>
    `;
    bar.querySelectorAll<HTMLButtonElement>('[data-diag-step]').forEach(btn => {
      btn.onclick = () => {
        const sid = btn.dataset.diagStep?.split('/')[0];
        if (!sid || !draftDef) return;
        if (draftDef.steps.some(s => s.id === sid)) {
          selectedStepIds = [sid];
          activePane = 'canvas';
          renderAllPanes(false);
          canvasCtrl?.centerOnNodes([sid]);
        }
      };
    });
  };

  const renderToolbarState = () => {
    if (!mountedHost) return;
    const titleEl = mountedHost.querySelector<HTMLElement>('#wfStudioTitle');
    const metaEl = mountedHost.querySelector<HTMLElement>('#wfStudioMeta');
    if (titleEl) {
      titleEl.innerHTML = `
        <span>${esc(draftDef?.name || draftDef?.id || '未选择工作流')}</span>
        ${isDirty ? '<span class="wf-dirty-dot" title="有未保存改动">●</span>' : ''}
        ${layerBadgeHtml(loadedLayer)}
        ${loadedReadOnly ? '<span class="tag">只读</span>' : ''}
      `;
    }
    if (metaEl) {
      metaEl.textContent = selectedRef || (draftDef ? `${draftScope}:${draftDef.id} (草稿)` : '');
    }

    const undoBtn = mountedHost.querySelector<HTMLButtonElement>('#wfUndoBtn');
    const redoBtn = mountedHost.querySelector<HTMLButtonElement>('#wfRedoBtn');
    if (undoBtn) undoBtn.disabled = loadedReadOnly || undoStack.length === 0;
    if (redoBtn) redoBtn.disabled = loadedReadOnly || redoStack.length === 0;

    const saveBtn = mountedHost.querySelector<HTMLButtonElement>('#wfSaveBtn');
    const forkBtn = mountedHost.querySelector<HTMLButtonElement>('#wfForkBtn');
    const delBtn = mountedHost.querySelector<HTMLButtonElement>('#wfDeleteBtn');
    const runBtn = mountedHost.querySelector<HTMLButtonElement>('#wfRunLocalBtn');
    const scopeSel = mountedHost.querySelector<HTMLSelectElement>('#wfSaveScopeSel');
    if (saveBtn) {
      saveBtn.classList.toggle('hidden', loadedReadOnly);
      saveBtn.disabled = hasCommandVerify && transport.mode === 'mcp';
    }
    if (forkBtn) forkBtn.classList.toggle('hidden', !loadedReadOnly);
    if (delBtn) delBtn.classList.toggle('hidden', loadedReadOnly || isNewDraft || !selectedRef);
    if (runBtn) {
      const canRun = Boolean(selectedRef && !isDirty && sessionLocalCompatible && (draftDef?.kind || 'workflow').toLowerCase() !== 'subflow');
      runBtn.classList.toggle('hidden', !canRun);
    }
    if (scopeSel) {
      scopeSel.classList.toggle('hidden', loadedReadOnly);
      const repoOpt = scopeSel.querySelector<HTMLOptionElement>('option[value="repo"]');
      if (repoOpt) repoOpt.disabled = !hasRepoLibrary;
      scopeSel.value = draftScope;
    }

    // 授信 verify(command) 提示
    const trustBar = mountedHost.querySelector<HTMLElement>('#wfTrustBar');
    if (trustBar) {
      trustBar.classList.toggle('hidden', !hasCommandVerify || loadedReadOnly);
      const cb = trustBar.querySelector<HTMLInputElement>('#wfStudioTrustCommandVerify');
      const hint = trustBar.querySelector<HTMLElement>('#wfStudioTrustHint');
      if (cb) {
        cb.disabled = transport.mode === 'mcp';
        cb.checked = trustCommandVerify;
      }
      if (hint) {
        hint.textContent = transport.mode === 'mcp'
          ? 'MCP 模式禁止保存 verify(command)，请切换至 Web 看板人工授信保存。'
          : '勾选后将记录人工授信审计日志并允许保存。';
      }
    }

    // 视图切换按钮高亮
    mountedHost.querySelectorAll<HTMLButtonElement>('[data-studio-pane]').forEach(b => {
      b.classList.toggle('active', b.dataset.studioPane === activePane);
    });
    mountedHost.querySelectorAll<HTMLButtonElement>('[data-graph-mode]').forEach(b => {
      b.classList.toggle('active', b.dataset.graphMode === graphViewMode);
    });
    const dirBtn = mountedHost.querySelector<HTMLButtonElement>('#wfDirToggleBtn');
    if (dirBtn) dirBtn.textContent = direction === 'TD' ? '方向: 纵向' : '方向: 横向';
    const toolBtn = mountedHost.querySelector<HTMLButtonElement>('#wfToolToggleBtn');
    if (toolBtn) toolBtn.textContent = interactionTool === 'pan' ? '抓手' : '框选';

    renderClipboardTray();
  };

  const updateYamlAndMetaUi = () => {
    if (!mountedHost) return;
    const yamlTa = mountedHost.querySelector<HTMLTextAreaElement>('#wfStudioYamlEditor');
    if (yamlTa) {
      yamlTa.readOnly = loadedReadOnly;
      if (document.activeElement !== yamlTa) {
        yamlTa.value = draftYaml;
      }
    }
    const mermaidEl = mountedHost.querySelector<HTMLElement>('#wfStudioMermaidPre');
    if (mermaidEl) {
      mermaidEl.textContent = preview?.mermaid || '（当前工作流尚未编译出 Mermaid 源码）';
    }
    updateDiagnosticsUi();
    renderToolbarState();
  };

  const renderInspectorOnly = () => {
    if (!inspectorCtrl || !draftDef) return;
    const subflows = workflows.filter(w => w.kind === 'Subflow');
    inspectorCtrl.render({
      transport,
      boardState,
      def: draftDef,
      selectedStepIds,
      readOnly: loadedReadOnly,
      skills,
      schema,
      subflows,
      danglingByStep,
      onMutate: (mutator, label) => { void mutateDefinition(mutator, label); },
      onSelectSteps: (ids) => {
        selectedStepIds = ids;
        renderCanvasAndInspector();
      },
      onResolveDangling: (stepId, info, targetId) => {
        void mutateDefinition(d => {
          const st = d.steps.find(s => s.id === stepId);
          if (!st) return;
          if (info.edgeKind === 'next') st.next = targetId;
          else if (info.edgeKind === 'onApprove') st.onApprove = targetId;
          else if (info.edgeKind === 'onReject') st.onReject = targetId;
          else if (info.edgeKind === 'onPass') st.onPass = targetId;
          else if (info.edgeKind === 'onFail') st.onFail = targetId;
          else if (info.edgeKind === 'onMergeFail') st.onMergeFail = targetId;
          else if (info.edgeKind === 'onMaxIterations') st.onMaxIterations = targetId;
          else if (info.edgeKind === 'decisionBranch' && st.branches) {
            const br = st.branches.find(b => b.name === info.branchName);
            if (br) br.target = targetId;
          } else if (info.edgeKind === 'subflowExit' && info.exitName) {
            st.exits = { ...(st.exits || {}), [info.exitName]: targetId };
          }
        }, '重连悬空边');
        danglingByStep[stepId] = (danglingByStep[stepId] || []).filter(x => x !== info);
        if (danglingByStep[stepId].length === 0) delete danglingByStep[stepId];
      },
      onDismissDangling: (stepId, idx) => {
        danglingByStep[stepId] = (danglingByStep[stepId] || []).filter((_, i) => i !== idx);
        if (danglingByStep[stepId].length === 0) delete danglingByStep[stepId];
        renderCanvasAndInspector();
      },
      onCopySelection: handleCopySelection,
      onDeleteSelection: () => { void handleDeleteSelection(); },
      onSaveAsSubflow: () => { void handleSaveAsSubflow(); },
      onForkWorkflow: () => { void forkCurrentToCustom(); },
      onOpenUserTierConfig: callbacks.onOpenUserTierConfig,
      onCloseSheet: () => {
        narrowSheetOpen = false;
        syncResponsiveOverlays();
      }
    });
  };

  const renderCanvasOnly = (fitIfFirst = false) => {
    if (!mountedHost) return;
    if (canvasCtrl && (draftDef || preview)) {
      const input = graphViewMode === 'flattened' && preview
        ? buildDagFromPreview(preview, draftDef, diagnostics)
        : draftDef
          ? buildDagFromDefinition(draftDef, diagnostics, danglingByStep)
          : buildDagFromPreview(preview!, null, diagnostics);
      canvasCtrl.render(input, {
        direction,
        readOnly: loadedReadOnly || graphViewMode === 'flattened',
        selectedStepIds,
        selectedEdgeId: selectedEdge?.id || null,
        fitIfFirst
      });
    }
    renderClipboardTray();
  };

  const renderCanvasAndInspector = (fitIfFirst = false) => {
    if (!mountedHost) return;
    renderCanvasOnly(fitIfFirst);
    renderInspectorOnly();
  };

  const syncResponsiveOverlays = () => {
    if (!mountedHost) return;
    const root = mountedHost.querySelector<HTMLElement>('.wf-studio');
    if (!root) return;
    root.classList.toggle('is-lib-open', libraryDrawerOpen);
    root.classList.toggle('is-sheet-open', narrowSheetOpen);
  };

  const renderAllPanes = (fitIfFirst = false) => {
    if (!mountedHost) return;
    mountedHost.querySelector<HTMLElement>('#wfPaneCanvas')?.classList.toggle('hidden', activePane !== 'canvas');
    mountedHost.querySelector<HTMLElement>('#wfPaneYaml')?.classList.toggle('hidden', activePane !== 'yaml');
    mountedHost.querySelector<HTMLElement>('#wfPaneMermaid')?.classList.toggle('hidden', activePane !== 'mermaid');
    renderSidebarList();
    renderToolbarState();
    renderDiskConflictBanner();
    updateYamlAndMetaUi();
    renderCanvasAndInspector(fitIfFirst);
    syncResponsiveOverlays();
  };

  const buildShellHtml = (): string => `
    <div class="wf-studio" data-wf-studio="true">
      <aside class="wf-studio-sidebar">
        <div class="wf-studio-side-head">
          <strong>工作流库</strong>
          <div class="action-bar" style="gap:4px;">
            <button type="button" id="wfNewFlowBtn" class="btn btn-primary btn-xs">+ 新建</button>
            <button type="button" id="wfNewSubflowBtn" class="btn btn-xs" title="新建可复用子流程">+ 子流程</button>
            <button type="button" id="wfRefreshLibBtn" class="btn btn-ghost btn-xs" title="刷新目录">↻</button>
            <button type="button" id="wfCloseLibDrawerBtn" class="btn btn-ghost btn-xs wf-only-tablet" title="关闭抽屉">✕</button>
          </div>
        </div>
        <div class="wf-lib-filters">
          <input id="wfStudioSearch" type="text" value="${esc(searchQuery)}" placeholder="搜索 ID / 名称 / 描述..." />
          <div class="wf-insp-row">
            <select id="wfStudioLayerFilter">
              <option value="">全部层级</option>
              <option value="Repo" ${layerFilter === 'Repo' ? 'selected' : ''}>仓库 (Repo)</option>
              <option value="Global" ${layerFilter === 'Global' ? 'selected' : ''}>全局 (Global)</option>
              <option value="Builtin" ${layerFilter === 'Builtin' ? 'selected' : ''}>内置 (Builtin)</option>
            </select>
            <select id="wfStudioKindFilter">
              <option value="">全部类型</option>
              <option value="Workflow" ${kindFilter === 'Workflow' ? 'selected' : ''}>主流程</option>
              <option value="Subflow" ${kindFilter === 'Subflow' ? 'selected' : ''}>子流程</option>
            </select>
          </div>
          <label class="checkbox-inline" style="font-size:11px;">
            <input id="wfStudioIncludeShadowed" type="checkbox" ${includeShadowed ? 'checked' : ''} />
            <span>显示被遮蔽模板</span>
          </label>
        </div>
        <div id="wfStudioList" class="wf-lib-list wf-studio-list"></div>
      </aside>
      <div class="wf-studio-lib-backdrop" id="wfLibBackdrop"></div>

      <section class="wf-studio-main">
        <header class="wf-studio-toolbar">
          <div class="wf-toolbar-row">
            <div class="wf-toolbar-left">
              <button type="button" id="wfToggleLibBtn" class="btn btn-xs wf-only-tablet" title="展开工作流列表">☰ 流程库</button>
              <div class="wf-title-block">
                <div id="wfStudioTitle" class="wf-studio-title">加载中…</div>
                <div id="wfStudioMeta" class="wf-studio-meta mono"></div>
              </div>
            </div>
            <div class="wf-toolbar-actions">
              <select id="wfSaveScopeSel" class="wf-scope-sel" title="保存目标库">
                <option value="global">全局库</option>
                <option value="repo">仓库库</option>
              </select>
              <button type="button" id="wfForkBtn" class="btn btn-primary btn-xs hidden">派生副本</button>
              <button type="button" id="wfSaveBtn" class="btn btn-primary btn-xs">保存</button>
              <button type="button" id="wfRunLocalBtn" class="btn btn-xs hidden" title="启动轻量 session_local 运行">▶ 试运行</button>
              <button type="button" id="wfDeleteBtn" class="btn btn-danger btn-xs hidden">删除</button>
              <button type="button" id="wfToggleSheetBtn" class="btn btn-xs wf-only-narrow">属性</button>
            </div>
          </div>

          <div class="wf-toolbar-row wf-toolbar-sub">
            <div class="wf-toolbar-group">
              <div class="view-switch">
                <button type="button" class="view-btn active" data-studio-pane="canvas">画布</button>
                <button type="button" class="view-btn" data-studio-pane="yaml">YAML</button>
                <button type="button" class="view-btn" data-studio-pane="mermaid">Mermaid</button>
              </div>
              <div class="view-switch" title="作者视图可编辑子流程单卡；展平视图展示编译后的子流程虚线框">
                <button type="button" class="view-btn active" data-graph-mode="author">作者</button>
                <button type="button" class="view-btn" data-graph-mode="flattened">展平</button>
              </div>
              <button type="button" id="wfDirToggleBtn" class="btn btn-xs">方向: 纵向</button>
              <button type="button" id="wfToolToggleBtn" class="btn btn-xs" title="切换画布拖动抓手与框选多选工具">抓手</button>
              <button type="button" id="wfFitBtn" class="btn btn-xs" title="适配视图 (0)">适配</button>
              <button type="button" id="wfZoomInBtn" class="btn btn-xs">+</button>
              <button type="button" id="wfZoomOutBtn" class="btn btn-xs">−</button>
            </div>
            <div class="wf-toolbar-group">
              <select id="wfAddStepSel" class="wf-add-step-sel" title="向画布新增步骤节点">
                <option value="">+ 添加节点…</option>
                <option value="agent">🤖 Agent 步骤</option>
                <option value="parallel">⑂ Parallel 并行只读扇出</option>
                <option value="approval">🛡 Approval 审批</option>
                <option value="verify">✓ Verify 验证</option>
                <option value="decision">❖ Decision 决策</option>
                <option value="publish">↗ Publish 阶段推分支</option>
                <option value="deliver">🚀 Deliver 终态交付</option>
                <option value="subflow">⧉ Subflow 子流程</option>
              </select>
              <button type="button" id="wfUndoBtn" class="btn btn-xs" title="撤销 (Ctrl+Z)">↶</button>
              <button type="button" id="wfRedoBtn" class="btn btn-xs" title="重做 (Ctrl+Shift+Z)">↷</button>
            </div>
          </div>

          <div id="wfClipboardTray" class="wf-clipboard-tray hidden"></div>
          <div id="wfDiskConflictBanner" class="banner banner-warn wf-disk-banner hidden"></div>
          <div id="wfTrustBar" class="banner banner-warn wf-trust-bar hidden">
            <label class="checkbox-inline" style="font-size:11.5px;color:var(--text);">
              <input id="wfStudioTrustCommandVerify" type="checkbox" />
              <span><strong>人工授信 verify(command)</strong></span>
            </label>
            <span id="wfStudioTrustHint" class="text-muted" style="font-size:11px;"></span>
          </div>
          <div id="wfStudioDiagBar" class="wf-diag-bar hidden"></div>
        </header>

        <div class="wf-studio-stage-wrap">
          <div id="wfPaneCanvas" class="wf-pane-fill"></div>
          <div id="wfPaneYaml" class="wf-pane-fill wf-yaml-pane hidden">
            <div class="wf-yaml-head">
              <span class="text-muted" style="font-size:11.5px;">规范 YAML 源码（支持保留手工 # 注释并直接保存）</span>
              <div class="action-bar" style="gap:5px;">
                <button type="button" id="wfYamlValidateBtn" class="btn btn-xs">校验并同步画布</button>
                <button type="button" id="wfYamlCopyBtn" class="btn btn-xs">复制 YAML</button>
              </div>
            </div>
            <textarea id="wfStudioYamlEditor" class="wf-studio-yaml-ta mono" spellcheck="false" placeholder="在此编写或编辑工作流 YAML..."></textarea>
          </div>
          <div id="wfPaneMermaid" class="wf-pane-fill wf-yaml-pane hidden">
            <div class="wf-yaml-head">
              <span class="text-muted" style="font-size:11.5px;">编译器生成的 Mermaid 流程图源码</span>
              <button type="button" id="wfCopyMermaidBtn" class="btn btn-xs">复制 Mermaid</button>
            </div>
            <pre id="wfStudioMermaidPre" class="wf-studio-mermaid-pre mono"></pre>
          </div>
        </div>
      </section>

      <aside class="wf-studio-inspector" id="wfStudioInspector"></aside>
    </div>
  `;

  const bindShellEvents = (host: HTMLElement) => {
    const canvasHost = host.querySelector<HTMLElement>('#wfPaneCanvas')!;
    const inspectorHost = host.querySelector<HTMLElement>('#wfStudioInspector')!;

    canvasCtrl = createWorkflowDagCanvas(canvasHost, {
      mode: 'studio',
      direction,
      readOnly: loadedReadOnly,
      initialViewport: savedViewport,
      onSelectionChange: (ids, edge) => {
        selectedStepIds = ids;
        selectedEdge = edge;
        if (ids.length > 0 && host.clientWidth < 720) {
          narrowSheetOpen = true;
          syncResponsiveOverlays();
        }
        renderInspectorOnly();
        renderClipboardTray();
      },
      onConnectPort: (fromId, portKind, toId) => {
        if (!draftDef || loadedReadOnly || graphViewMode === 'flattened') return;
        void mutateDefinition(d => {
          const st = d.steps.find(s => s.id === fromId);
          if (!st) return;
          if (portKind === 'next') st.next = toId;
          else if (portKind === 'onApprove') st.onApprove = toId;
          else if (portKind === 'onReject') st.onReject = toId;
          else if (portKind === 'onPass') st.onPass = toId;
          else if (portKind === 'onFail') st.onFail = toId;
          else if (portKind === 'onMergeFail') st.onMergeFail = toId;
          else if (portKind === 'decisionBranch') {
            st.branches = [...(st.branches || [])];
            const emptyBr = st.branches.find(b => !b.target);
            if (emptyBr) emptyBr.target = toId;
            else st.branches.push({ name: `to_${toId}`, target: toId, role: 'pass' });
          } else if (portKind === 'subflowExit') {
            const nextExits = { ...(st.exits || {}) };
            const emptyExitEntry = Object.entries(nextExits).find(([, target]) => !target || !String(target).trim());
            const exitKey = emptyExitEntry ? emptyExitEntry[0] : 'done';
            nextExits[exitKey] = toId;
            st.exits = nextExits;
          }
        }, `连接 ${fromId} → ${toId}`);
        // 自动清除匹配悬空记录
        if (danglingByStep[fromId]) {
          danglingByStep[fromId] = danglingByStep[fromId].filter(de => de.edgeKind !== portKind);
          if (danglingByStep[fromId].length === 0) delete danglingByStep[fromId];
        }
      },
      onDeleteEdge: (edge) => {
        selectedEdge = edge;
        void handleDeleteSelection();
      },
      onNodeDoubleClick: (stepId) => {
        selectedStepIds = [stepId];
        narrowSheetOpen = true;
        syncResponsiveOverlays();
        renderInspectorOnly();
      },
      onViewportChange: (vp) => {
        savedViewport = vp;
      }
    });
    canvasCtrl.setInteractionTool(interactionTool);

    inspectorCtrl = createWorkflowPropertyInspector(inspectorHost);

    // 侧边栏筛选与按钮
    const searchEl = host.querySelector<HTMLInputElement>('#wfStudioSearch')!;
    searchEl.oninput = () => { searchQuery = searchEl.value; renderSidebarList(); };
    const layerSel = host.querySelector<HTMLSelectElement>('#wfStudioLayerFilter')!;
    layerSel.onchange = () => { layerFilter = layerSel.value; renderSidebarList(); };
    const kindSel = host.querySelector<HTMLSelectElement>('#wfStudioKindFilter')!;
    kindSel.onchange = () => { kindFilter = kindSel.value; renderSidebarList(); };
    const shadowCb = host.querySelector<HTMLInputElement>('#wfStudioIncludeShadowed')!;
    shadowCb.onchange = () => { includeShadowed = shadowCb.checked; renderSidebarList(); };

    host.querySelector('#wfNewFlowBtn')?.addEventListener('click', () => { void startNewWorkflow('workflow'); });
    host.querySelector('#wfNewSubflowBtn')?.addEventListener('click', () => { void startNewWorkflow('subflow'); });
    host.querySelector('#wfRefreshLibBtn')?.addEventListener('click', () => {
      invalidateWorkflowCatalogCache();
      void loadCatalog();
    });

    // 响应式抽屉与窄屏 Sheet
    host.querySelector('#wfToggleLibBtn')?.addEventListener('click', () => {
      libraryDrawerOpen = !libraryDrawerOpen;
      syncResponsiveOverlays();
    });
    host.querySelector('#wfCloseLibDrawerBtn')?.addEventListener('click', () => {
      libraryDrawerOpen = false;
      syncResponsiveOverlays();
    });
    host.querySelector('#wfLibBackdrop')?.addEventListener('click', () => {
      libraryDrawerOpen = false;
      syncResponsiveOverlays();
    });
    host.querySelector('#wfToggleSheetBtn')?.addEventListener('click', () => {
      narrowSheetOpen = !narrowSheetOpen;
      syncResponsiveOverlays();
    });

    // 顶栏操作
    host.querySelector('#wfSaveBtn')?.addEventListener('click', () => { void handleSaveWorkflow(false); });
    host.querySelector('#wfForkBtn')?.addEventListener('click', () => { void forkCurrentToCustom(); });
    host.querySelector('#wfDeleteBtn')?.addEventListener('click', () => { void handleDeleteWorkflow(); });
    host.querySelector('#wfRunLocalBtn')?.addEventListener('click', () => {
      if (selectedRef) callbacks.onStartSessionLocal?.(selectedRef);
    });
    host.querySelector<HTMLSelectElement>('#wfSaveScopeSel')?.addEventListener('change', (ev) => {
      const val = (ev.target as HTMLSelectElement).value as 'global' | 'repo';
      draftScope = val === 'repo' && hasRepoLibrary ? 'repo' : 'global';
    });
    host.querySelector<HTMLInputElement>('#wfStudioTrustCommandVerify')?.addEventListener('change', (ev) => {
      trustCommandVerify = (ev.target as HTMLInputElement).checked;
    });

    // 画布工具栏
    host.querySelectorAll<HTMLButtonElement>('[data-studio-pane]').forEach(btn => {
      btn.onclick = () => {
        const next = btn.dataset.studioPane as StudioPane;
        if (next === activePane) return;
        const leavingYaml = activePane === 'yaml';
        activePane = next;
        renderAllPanes(false);
        if (leavingYaml && isDirty) {
          void syncFromYaml();
        }
      };
    });
    host.querySelectorAll<HTMLButtonElement>('[data-graph-mode]').forEach(btn => {
      btn.onclick = () => {
        const next = btn.dataset.graphMode as GraphViewMode;
        if (next === graphViewMode) return;
        graphViewMode = next;
        if (next === 'flattened' && !preview && draftDef) {
          void syncFromDefinition(true);
        } else {
          renderToolbarState();
          renderCanvasAndInspector(false);
        }
      };
    });
    host.querySelector('#wfDirToggleBtn')?.addEventListener('click', () => {
      direction = direction === 'TD' ? 'LR' : 'TD';
      renderToolbarState();
      renderCanvasAndInspector(false);
      window.requestAnimationFrame(() => canvasCtrl?.fitToView());
    });
    host.querySelector('#wfToolToggleBtn')?.addEventListener('click', () => {
      interactionTool = interactionTool === 'pan' ? 'select' : 'pan';
      canvasCtrl?.setInteractionTool(interactionTool);
      renderToolbarState();
    });
    host.querySelector('#wfFitBtn')?.addEventListener('click', () => canvasCtrl?.fitToView());
    host.querySelector('#wfZoomInBtn')?.addEventListener('click', () => canvasCtrl?.zoomBy(1.18));
    host.querySelector('#wfZoomOutBtn')?.addEventListener('click', () => canvasCtrl?.zoomBy(1 / 1.18));
    host.querySelector('#wfUndoBtn')?.addEventListener('click', () => applyUndoRedo('undo'));
    host.querySelector('#wfRedoBtn')?.addEventListener('click', () => applyUndoRedo('redo'));

    const addSel = host.querySelector<HTMLSelectElement>('#wfAddStepSel')!;
    addSel.onchange = () => {
      const k = addSel.value;
      addSel.value = '';
      if (k) void handleAddStep(k);
    };

    // YAML & Mermaid
    const yamlTa = host.querySelector<HTMLTextAreaElement>('#wfStudioYamlEditor')!;
    yamlTa.oninput = () => {
      cancelPendingSync();
      draftYaml = yamlTa.value;
      if (!loadedReadOnly) {
        isDirty = true;
        yamlDirtyFromDef = false;
        renderToolbarState();
      }
    };
    host.querySelector('#wfYamlValidateBtn')?.addEventListener('click', () => {
      void syncFromYaml().then(ok => {
        showToast(ok ? 'YAML 校验通过，已同步画布' : 'YAML 存在校验错误，请查看诊断条');
      });
    });
    host.querySelector('#wfYamlCopyBtn')?.addEventListener('click', () => {
      copyTextWithToast(draftYaml, '已复制工作流 YAML');
    });
    host.querySelector('#wfCopyMermaidBtn')?.addEventListener('click', () => {
      if (preview?.mermaid) copyTextWithToast(preview.mermaid, '已复制 Mermaid 源码');
    });

    unsubscribeClipboard = subscribeWorkflowClipboard(() => {
      if (isMounted()) renderClipboardTray();
    });

    // 完整快捷键（输入框/弹窗聚焦时自动禁用）
    keydownHandler = (ev: KeyboardEvent) => {
      if (!isMounted()) return;
      if (getTopModalId() !== null) return;
      const target = ev.target as HTMLElement | null;
      const tag = target?.tagName;
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || Boolean(target?.isContentEditable);
      if (isTyping) {
        if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 's') {
          ev.preventDefault();
          void handleSaveWorkflow(false);
        }
        return;
      }

      const mod = ev.ctrlKey || ev.metaKey;
      const key = ev.key.toLowerCase();
      if (mod && key === 'z' && !ev.shiftKey) {
        ev.preventDefault();
        applyUndoRedo('undo');
      } else if ((mod && key === 'z' && ev.shiftKey) || (mod && key === 'y')) {
        ev.preventDefault();
        applyUndoRedo('redo');
      } else if (mod && key === 'c' && selectedStepIds.length > 0) {
        ev.preventDefault();
        handleCopySelection();
      } else if (mod && key === 'v' && getWorkflowClipboard()) {
        ev.preventDefault();
        void handleSmartPaste(false);
      } else if (mod && key === 's') {
        ev.preventDefault();
        void handleSaveWorkflow(false);
      } else if (mod && key === 'a' && activePane === 'canvas' && draftDef) {
        ev.preventDefault();
        selectedStepIds = (draftDef.steps || []).map(s => s.id);
        renderCanvasAndInspector(false);
      } else if ((ev.key === 'Delete' || ev.key === 'Backspace') && activePane === 'canvas' && !loadedReadOnly && (selectedStepIds.length > 0 || selectedEdge)) {
        ev.preventDefault();
        void handleDeleteSelection();
      } else if (!mod && ev.key === '0' && activePane === 'canvas') {
        ev.preventDefault();
        canvasCtrl?.fitToView();
      } else if (ev.key === 'Escape') {
        if (narrowSheetOpen) {
          narrowSheetOpen = false;
          syncResponsiveOverlays();
        } else if (libraryDrawerOpen) {
          libraryDrawerOpen = false;
          syncResponsiveOverlays();
        } else if (selectedStepIds.length > 0 || selectedEdge) {
          selectedStepIds = [];
          selectedEdge = null;
          renderCanvasAndInspector(false);
        }
      }
    };
    window.addEventListener('keydown', keydownHandler);
  };

  const unmount = () => {
    cancelPendingSync();
    if (canvasCtrl) {
      savedViewport = canvasCtrl.getViewport();
      canvasCtrl.destroy();
      canvasCtrl = null;
    }
    if (inspectorCtrl) {
      inspectorCtrl.destroy();
      inspectorCtrl = null;
    }
    if (unsubscribeClipboard) {
      unsubscribeClipboard();
      unsubscribeClipboard = null;
    }
    if (keydownHandler) {
      window.removeEventListener('keydown', keydownHandler);
      keydownHandler = null;
    }
    mountedHost = null;
  };

  return {
    async mount(hostEl, nextBoardState, initialRef) {
      unmount();
      boardState = nextBoardState;
      lastBoardInspectorSig = computeBoardInspectorSig(nextBoardState);
      mountedHost = hostEl;
      hostEl.className = 'wf-studio-host';
      hostEl.innerHTML = buildShellHtml();
      bindShellEvents(hostEl);
      void loadSkillsAndSchema();
      if (draftDef && (!initialRef || initialRef === selectedRef)) {
        // 切回视图时恢复已有草稿、缩放与剪贴板，同时后台静默刷新目录
        renderAllPanes(false);
        void loadCatalog();
      } else {
        await loadCatalog(initialRef || selectedRef);
      }
    },
    unmount,
    updateBoardState(nextBoardState) {
      boardState = nextBoardState;
      if (!isMounted()) return;
      const nextSig = computeBoardInspectorSig(nextBoardState);
      if (nextSig === lastBoardInspectorSig) return;
      lastBoardInspectorSig = nextSig;
      const inspectorEl = mountedHost?.querySelector<HTMLElement>('#wfStudioInspector');
      if (inspectorEl && document.activeElement && inspectorEl.contains(document.activeElement)) {
        return;
      }
      renderInspectorOnly();
    },
    async openRef(ref) {
      if (ref && ref !== selectedRef) {
        await loadWorkflowByRef(ref);
      }
    },
    async refreshCatalogOnly() {
      if (!isMounted()) return;
      // 仅刷新左侧目录与冲突检测，绝不覆盖正在编辑的草稿！
      await loadCatalog();
    },
    resetForRepositoryChange() {
      cancelPendingSync();
      skillsLoaded = false;
      skills = [];
      schema = null;
      lastBoardInspectorSig = '';
      if (loadedLayer === 'Repo') {
        selectedRef = null;
        draftDef = null;
        draftYaml = '';
        isDirty = false;
        yamlDirtyFromDef = false;
        isNewDraft = false;
        loadedSourceSha256 = '';
        diskConflictSha = null;
        diskConflictIgnoredSha = null;
        selectedStepIds = [];
        selectedEdge = null;
        danglingByStep = {};
      }
      if (isMounted()) {
        void loadSkillsAndSchema();
        void loadCatalog();
      }
    },
    getSelectedRef() {
      return selectedRef;
    },
    hasUnsavedDraft() {
      return isDirty;
    }
  };
}
