import type { CanvasViewport } from '../../components/workflowDagCanvas';
import type { BoardTransport } from '../../transport';
import type {
  BoardPayload,
  WorkflowDefinition,
  WorkflowDiagnosticItem,
  WorkflowGraphPreview,
  WorkflowLibrarySummary,
  WorkflowSchemaDescription,
  WorkflowSkillSummary,
  WorkflowStepDefinition
} from '../../types';
import { confirmAction, showToast } from '../../utils';
import {
  normalizeStepKind,
  type DagDirection,
  type DanglingEdgeInfo,
  type PositionedDagEdge
} from '../../utils/dagLayout';
import {
  extractSubflowDefinition,
  extractWorkflowClipboardPayload,
  getWorkflowClipboard,
  saveWorkflowClipboard,
  smartPasteWorkflowNodes
} from '../../utils/workflowClipboard';
import { invalidateWorkflowCatalogCache } from '../../utils/workflowUi';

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

export type StudioPane = 'canvas' | 'yaml' | 'mermaid';
export type GraphViewMode = 'author' | 'flattened';

export interface HistoryEntry {
  def: WorkflowDefinition;
  selectedStepIds: string[];
  danglingByStep: Record<string, DanglingEdgeInfo[]>;
}

export interface WorkflowStudioState {
  boardState: BoardPayload | null;
  workflows: WorkflowLibrarySummary[];
  hasRepoLibrary: boolean;
  skills: WorkflowSkillSummary[];
  schema: WorkflowSchemaDescription | null;
  skillsLoaded: boolean;

  searchQuery: string;
  layerFilter: string;
  kindFilter: string;
  includeShadowed: boolean;

  selectedRef: string | null;
  loadedLayer: string;
  loadedReadOnly: boolean;
  loadedSourceSha256: string;
  diskConflictSha: string | null;
  diskConflictIgnoredSha: string | null;

  draftDef: WorkflowDefinition | null;
  draftYaml: string;
  draftScope: 'global' | 'repo';
  draftHasComments: boolean;
  visualCommentWarned: boolean;
  isDirty: boolean;
  yamlDirtyFromDef: boolean;
  isNewDraft: boolean;
  trustCommandVerify: boolean;
  lastBoardInspectorSig: string;

  preview: WorkflowGraphPreview | null;
  diagnostics: WorkflowDiagnosticItem[];
  hasCommandVerify: boolean;
  sessionLocalCompatible: boolean;

  activePane: StudioPane;
  graphViewMode: GraphViewMode;
  direction: DagDirection;
  interactionTool: 'pan' | 'select';
  savedViewport: CanvasViewport | null;

  selectedStepIds: string[];
  selectedEdge: PositionedDagEdge | null;
  danglingByStep: Record<string, DanglingEdgeInfo[]>;

  undoStack: HistoryEntry[];
  redoStack: HistoryEntry[];

  libraryDrawerOpen: boolean;
  narrowSheetOpen: boolean;
}

