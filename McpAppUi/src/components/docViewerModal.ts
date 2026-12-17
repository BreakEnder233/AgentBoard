import type { BoardTransport } from '../transport';
import type { TaskStorageFileInfo } from '../types';
import { copyTextWithToast, esc, showToast } from '../utils';
import { renderMarkdownHtml } from '../utils/markdown';
import { closeModal, openModal, registerModal } from '../utils/modalManager';
import { extractFilesFromClipboard, openImageLightbox, wireDropZone } from './attachmentWidgets';

export interface DocViewerOpenOptions {
  taskId: number;
  taskTitle: string;
  relativePath?: string;
  mode?: 'preview' | 'edit';
  readOnly?: boolean;
  defaultMarkAsPlan?: boolean;
  defaultMarkAsWalkthrough?: boolean;
  initialTemplate?: 'walkthrough' | 'plan' | 'blank';
  onSaved?: () => Promise<void> | void;
}

export interface DocViewerController {
  openDocument: (options: DocViewerOpenOptions) => Promise<void>;
  close: () => void;
}

const NEON_WALKTHROUGH_TEMPLATE = `# 改动总结（Walkthrough）

## 一、核心结论
- **解决了什么问题**：用 1~2 句直白说明本次变更的起因与目标。
- **最终效果**：简述上线/合入后的实际表现与影响面。

## 二、核心设计与关键实现
1. **机制 / 模块拆解**：说明新增或调整了哪些模块、数据流如何衔接。
2. **边界与兼容性处理**：说明异常路径、旧数据/旧配置兼容及回退保护。

## 三、涉及文件与改动对照
| 文件 | 改动摘要 |
| --- | --- |
| \`path/to/file.cs\` | 说明该文件的关键变化 |

## 四、验证方式与实测结果
- 构建命令：\`dotnet build ...\`（0 警告 0 错误）
- 测试命令：\`dotnet test ...\`（全部通过，说明新增/更新的关键用例）

## 五、效果截图与运行证据（可选）
<!-- 将截图拖拽或粘贴到编辑器，会自动存入 ./assets/ 并生成相对路径引用 -->
`;

const PLAN_TEMPLATE = `# 实现方案（Plan）

## 一、目标与范围
- **目标**：
- **不涉及范围**：

## 二、方案设计
1. **数据模型与存储**
2. **核心流程与接口**
3. **前端交互 / 表现**

## 三、风险点与测试影响面
- **受影响既有测试**：
- **新增测试计划**：
`;

