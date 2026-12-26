import type { BoardTransport } from '../transport';
import { createWorkflowStudioDom } from './workflowStudio/studioDom';
import {
  computeBoardInspectorSig,
  createWorkflowStudioStore,
  type WorkflowStudioCallbacks,
  type WorkflowStudioController
} from './workflowStudio/studioStore';

export type { WorkflowStudioCallbacks, WorkflowStudioController };

export function createWorkflowStudioView(
  transport: BoardTransport,
  callbacks: WorkflowStudioCallbacks = {}
): WorkflowStudioController {
  const store = createWorkflowStudioStore(transport, callbacks);
  const dom = createWorkflowStudioDom(store, transport, callbacks);
  store.bindDom(dom);

  return {
    async mount(hostEl, nextBoardState, initialRef) {
      dom.unmount();
      store.state.boardState = nextBoardState;
      store.state.lastBoardInspectorSig = computeBoardInspectorSig(nextBoardState);
      dom.mount(hostEl);
      void store.loadSkillsAndSchema();
      if (store.state.draftDef && (!initialRef || initialRef === store.state.selectedRef)) {
        // 切回视图时恢复已有草稿、缩放与剪贴板，同时后台静默刷新目录
        dom.renderAllPanes(false);
        void store.loadCatalog();
      } else {
        await store.loadCatalog(initialRef || store.state.selectedRef);
      }
    },
    unmount: dom.unmount,
    updateBoardState(nextBoardState) {
      store.updateBoardState(nextBoardState);
    },
    async openRef(ref) {
      if (ref && ref !== store.state.selectedRef) {
        await store.loadWorkflowByRef(ref);
      }
    },
    async refreshCatalogOnly() {
      if (!dom.isMounted()) return;
      // 仅刷新左侧目录与冲突检测，绝不覆盖正在编辑的草稿！
      await store.loadCatalog();
    },
    resetForRepositoryChange() {
      store.resetForRepositoryChange();
    },
    getSelectedRef() {
      return store.state.selectedRef;
    },
    hasUnsavedDraft() {
      return store.state.isDirty;
    }
  };
}