export interface WorkflowStudioDomAdapter {
  isMounted(): boolean;
  renderSidebarList(): void;
  renderClipboardTray(): void;
  renderDiskConflictBanner(): void;
  updateDiagnosticsUi(): void;
  renderToolbarState(): void;
  updateYamlAndMetaUi(): void;
  renderInspectorOnly(): void;
  renderCanvasOnly(fitIfFirst?: boolean): void;
  renderCanvasAndInspector(fitIfFirst?: boolean): void;
  renderAllPanes(fitIfFirst?: boolean): void;
  centerOnNodes(ids: string[]): void;
  flushFocusedInspectorInput(): Promise<void>;
  isInspectorFocused(): boolean;
  setCatalogError(message: string): void;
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

export function computeBoardInspectorSig(state: BoardPayload | null): string {
  if (!state) return '';
  return JSON.stringify({
    repoId: state.activeRepositoryId || '',
    defaultAdapter: state.config?.defaultAdapter || '',
    defaultModel: state.config?.defaultModel || '',
    verifyPresets: state.config?.verifyPresets || [],
    tiers: state.userConfig?.modelTiers || null,
    adapters: (state.adapters || []).map(a => `${a.name}:${a.isAvailable}:${a.statusSummary || ''}`)
  });
}

export interface WorkflowStudioStore {
  readonly state: WorkflowStudioState;
  bindDom(dom: WorkflowStudioDomAdapter): void;
  cancelPendingSync(): void;
  syncFromDefinition(immediate?: boolean): Promise<boolean>;
  syncFromYaml(): Promise<boolean>;
  mutateDefinition(
    mutator: (draft: WorkflowDefinition) => void,
    label?: string,
    opts?: { skipCommentPrompt?: boolean; nextSelection?: string[]; nextDangling?: Record<string, DanglingEdgeInfo[]> }
  ): Promise<boolean>;
  applyUndoRedo(dir: 'undo' | 'redo'): void;
  loadSkillsAndSchema(): Promise<void>;
  loadCatalog(autoOpenRef?: string | null): Promise<void>;
  loadWorkflowByRef(ref: string, skipDirtyConfirm?: boolean): Promise<void>;
  startNewWorkflow(kind: 'workflow' | 'subflow'): Promise<void>;
  forkCurrentToCustom(): Promise<boolean>;
  handleCopySelection(): void;
  handleSmartPaste(anchorAfterSelected?: boolean): Promise<void>;
  handleDeleteSelection(): Promise<void>;
  handleAddStep(kind: string): Promise<void>;
  handleSaveAsSubflow(): Promise<void>;
  handleSaveWorkflow(forceOverwrite?: boolean): Promise<void>;
  handleDeleteWorkflow(): Promise<void>;
  handleConnectPort(fromId: string, portKind: string, toId: string): void;
  handleResolveDangling(stepId: string, info: DanglingEdgeInfo, targetId: string): void;
  handleDismissDangling(stepId: string, idx: number): void;
  updateBoardState(nextBoardState: BoardPayload | null): void;
  resetForRepositoryChange(): void;
}

export function createWorkflowStudioStore(
  transport: BoardTransport,
  callbacks: WorkflowStudioCallbacks = {}
): WorkflowStudioStore {
  // 持久状态：切换视图不丢失草稿、视口、撤销栈、剪贴板
  const state: WorkflowStudioState = {
    boardState: null,
    workflows: [],
    hasRepoLibrary: false,
    skills: [],
    schema: null,
    skillsLoaded: false,

    searchQuery: '',
    layerFilter: '',
    kindFilter: '',
    includeShadowed: true,

    selectedRef: null,
    loadedLayer: 'Global',
    loadedReadOnly: false,
    loadedSourceSha256: '',
    diskConflictSha: null,
    diskConflictIgnoredSha: null,

    draftDef: null,
    draftYaml: '',
    draftScope: 'global',
    draftHasComments: false,
    visualCommentWarned: false,
    isDirty: false,
    yamlDirtyFromDef: false,
    isNewDraft: false,
    trustCommandVerify: false,
    lastBoardInspectorSig: '',

    preview: null,
    diagnostics: [],
    hasCommandVerify: false,
    sessionLocalCompatible: false,

    activePane: 'canvas',
    graphViewMode: 'author',
    direction: 'TD',
    interactionTool: 'pan',
    savedViewport: null,

    selectedStepIds: [],
    selectedEdge: null,
    danglingByStep: {},

    undoStack: [],
    redoStack: [],

    libraryDrawerOpen: false,
    narrowSheetOpen: false
  };

  let dom: WorkflowStudioDomAdapter | null = null;
  let serializeTimer: number | undefined;
  let serializeSeq = 0;

  const isMounted = () => Boolean(dom?.isMounted());

  const cancelPendingSync = () => {
    window.clearTimeout(serializeTimer);
    serializeTimer = undefined;
    serializeSeq++;
  };

  const pushUndoSnapshot = () => {
    if (!state.draftDef) return;
    state.undoStack.push({
      def: cloneDef(state.draftDef),
      selectedStepIds: [...state.selectedStepIds],
      danglingByStep: cloneDef(state.danglingByStep)
    });
    if (state.undoStack.length > MAX_UNDO_STEPS) state.undoStack.shift();
    state.redoStack = [];
  };

  const syncFromDefinition = async (immediate = false): Promise<boolean> => {
    if (!state.draftDef) return false;
    window.clearTimeout(serializeTimer);
    serializeTimer = undefined;
    const run = async (): Promise<boolean> => {
      if (!state.draftDef) return false;
      const seq = ++serializeSeq;
      try {
        const res = await transport.serializeWorkflow({
          definition: state.draftDef,
          workflowId: state.draftDef.id || 'custom-flow',
          scope: state.draftScope
        });
        if (seq !== serializeSeq) return false;
        state.draftYaml = res.yamlContent || state.draftYaml;
        state.yamlDirtyFromDef = false;
        state.preview = res.preview || null;
        state.diagnostics = res.diagnostics || [];
        state.hasCommandVerify = Boolean(res.hasCommandVerify);
        state.sessionLocalCompatible = Boolean(res.sessionLocalCompatible);
        dom?.updateYamlAndMetaUi();
        dom?.renderCanvasOnly();
        return true;
      } catch (err) {
        if (seq !== serializeSeq) return false;
        state.diagnostics = [{ code: 'SERIALIZE_ERROR', message: (err as Error).message }];
        dom?.updateDiagnosticsUi();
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
        yamlContent: state.draftYaml,
        workflowId: state.draftDef?.id || undefined,
        scope: state.draftScope
      });
      if (seq !== serializeSeq) return false;
      if (res.definition) state.draftDef = res.definition;
      state.draftHasComments = Boolean(res.hasComments);
      state.preview = res.preview || null;
      state.diagnostics = res.diagnostics || [];
      state.hasCommandVerify = Boolean(res.hasCommandVerify);
      state.sessionLocalCompatible = Boolean(res.sessionLocalCompatible);
      dom?.updateYamlAndMetaUi();
      dom?.renderCanvasAndInspector();
      return res.valid;
    } catch (err) {
      state.diagnostics = [{ code: 'PARSE_ERROR', message: (err as Error).message }];
      dom?.updateDiagnosticsUi();
      return false;
    }
  };