export function createDocViewerModal(transport: BoardTransport): DocViewerController {
  const modal = document.getElementById('docViewerModal')!;
  const titleEl = document.getElementById('docViewerTitle')!;
  const subEl = document.getElementById('docViewerSub')!;
  const pathInput = document.getElementById('docViewerPathInput') as HTMLInputElement;
  const fileSelect = document.getElementById('docViewerFileSelect') as HTMLSelectElement | null;
  const modePreviewBtn = document.getElementById('docModePreviewBtn') as HTMLButtonElement;
  const modeEditBtn = document.getElementById('docModeEditBtn') as HTMLButtonElement;
  const insertWtTplBtn = document.getElementById('docInsertWtTplBtn') as HTMLButtonElement;
  const insertImgBtn = document.getElementById('docInsertImgBtn') as HTMLButtonElement;
  const insertImgInput = document.getElementById('docInsertImgInput') as HTMLInputElement;
  const markPlanCb = document.getElementById('docMarkPlanCb') as HTMLInputElement;
  const markWtCb = document.getElementById('docMarkWtCb') as HTMLInputElement;
  const roleFlagsWrap = document.getElementById('docRoleFlagsWrap')!;
  const previewPane = document.getElementById('docPreviewPane')!;
  const editorPane = document.getElementById('docEditorPane')!;
  const editorTextarea = document.getElementById('docEditorTextarea') as HTMLTextAreaElement;
  const saveBtn = document.getElementById('docSaveBtn') as HTMLButtonElement;
  const copyPathBtn = document.getElementById('docCopyPathBtn') as HTMLButtonElement;
  const downloadBtn = document.getElementById('docDownloadBtn') as HTMLButtonElement;
  const closeBtn = document.getElementById('closeDocViewerBtn') as HTMLButtonElement;

  let currentTaskId = 0;
  let currentTaskTitle = '';
  let currentFileInfo: TaskStorageFileInfo | null = null;
  let currentMode: 'preview' | 'edit' = 'preview';
  let isReadOnly = false;
  let isCreatingNew = false;
  let savedBaselinePath = '';
  let savedBaselineContent = '';
  let onSavedCb: (() => Promise<void> | void) | undefined;

  const hasUnsavedChanges = (): boolean => {
    if (modal.classList.contains('hidden') || isReadOnly || currentMode !== 'edit') return false;
    return editorTextarea.value !== savedBaselineContent || pathInput.value.trim() !== savedBaselinePath;
  };

  const refreshTaskFileOptions = async (taskId: number, selectedRel?: string) => {
    if (!fileSelect) return;
    try {
      const res = await transport.listTaskFiles(taskId);
      const textFiles = (res.files || []).filter(f => f.isText || f.isMarkdown);
      fileSelect.innerHTML = [
        '<option value="">已有文档快选...</option>',
        ...textFiles.map(f => `<option value="${esc(f.relativePath)}">${esc(f.relativePath)}</option>`)
      ].join('');
      if (selectedRel && textFiles.some(f => f.relativePath.toLowerCase() === selectedRel.toLowerCase())) {
        const matched = textFiles.find(f => f.relativePath.toLowerCase() === selectedRel.toLowerCase());
        fileSelect.value = matched?.relativePath || '';
      } else {
        fileSelect.value = '';
      }
    } catch {
      fileSelect.innerHTML = '<option value="">已有文档快选...</option>';
    }
  };

  const hydratePreviewMediaAndLinks = (container: HTMLElement, taskId: number) => {
    // 相对路径图片异步/直接解析加载 + 灯箱点击放大
    container.querySelectorAll<HTMLImageElement>('img[data-md-rel-img]').forEach(img => {
      const relPath = img.dataset.mdRelImg || '';
      if (!relPath) return;
      void transport.getTaskFileUrl(taskId, relPath).then(url => {
        img.src = url;
        img.style.cursor = 'zoom-in';
        img.onclick = () => {
          const fakeAtt = {
            id: `file:${taskId}:${relPath}`,
            ownerKind: 'Task',
            fileName: relPath.split('/').pop() || relPath,
            mimeType: 'image/png',
            sizeBytes: 0,
            isImage: true,
            storagePath: relPath,
            createdAtUtc: '',
            downloadUrl: url
          };
          void openImageLightbox(fakeAtt, transport, url);
        };
      }).catch(() => {
        img.alt = `[图片未找到: ${relPath}]`;
      });
    });

    // 文档内相对路径链接跳转（Markdown/文本在工作台内打开，其他文件直接下载）
    container.querySelectorAll<HTMLAnchorElement>('a[data-md-rel-link]').forEach(anchor => {
      anchor.onclick = (ev) => {
        ev.preventDefault();
        const relPath = anchor.dataset.mdRelLink || '';
        if (!relPath) return;
        const lower = relPath.toLowerCase();
        const isDoc = /\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(lower);
        if (isDoc) {
          void openDocument({
            taskId,
            taskTitle: currentTaskTitle,
            relativePath: relPath,
            mode: 'preview',
            readOnly: isReadOnly,
            onSaved: onSavedCb
          });
        } else {
          void transport.downloadTaskFile(taskId, relPath).catch(err => showToast(`下载失败：${(err as Error).message}`));
        }
      };
    });
  };

  const renderPreview = () => {
    const relPath = (pathInput.value || currentFileInfo?.relativePath || '').trim();
    const content = editorTextarea.value;
    const isMarkdown = !relPath || /\.(md|markdown)$/i.test(relPath);

    if (isMarkdown) {
      previewPane.innerHTML = content.trim()
        ? `<article class="md-body">${renderMarkdownHtml(content, { currentRelativePath: relPath })}</article>`
        : '<div class="text-muted" style="padding:20px;text-align:center;">文档内容为空，可切换到“编辑”模式编写内容。</div>';
      hydratePreviewMediaAndLinks(previewPane, currentTaskId);
    } else {
      previewPane.innerHTML = `<div class="md-code-block"><div class="md-code-head"><span>${esc(relPath)}</span></div><pre><code>${esc(content)}</code></pre></div>`;
    }
  };

  const syncModeUi = () => {
    const canEdit = !isReadOnly;
    modeEditBtn.classList.toggle('hidden', !canEdit);
    saveBtn.classList.toggle('hidden', !canEdit || currentMode !== 'edit');
    insertWtTplBtn.classList.toggle('hidden', !canEdit || currentMode !== 'edit');
    insertImgBtn.classList.toggle('hidden', !canEdit || currentMode !== 'edit');
    roleFlagsWrap.classList.toggle('hidden', !canEdit || currentMode !== 'edit');

    modePreviewBtn.classList.toggle('active', currentMode === 'preview');
    modeEditBtn.classList.toggle('active', currentMode === 'edit');
    pathInput.readOnly = !canEdit || (!isCreatingNew && currentMode === 'preview');

    if (currentMode === 'preview') {
      previewPane.classList.remove('hidden');
      editorPane.classList.add('hidden');
      renderPreview();
    } else {
      previewPane.classList.add('hidden');
      editorPane.classList.remove('hidden');
      editorTextarea.focus();
    }
  };

  const insertTextAtCursor = (snippet: string) => {
    const start = editorTextarea.selectionStart ?? editorTextarea.value.length;
    const end = editorTextarea.selectionEnd ?? editorTextarea.value.length;
    const before = editorTextarea.value.slice(0, start);
    const after = editorTextarea.value.slice(end);
    editorTextarea.value = `${before}${snippet}${after}`;
    const cursor = start + snippet.length;
    editorTextarea.selectionStart = cursor;
    editorTextarea.selectionEnd = cursor;
    editorTextarea.focus();
  };

  const uploadAndInsertImages = async (files: File[]) => {
    if (!currentTaskId || isReadOnly || files.length === 0) return;
    const docDir = (pathInput.value || '').replace(/\\/g, '/').split('/').slice(0, -1).join('/');
    for (const file of files) {
      try {
        const safeName = (file.name || `image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g, '_');
        const targetRel = docDir ? `${docDir}/assets/${safeName}` : `assets/${safeName}`;
        const uploaded = await transport.uploadAttachment(file, {
          taskId: currentTaskId,
          relativePath: targetRel,
          overwrite: true
        });
        const actualRel = uploaded.relativePath || targetRel;
        const markdownRel = docDir && actualRel.startsWith(`${docDir}/`)
          ? `./${actualRel.slice(docDir.length + 1)}`
          : `./${actualRel}`;
        const syntax = uploaded.isImage
          ? `\n![${uploaded.fileName}](${markdownRel})\n`
          : `\n[${uploaded.fileName}](${markdownRel})\n`;
        insertTextAtCursor(syntax);
        showToast(`已写入工单空间并插入相对路径：${actualRel}`);
      } catch (err) {
        showToast(`上传资源失败：${(err as Error).message}`);
      }
    }
  };

  const saveCurrentDocument = async () => {
    const relPath = pathInput.value.trim();
    if (!relPath) {
      showToast('请输入工单相对路径（例如 plan.md 或 walkthrough.md）');
      pathInput.focus();
      return;
    }

    saveBtn.disabled = true;
    try {
      const res = await transport.writeTaskTextFile(currentTaskId, relPath, {
        content: editorTextarea.value,
        markAsPlan: markPlanCb.checked,
        markAsWalkthrough: markWtCb.checked
      });
      currentFileInfo = res.file;
      isCreatingNew = false;
      pathInput.value = res.file.relativePath;
      savedBaselinePath = res.file.relativePath;
      savedBaselineContent = editorTextarea.value;
      subEl.textContent = res.file.storagePath;
      showToast(`已保存 ${res.file.relativePath}`);
      void refreshTaskFileOptions(currentTaskId, res.file.relativePath);
      if (onSavedCb) await onSavedCb();
      currentMode = 'preview';
      syncModeUi();
    } catch (err) {
      showToast(`保存文档失败：${(err as Error).message}`);
    } finally {
      saveBtn.disabled = false;
    }
  };

  const openDocument = async (options: DocViewerOpenOptions) => {
    try {
      currentTaskId = options.taskId;
      currentTaskTitle = options.taskTitle;
      isReadOnly = !!options.readOnly;
      onSavedCb = options.onSaved;
      currentFileInfo = null;

      titleEl.textContent = `工单 #${options.taskId} 文档工作台 · ${options.taskTitle}`;
      markPlanCb.checked = !!options.defaultMarkAsPlan;
      markWtCb.checked = !!options.defaultMarkAsWalkthrough;
      void refreshTaskFileOptions(options.taskId, options.relativePath);

      if (options.relativePath) {
        pathInput.value = options.relativePath;
        subEl.textContent = '加载中...';
        previewPane.innerHTML = '<div class="text-muted" style="padding:24px;text-align:center;">正在读取文档...</div>';
        openModal('docViewerModal');

        try {
          const res = await transport.readTaskTextFile(options.taskId, options.relativePath);
          if (!res?.file) {
            throw new Error('文档元数据缺失');
          }
          currentFileInfo = res.file;
          isCreatingNew = false;
          pathInput.value = res.file.relativePath;
          subEl.textContent = res.file.storagePath;
          editorTextarea.value = res.content ?? '';
          savedBaselinePath = res.file.relativePath;
          savedBaselineContent = res.content ?? '';
          markPlanCb.checked = options.defaultMarkAsPlan || res.file.role === 'plan';
          markWtCb.checked = options.defaultMarkAsWalkthrough || res.file.role === 'walkthrough';
          currentMode = isReadOnly ? 'preview' : (options.mode || 'preview');
        } catch (err) {
          // 如果点击的是尚未创建的 walkthrough.md，自动切到新建编辑模式
          if (!isReadOnly && options.mode === 'edit') {
            isCreatingNew = true;
            editorTextarea.value = options.initialTemplate === 'walkthrough'
              ? NEON_WALKTHROUGH_TEMPLATE
              : options.initialTemplate === 'plan'
                ? PLAN_TEMPLATE
                : '';
            savedBaselinePath = pathInput.value.trim();
            savedBaselineContent = editorTextarea.value;
            subEl.textContent = '新建工单文档（保存后自动写入工单专属存储空间）';
            currentMode = 'edit';
          } else {
            previewPane.innerHTML = `<div class="banner banner-err">读取文档失败：${esc((err as Error).message)}</div>`;
            currentMode = 'preview';
          }
        }
      } else {
        isCreatingNew = true;
        pathInput.value = options.initialTemplate === 'walkthrough'
          ? 'walkthrough.md'
          : options.initialTemplate === 'plan'
            ? 'plan.md'
            : 'docs/notes.md';
        editorTextarea.value = options.initialTemplate === 'walkthrough'
          ? NEON_WALKTHROUGH_TEMPLATE
          : options.initialTemplate === 'plan'
            ? PLAN_TEMPLATE
            : '# 文档标题\n\n';
        savedBaselinePath = pathInput.value.trim();
        savedBaselineContent = editorTextarea.value;
        subEl.textContent = '新建工单文档（支持相对路径子目录，如 docs/spec.md）';
        currentMode = isReadOnly ? 'preview' : 'edit';
        openModal('docViewerModal');
      }

      syncModeUi();
    } catch (err) {
      showToast(`打开文档失败：${(err as Error).message}`);
    }
  };

  const close = () => {
    closeModal('docViewerModal');
  };

  registerModal({
    id: 'docViewerModal',
    onClose: close,
    hasUnsavedChanges,
    unsavedMessage: '文档存在未保存的编辑内容，已阻止误触关闭（Ctrl+S 可保存）'
  });

  if (fileSelect) {
    fileSelect.onchange = () => {
      const nextRel = fileSelect.value;
      if (!nextRel || !currentTaskId) return;
      if (hasUnsavedChanges()) {
        showToast('当前文档有未保存修改，请先保存后再切换文件');
        fileSelect.value = currentFileInfo?.relativePath || '';
        return;
      }
      void openDocument({
        taskId: currentTaskId,
        taskTitle: currentTaskTitle,
        relativePath: nextRel,
        mode: 'preview',
        readOnly: isReadOnly,
        onSaved: onSavedCb
      });
    };
  }

  modePreviewBtn.onclick = () => {
    currentMode = 'preview';
    syncModeUi();
  };
  modeEditBtn.onclick = () => {
    if (isReadOnly) return;
    currentMode = 'edit';
    syncModeUi();
  };
  insertWtTplBtn.onclick = () => {
    if (editorTextarea.value.trim() && !editorTextarea.value.includes('## 一、核心结论')) {
      insertTextAtCursor(`\n\n${NEON_WALKTHROUGH_TEMPLATE}`);
    } else if (!editorTextarea.value.trim()) {
      editorTextarea.value = NEON_WALKTHROUGH_TEMPLATE;
    }
    markWtCb.checked = true;
    if (!pathInput.value.trim()) pathInput.value = 'walkthrough.md';
  };
  insertImgBtn.onclick = () => {
    insertImgInput.value = '';
    insertImgInput.click();
  };
  insertImgInput.onchange = () => {
    const files = insertImgInput.files ? Array.from(insertImgInput.files) : [];
    if (files.length > 0) void uploadAndInsertImages(files);
  };
  wireDropZone(editorTextarea, (files) => {
    void uploadAndInsertImages(files);
  });
  editorTextarea.addEventListener('paste', (ev) => {
    const files = extractFilesFromClipboard(ev.clipboardData);
    if (files.length > 0) {
      ev.preventDefault();
      void uploadAndInsertImages(files);
    }
  });
  editorTextarea.addEventListener('keydown', (ev) => {
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 's') {
      ev.preventDefault();
      if (!isReadOnly && currentMode === 'edit') {
        void saveCurrentDocument();
      }
    }
  });

  saveBtn.onclick = () => { void saveCurrentDocument(); };
  copyPathBtn.onclick = () => {
    const text = currentFileInfo?.storagePath || pathInput.value.trim();
    if (text) copyTextWithToast(text, '已复制文档路径');
  };
  downloadBtn.onclick = () => {
    const relPath = currentFileInfo?.relativePath || pathInput.value.trim();
    if (!relPath || !currentTaskId) return;
    void transport.downloadTaskFile(currentTaskId, relPath).catch(err => showToast(`下载失败：${(err as Error).message}`));
  };
  closeBtn.onclick = close;

  return { openDocument, close };
}
