import type { BoardTransport } from '../transport';
import type { BoardPayload, TagItem } from '../types';
import { buildFlatTagTree, esc, resolveDefaultAdapterName, showToast } from '../utils';

export interface TagManagerController {
  open(boardState: BoardPayload): void;
  refresh(boardState: BoardPayload): void;
}

export function createTagManagerModal(
  transport: BoardTransport,
  onChanged: () => Promise<void>
): TagManagerController {
  const modal = document.getElementById('tagModal')!;
  const treeEl = document.getElementById('tagTreeList')!;
  const form = document.getElementById('tagForm') as HTMLFormElement;
  const formTitle = document.getElementById('tagFormTitle')!;
  const inName = document.getElementById('tagName') as HTMLInputElement;
  const inParent = document.getElementById('tagParent') as HTMLSelectElement;
  const inColor = document.getElementById('tagColor') as HTMLInputElement;
  const inDesc = document.getElementById('tagDesc') as HTMLInputElement;
  const inDefaultModel = document.getElementById('tagDefaultModel') as HTMLSelectElement;
  const inDefaultPreset = document.getElementById('tagDefaultPreset') as HTMLSelectElement;
  const inDefaultWalkthrough = document.getElementById('tagDefaultWalkthrough') as HTMLSelectElement;
  const inPromptHint = document.getElementById('tagPromptHint') as HTMLTextAreaElement;
  const inSortOrder = document.getElementById('tagSortOrder') as HTMLInputElement;
  const deletePolicySelect = document.getElementById('tagDeletePolicy') as HTMLSelectElement;

  let currentBoard: BoardPayload | null = null;
  let editingTagId: number | null = null;

  const populateParentAndPresets = (excludeTagId: number | null) => {
    if (!currentBoard) return;
    const flat = buildFlatTagTree(currentBoard.snapshot.tags || []);
    inParent.innerHTML = [
      '<option value="">（根级标签）</option>',
      ...flat
        .filter(n => n.tag.id !== excludeTagId)
        .map(n => `<option value="${n.tag.id}">${'　'.repeat(n.depth)}${esc(n.tag.name)}</option>`)
    ].join('');

    const defaultAdapter = resolveDefaultAdapterName(currentBoard);
    const models = currentBoard.modelsByAdapter?.[defaultAdapter] || [];
    inDefaultModel.innerHTML = [
      '<option value="">（不指定 / 继承父级或全局默认）</option>',
      ...models.map(m => `<option value="${esc(m.modelId)}">${esc(m.displayName)} (${esc(m.modelId)})</option>`)
    ].join('');

    const presets = [...new Set(['default', ...(currentBoard.config.verifyPresets || []), 'skip'])];
    inDefaultPreset.innerHTML = [
      '<option value="">（不指定 / 继承父级或默认）</option>',
      ...presets.map(p => `<option value="${esc(p)}">${p === 'default' ? '默认验证' : p === 'skip' ? '跳过验证' : esc(p)}</option>`)
    ].join('');
  };

  const resetForm = (presetParentId: number | null = null) => {
    editingTagId = null;
    formTitle.textContent = presetParentId ? `新建子标签（父标签 #${presetParentId}）` : '新建标签';
    form.reset();
    inColor.value = '#4f8cff';
    inSortOrder.value = '0';
    inDefaultWalkthrough.value = '';
    populateParentAndPresets(null);
    inParent.value = presetParentId ? String(presetParentId) : '';
  };

  const startEdit = (tag: TagItem) => {
    editingTagId = tag.id;
    formTitle.textContent = `编辑标签 #${tag.id}：${tag.name}`;
    populateParentAndPresets(tag.id);
    inName.value = tag.name;
    inParent.value = tag.parentId ? String(tag.parentId) : '';
    inColor.value = tag.color || '#4f8cff';
    inDesc.value = tag.description || '';
    inDefaultModel.value = tag.defaultModel || '';
    inDefaultPreset.value = tag.defaultVerifyPreset || '';
    inDefaultWalkthrough.value = tag.defaultRequireWalkthrough === true ? 'true' : tag.defaultRequireWalkthrough === false ? 'false' : '';
    inPromptHint.value = tag.promptHint || '';
    inSortOrder.value = String(tag.sortOrder || 0);
  };

  const renderTree = () => {
    if (!currentBoard) return;
    const flat = buildFlatTagTree(currentBoard.snapshot.tags || []);
    if (flat.length === 0) {
      treeEl.innerHTML = '<div class="empty-col" style="padding:14px;">暂无标签。可在右侧创建如“总单 / 架构 / 策划 / 编码 / 资产”等树形分类。</div>';
      return;
    }

    treeEl.innerHTML = flat.map(({ tag, depth }) => `
      <div class="tag-tree-row" style="padding-left:${depth * 16 + 8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${esc(tag.color)};"></span>
          <strong>${esc(tag.name)}</strong>
          ${tag.defaultModel ? `<span class="tag">${esc(tag.defaultModel)}</span>` : ''}
          ${tag.defaultVerifyPreset ? `<span class="tag">${esc(tag.defaultVerifyPreset)}</span>` : ''}
          ${tag.defaultRequireWalkthrough === true ? '<span class="tag tag-warn">需WT</span>' : tag.defaultRequireWalkthrough === false ? '<span class="tag">免WT</span>' : ''}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${tag.id}">+子</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${tag.id}">改</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${tag.id}">删</button>
        </div>
      </div>
    `).join('');

    const byId = new Map((currentBoard.snapshot.tags || []).map(t => [t.id, t]));
    treeEl.querySelectorAll<HTMLButtonElement>('[data-add-child]').forEach(btn => {
      btn.onclick = () => resetForm(Number(btn.dataset.addChild));
    });
    treeEl.querySelectorAll<HTMLButtonElement>('[data-edit-tag]').forEach(btn => {
      btn.onclick = () => {
        const tag = byId.get(Number(btn.dataset.editTag));
        if (tag) startEdit(tag);
      };
    });
    treeEl.querySelectorAll<HTMLButtonElement>('[data-del-tag]').forEach(btn => {
      btn.onclick = () => {
        const id = Number(btn.dataset.delTag);
        void (async () => {
          try {
            await transport.deleteTag(id, deletePolicySelect.value);
            showToast('标签已移除');
            if (editingTagId === id) resetForm();
            await onChanged();
          } catch (err) {
            showToast(`删除失败：${(err as Error).message}`);
          }
        })();
      };
    });
  };

  document.getElementById('closeTagModalBtn')!.onclick = () => modal.classList.add('hidden');
  document.getElementById('resetTagFormBtn')!.onclick = () => resetForm();

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    void (async () => {
      try {
        const parentVal = inParent.value ? Number(inParent.value) : null;
        const payload: Record<string, unknown> = {
          name: inName.value.trim(),
          color: inColor.value || '#4f8cff',
          description: inDesc.value.trim(),
          sortOrder: Number(inSortOrder.value) || 0
        };

        if (editingTagId !== null) {
          if (parentVal !== null) payload.parentId = parentVal;
          else payload.clearParentId = true;
          if (inDefaultModel.value) payload.defaultModel = inDefaultModel.value;
          else payload.clearDefaultModel = true;
          if (inDefaultPreset.value) payload.defaultVerifyPreset = inDefaultPreset.value;
          else payload.clearDefaultVerifyPreset = true;
          if (inDefaultWalkthrough.value === 'true') payload.defaultRequireWalkthrough = true;
          else if (inDefaultWalkthrough.value === 'false') payload.defaultRequireWalkthrough = false;
          else payload.clearDefaultRequireWalkthrough = true;
          if (inPromptHint.value.trim()) payload.promptHint = inPromptHint.value.trim();
          else payload.clearPromptHint = true;

          await transport.updateTag(editingTagId, payload);
          showToast('标签已更新');
        } else {
          if (parentVal !== null) payload.parentId = parentVal;
          if (inDefaultModel.value) payload.defaultModel = inDefaultModel.value;
          if (inDefaultPreset.value) payload.defaultVerifyPreset = inDefaultPreset.value;
          if (inDefaultWalkthrough.value === 'true') payload.defaultRequireWalkthrough = true;
          else if (inDefaultWalkthrough.value === 'false') payload.defaultRequireWalkthrough = false;
          if (inPromptHint.value.trim()) payload.promptHint = inPromptHint.value.trim();

          await transport.createTag(payload);
          showToast('标签已创建');
        }

        resetForm();
        await onChanged();
      } catch (err) {
        showToast(`保存标签失败：${(err as Error).message}`);
      }
    })();
  });

  return {
    open(boardState: BoardPayload) {
      currentBoard = boardState;
      resetForm();
      renderTree();
      modal.classList.remove('hidden');
    },
    refresh(boardState: BoardPayload) {
      currentBoard = boardState;
      if (!modal.classList.contains('hidden')) {
        renderTree();
      }
    }
  };
}