  const mutateDefinition = async (
    mutator: (draft: WorkflowDefinition) => void,
    _label?: string,
    opts: { skipCommentPrompt?: boolean; nextSelection?: string[]; nextDangling?: Record<string, DanglingEdgeInfo[]> } = {}
  ): Promise<boolean> => {
    if (!state.draftDef) return false;
    if (state.loadedReadOnly) {
      showToast('内置模板只读，请先点击「派生副本」或粘贴时一键派生');
      return false;
    }
    if (state.draftHasComments && !state.visualCommentWarned && !opts.skipCommentPrompt) {
      const ok = await confirmAction(
        '该 YAML 包含手工 # 注释。可视化编辑重新序列化后会移除手工注释；如需完整保留注释，请切换至「YAML 源码」标签页直接编辑。\n\n是否继续可视化编辑？',
        'YAML 注释保留提示',
        '继续可视化编辑'
      );
      if (!ok) return false;
      state.visualCommentWarned = true;
    }

    pushUndoSnapshot();
    mutator(state.draftDef);
    if (opts.nextSelection) state.selectedStepIds = opts.nextSelection;
    if (opts.nextDangling) state.danglingByStep = opts.nextDangling;
    state.isDirty = true;
    state.yamlDirtyFromDef = true;
    dom?.renderToolbarState();
    dom?.renderCanvasAndInspector();
    void syncFromDefinition(false);
    return true;
  };

  const applyUndoRedo = (dir: 'undo' | 'redo') => {
    if (!state.draftDef || state.loadedReadOnly) return;
    const src = dir === 'undo' ? state.undoStack : state.redoStack;
    const dst = dir === 'undo' ? state.redoStack : state.undoStack;
    const entry = src.pop();
    if (!entry) return;
    dst.push({
      def: cloneDef(state.draftDef),
      selectedStepIds: [...state.selectedStepIds],
      danglingByStep: cloneDef(state.danglingByStep)
    });
    state.draftDef = entry.def;
    state.selectedStepIds = entry.selectedStepIds;
    state.danglingByStep = entry.danglingByStep;
    state.selectedEdge = null;
    state.isDirty = true;
    state.yamlDirtyFromDef = true;
    dom?.renderToolbarState();
    dom?.renderCanvasAndInspector();
    void syncFromDefinition(false);
  };

  const loadSkillsAndSchema = async () => {
    if (state.skillsLoaded) return;
    state.skillsLoaded = true;
    try {
      const [skRes, scRes] = await Promise.all([
        transport.listSkills().catch(() => null),
        transport.getWorkflowSchema().catch(() => null)
      ]);
      if (skRes?.skills) state.skills = skRes.skills;
      if (scRes) state.schema = scRes;
      if (isMounted()) dom?.renderInspectorOnly();
    } catch {
      // non-fatal
    }
  };

  const loadWorkflowByRef = async (ref: string, skipDirtyConfirm = false) => {
    if (!skipDirtyConfirm && state.isDirty) {
      const ok = await confirmAction('当前工作流有未保存改动，切换将丢弃草稿。确定切换吗？', '未保存改动', '丢弃并切换', true);
      if (!ok) return;
    }
    cancelPendingSync();
    try {
      const item = await transport.getWorkflow(ref);
      state.selectedRef = item.canonicalRef;
      state.loadedLayer = item.layer;
      state.loadedReadOnly = Boolean(item.isReadOnly);
      state.loadedSourceSha256 = item.sourceSha256 || '';
      state.diskConflictSha = null;
      state.diskConflictIgnoredSha = null;
      state.draftYaml = item.yamlContent || '';
      state.draftDef = item.definition ? cloneDef(item.definition) : null;
      state.draftHasComments = Boolean(item.hasComments);
      state.visualCommentWarned = false;
      state.draftScope = item.layer === 'Repo' && state.hasRepoLibrary ? 'repo' : 'global';
      state.isDirty = false;
      state.yamlDirtyFromDef = false;
      state.isNewDraft = false;
      state.trustCommandVerify = false;
      state.preview = item.preview || null;
      state.diagnostics = item.diagnostics || [];
      state.hasCommandVerify = Boolean(item.hasCommandVerify);
      state.sessionLocalCompatible = typeof item.sessionLocalCompatible === 'boolean'
        ? item.sessionLocalCompatible
        : Boolean(item.valid && !item.hasCommandVerify);
      state.selectedStepIds = [];
      state.selectedEdge = null;
      state.danglingByStep = {};
      state.undoStack = [];
      state.redoStack = [];
      state.savedViewport = null;
      state.libraryDrawerOpen = false;
      state.narrowSheetOpen = false;

      // 若缺少 definition（解析失败），切到 YAML 源码页方便修正
      if (!state.draftDef) {
        state.activePane = 'yaml';
      }

      callbacks.onSelectedRefChange?.(state.selectedRef);
      if (isMounted()) {
        dom?.renderAllPanes(true);
      }
    } catch (err) {
      showToast(`加载工作流失败：${(err as Error).message}`);
    }
  };

  const loadCatalog = async (autoOpenRef?: string | null) => {
    try {
      const res = await transport.listWorkflows({ includeShadowed: true });
      state.workflows = res.workflows || [];
      state.hasRepoLibrary = Boolean(res.hasRepoLibrary);
      if (!state.hasRepoLibrary && state.draftScope === 'repo') {
        state.draftScope = 'global';
      }

      // 检查当前打开流程的磁盘 SHA 是否发生变化（避免后台轮询静默覆盖草稿）
      if (state.selectedRef && !state.isNewDraft) {
        const latest = state.workflows.find(w => w.canonicalRef === state.selectedRef);
        if (latest && state.loadedSourceSha256 && latest.sourceSha256 && latest.sourceSha256 !== state.loadedSourceSha256) {
          if (latest.sourceSha256 !== state.diskConflictIgnoredSha) {
            state.diskConflictSha = latest.sourceSha256;
          }
        }
      }

      if (isMounted()) {
        dom?.renderSidebarList();
        dom?.renderDiskConflictBanner();
      }

      const targetRef = autoOpenRef || (!state.draftDef ? (state.selectedRef || state.workflows[0]?.canonicalRef || null) : null);
      if (targetRef && targetRef !== state.selectedRef) {
        await loadWorkflowByRef(targetRef, true);
      } else if (targetRef && !state.draftDef) {
        await loadWorkflowByRef(targetRef, true);
      }
    } catch (err) {
      if (isMounted()) {
        dom?.setCatalogError((err as Error).message);
      }
    }
  };

  const startNewWorkflow = async (kind: 'workflow' | 'subflow') => {
    if (state.isDirty) {
      const ok = await confirmAction('当前草稿尚未保存，新建将替换当前编辑区。确定继续吗？', '新建工作流', '继续新建', true);
      if (!ok) return;
    }
    cancelPendingSync();
    const def = createStarterDefinition(kind);
    state.selectedRef = null;
    state.loadedLayer = state.hasRepoLibrary ? 'Repo' : 'Global';
    state.loadedReadOnly = false;
    state.loadedSourceSha256 = '';
    state.diskConflictSha = null;
    state.diskConflictIgnoredSha = null;
    state.draftDef = def;
    state.draftScope = state.hasRepoLibrary ? 'repo' : 'global';
    state.draftHasComments = false;
    state.visualCommentWarned = false;
    state.isDirty = true;
    state.yamlDirtyFromDef = true;
    state.isNewDraft = true;
    state.trustCommandVerify = false;
    state.selectedStepIds = [];
    state.selectedEdge = null;
    state.danglingByStep = {};
    state.undoStack = [];
    state.redoStack = [];
    state.savedViewport = null;
    state.activePane = 'canvas';
    state.graphViewMode = 'author';
    state.libraryDrawerOpen = false;
    callbacks.onSelectedRefChange?.(null);
    if (isMounted()) dom?.renderAllPanes(true);
    await syncFromDefinition(true);
  };

  const forkCurrentToCustom = async (): Promise<boolean> => {
    if (!state.draftDef) return false;
    cancelPendingSync();
    const baseId = (state.draftDef.id || 'custom-flow').replace(/[^a-z0-9/_-]/gi, '-').toLowerCase();
    const nextId = baseId.endsWith('-custom') ? `${baseId}-2` : `${baseId}-custom`;
    state.draftDef = cloneDef(state.draftDef);
    state.draftDef.id = nextId;
    state.draftDef.name = `${state.draftDef.name || baseId} (自定义副本)`;
    state.selectedRef = null;
    state.loadedReadOnly = false;
    state.loadedSourceSha256 = '';
    state.diskConflictSha = null;
    state.draftScope = state.hasRepoLibrary ? 'repo' : 'global';
    state.loadedLayer = state.draftScope === 'repo' ? 'Repo' : 'Global';
    state.isDirty = true;
    state.yamlDirtyFromDef = true;
    state.isNewDraft = true;
    state.graphViewMode = 'author';
    state.undoStack = [];
    state.redoStack = [];
    callbacks.onSelectedRefChange?.(null);
    if (isMounted()) dom?.renderAllPanes(false);
    await syncFromDefinition(true);
    showToast(`已派生自定义副本 ${nextId}，可自由编辑并保存`);
    return true;
  };

  const handleCopySelection = () => {
    if (!state.draftDef || state.selectedStepIds.length === 0) {
      showToast('请先在画布中选中至少 1 个节点');
      return;
    }
    const payload = extractWorkflowClipboardPayload(state.draftDef, state.selectedStepIds, state.selectedRef || state.draftDef.id || 'draft');
    if (!payload) return;
    saveWorkflowClipboard(payload);
    showToast(`已复制 ${payload.steps.length} 个节点（可跨工作流粘贴）`);
    dom?.renderClipboardTray();
  };

  const handleSmartPaste = async (anchorAfterSelected = false) => {
    const payload = getWorkflowClipboard();
    if (!payload) {
      showToast('剪贴板为空，请先在任意工作流中复制节点');
      return;
    }
    if (!state.draftDef) {
      await startNewWorkflow('workflow');
    }
    if (!state.draftDef) return;

    if (state.loadedReadOnly) {
      const ok = await confirmAction(
        `当前打开的是只读内置模板 (${state.selectedRef || state.draftDef.id})。\n是否一键派生自定义副本并将剪贴板中的 ${payload.steps.length} 个节点粘贴进去？`,
        '派生副本并粘贴',
        '派生并粘贴'
      );
      if (!ok) return;
      await forkCurrentToCustom();
    }

    const anchorStepId = anchorAfterSelected && state.selectedStepIds.length === 1 ? state.selectedStepIds[0] : null;
    const res = smartPasteWorkflowNodes(state.draftDef, payload, { anchorStepId });
    const mergedDangling: Record<string, DanglingEdgeInfo[]> = { ...state.danglingByStep };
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
      state.activePane = 'canvas';
      state.graphViewMode = 'author';
      dom?.renderAllPanes(false);
      window.requestAnimationFrame(() => dom?.centerOnNodes(res.pastedStepIds));
      showToast(res.summary);
    }
  };

  const handleDeleteSelection = async () => {
    if (!state.draftDef || state.loadedReadOnly) return;
    if (state.selectedEdge) {
      const edge = state.selectedEdge;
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
      state.selectedEdge = null;
      return;
    }
    if (state.selectedStepIds.length === 0) return;
    const delSet = new Set(state.selectedStepIds);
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
    for (const id of delSet) delete state.danglingByStep[id];
  };

  const handleAddStep = async (kind: string) => {
    if (!state.draftDef) {
      await startNewWorkflow('workflow');
    }
    if (!state.draftDef) return;
    if (state.loadedReadOnly) {
      const ok = await confirmAction('内置模板只读，是否先派生自定义副本再添加节点？', '派生副本', '派生副本');
      if (!ok) return;
      await forkCurrentToCustom();
    }
    const existingIds = new Set(state.draftDef.steps.map(s => s.id));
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
      newStep.uses = state.workflows.find(w => w.kind === 'Subflow')?.canonicalRef || '';
      newStep.exits = { done: '' };
    }

    const anchorId = state.selectedStepIds.length === 1 ? state.selectedStepIds[0] : null;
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
      state.activePane = 'canvas';
      state.graphViewMode = 'author';
      dom?.renderAllPanes(false);
      window.requestAnimationFrame(() => dom?.centerOnNodes([newId]));
    }
  };

  const handleSaveAsSubflow = async () => {
    if (!state.draftDef || state.selectedStepIds.length === 0) return;
    const base = `${(state.draftDef.id || 'flow').replace(/[^a-z0-9_-]/gi, '-')}-sub`;
    const subDef = extractSubflowDefinition(state.draftDef, state.selectedStepIds, base, `${state.draftDef.name || '子流程'} · 提取`);
    if (!subDef) return;
    if (state.isDirty) {
      const ok = await confirmAction('将打开新提取的子流程草稿，当前未保存的父流程改动会丢失。确定继续吗？', '另存为子流程', '继续提取', true);
      if (!ok) return;
    }
    state.selectedRef = null;
    state.loadedReadOnly = false;
    state.loadedSourceSha256 = '';
    state.diskConflictSha = null;
    state.draftDef = subDef;
    state.draftScope = state.hasRepoLibrary ? 'repo' : 'global';
    state.loadedLayer = state.draftScope === 'repo' ? 'Repo' : 'Global';
    cancelPendingSync();
    state.isDirty = true;
    state.yamlDirtyFromDef = true;
    state.isNewDraft = true;
    state.selectedStepIds = [];
    state.danglingByStep = {};
    state.undoStack = [];
    state.redoStack = [];
    state.activePane = 'canvas';
    state.graphViewMode = 'author';
    callbacks.onSelectedRefChange?.(null);
    dom?.renderAllPanes(true);
    await syncFromDefinition(true);
    showToast(`已从选中节点提取子流程 ${subDef.id}，请确认 exits 后保存`);
  };

  const handleSaveWorkflow = async (forceOverwrite = false) => {
    if (state.activePane === 'yaml') {
      await syncFromYaml();
    } else if (state.draftDef) {
      // Flush any focused inspector input/textarea onchange before serializing
      await dom?.flushFocusedInspectorInput();
      if (state.yamlDirtyFromDef || !state.draftYaml.trim()) {
        const serialized = await syncFromDefinition(true);
        if (!serialized) {
          showToast('工作流 YAML 序列化失败，请检查属性配置后重试');
          return;
        }
      }
    }
    const bareId = (state.draftDef?.id || '').trim();
    if (!bareId) {
      showToast('请先在属性检查器或 YAML 中填写有效的流程 ID');
      return;
    }
    if (state.draftScope === 'repo' && !state.hasRepoLibrary) {
      showToast('当前无活跃仓库，请保存至全局库 (Global)');
      state.draftScope = 'global';
      return;
    }
    if (state.hasCommandVerify && transport.mode === 'mcp') {
      showToast('安全策略禁止经 MCP 保存含 verify(command) 的工作流，请在 Web 看板人工授信保存');
      return;
    }
    if (state.hasCommandVerify && !state.trustCommandVerify) {
      showToast('含 verify(command) 的工作流须先勾选「人工授信 verify(command)」');
      return;
    }

    const expectedSha = !forceOverwrite && !state.isNewDraft && state.selectedRef === `${state.draftScope}:${bareId}` && state.loadedSourceSha256
      ? state.loadedSourceSha256
      : undefined;

    try {
      const saved = await transport.saveWorkflow({
        workflowId: bareId,
        yamlContent: state.draftYaml,
        scope: state.draftScope,
        trustCommandVerify: transport.mode === 'web' && state.hasCommandVerify && state.trustCommandVerify,
        expectedSourceSha256: expectedSha
      });
      invalidateWorkflowCatalogCache();
      state.loadedSourceSha256 = saved.sourceSha256 || '';
      state.selectedRef = saved.canonicalRef;
      state.loadedLayer = saved.layer;
      state.loadedReadOnly = false;
      state.isDirty = false;
      state.yamlDirtyFromDef = false;
      state.isNewDraft = false;
      state.diskConflictSha = null;
      state.diskConflictIgnoredSha = null;
      showToast(`已保存工作流：${saved.canonicalRef}`);
      callbacks.onSelectedRefChange?.(state.selectedRef);
      await loadCatalog(saved.canonicalRef);
      await callbacks.onLibraryChanged?.();
      dom?.renderToolbarState();
      dom?.renderDiskConflictBanner();
    } catch (err) {
      const e = err as Error & { status?: number; code?: string; actualSourceSha256?: string };
      if (e.status === 409 || e.code === 'WORKFLOW_CONFLICT' || e.message.includes('WORKFLOW_CONFLICT')) {
        state.diskConflictSha = e.actualSourceSha256 || 'updated';
        dom?.renderDiskConflictBanner();
        showToast('保存冲突：磁盘上的工作流已被其他会话修改，请选择重新加载或强制覆盖');
      } else {
        showToast(`保存失败：${e.message}`);
      }
    }
  };

  const handleDeleteWorkflow = async () => {
    if (!state.selectedRef || state.loadedReadOnly || state.isNewDraft) return;
    const layer = state.loadedLayer === 'Repo' ? 'repo' : 'global';
    const ok = await confirmAction(`确定删除工作流 ${state.selectedRef} 吗？删除后无法恢复。`, '删除工作流', '确认删除', true);
    if (!ok) return;
    cancelPendingSync();
    try {
      await transport.deleteWorkflow(state.selectedRef, layer);
      invalidateWorkflowCatalogCache();
      showToast(`已删除工作流：${state.selectedRef}`);
      state.selectedRef = null;
      state.draftDef = null;
      state.isDirty = false;
      state.yamlDirtyFromDef = false;
      await loadCatalog();
      await callbacks.onLibraryChanged?.();
    } catch (err) {
      showToast(`删除失败：${(err as Error).message}`);
    }
  };

  const handleConnectPort = (fromId: string, portKind: string, toId: string) => {
    if (!state.draftDef || state.loadedReadOnly || state.graphViewMode === 'flattened') return;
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
    if (state.danglingByStep[fromId]) {
      state.danglingByStep[fromId] = state.danglingByStep[fromId].filter(de => de.edgeKind !== portKind);
      if (state.danglingByStep[fromId].length === 0) delete state.danglingByStep[fromId];
    }
  };

  const handleResolveDangling = (stepId: string, info: DanglingEdgeInfo, targetId: string) => {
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
    state.danglingByStep[stepId] = (state.danglingByStep[stepId] || []).filter(x => x !== info);
    if (state.danglingByStep[stepId].length === 0) delete state.danglingByStep[stepId];
  };

  const handleDismissDangling = (stepId: string, idx: number) => {
    state.danglingByStep[stepId] = (state.danglingByStep[stepId] || []).filter((_, i) => i !== idx);
    if (state.danglingByStep[stepId].length === 0) delete state.danglingByStep[stepId];
    dom?.renderCanvasAndInspector();
  };

  const updateBoardState = (nextBoardState: BoardPayload | null) => {
    state.boardState = nextBoardState;
    if (!isMounted()) return;
    const nextSig = computeBoardInspectorSig(nextBoardState);
    if (nextSig === state.lastBoardInspectorSig) return;
    state.lastBoardInspectorSig = nextSig;
    if (dom?.isInspectorFocused()) {
      return;
    }
    dom?.renderInspectorOnly();
  };

  const resetForRepositoryChange = () => {
    cancelPendingSync();
    state.skillsLoaded = false;
    state.skills = [];
    state.schema = null;
    state.lastBoardInspectorSig = '';
    if (state.loadedLayer === 'Repo') {
      state.selectedRef = null;
      state.draftDef = null;
      state.draftYaml = '';
      state.isDirty = false;
      state.yamlDirtyFromDef = false;
      state.isNewDraft = false;
      state.loadedSourceSha256 = '';
      state.diskConflictSha = null;
      state.diskConflictIgnoredSha = null;
      state.selectedStepIds = [];
      state.selectedEdge = null;
      state.danglingByStep = {};
    }
    if (isMounted()) {
      void loadSkillsAndSchema();
      void loadCatalog();
    }
  };

  return {
    state,
    bindDom(adapter) {
      dom = adapter;
    },
    cancelPendingSync,
    syncFromDefinition,
    syncFromYaml,
    mutateDefinition,
    applyUndoRedo,
    loadSkillsAndSchema,
    loadCatalog,
    loadWorkflowByRef,
    startNewWorkflow,
    forkCurrentToCustom,
    handleCopySelection,
    handleSmartPaste,
    handleDeleteSelection,
    handleAddStep,
    handleSaveAsSubflow,
    handleSaveWorkflow,
    handleDeleteWorkflow,
    handleConnectPort,
    handleResolveDangling,
    handleDismissDangling,
    updateBoardState,
    resetForRepositoryChange
  };
}
