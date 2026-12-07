import type { BoardTransport } from '../transport';
import type { TaskAttachment } from '../types';
import { copyTextWithToast, esc, showToast } from '../utils';

export const MAX_CLIENT_ATTACHMENT_SIZE_BYTES = 25 * 1024 * 1024;

export function formatFileSize(sizeBytes: number): string {
  if (!Number.isFinite(sizeBytes) || sizeBytes < 0) return '0 B';
  if (sizeBytes < 1024) return `${sizeBytes} B`;
  if (sizeBytes < 1024 * 1024) return `${(sizeBytes / 1024).toFixed(1)} KB`;
  return `${(sizeBytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function getFileKindIcon(att: TaskAttachment): string {
  if (att.isImage) return '🖼';
  const lower = (att.fileName || '').toLowerCase();
  if (lower.endsWith('.pdf')) return '📕';
  if (/\.(zip|7z|tar|gz|rar)$/.test(lower)) return '🗜';
  if (/\.(json|yaml|yml|xml|csv|md|txt)$/.test(lower)) return '📄';
  if (/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(lower)) return '🧾';
  if (/\.(mp3|wav|ogg|flac)$/.test(lower)) return '🎵';
  if (/\.(mp4|webm|mov)$/.test(lower)) return '🎬';
  return '📎';
}

export function normalizeUploadedFile(file: File): File {
  const existingName = (file.name || '').trim();
  if (existingName && existingName.toLowerCase() !== 'image.png' && existingName.toLowerCase() !== 'blob') {
    return file;
  }

  const now = new Date();
  const stamp = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
    '_',
    String(now.getHours()).padStart(2, '0'),
    String(now.getMinutes()).padStart(2, '0'),
    String(now.getSeconds()).padStart(2, '0')
  ].join('');
  const ext = inferExtensionFromMime(file.type, existingName);
  const prefix = file.type?.startsWith('image/') ? 'screenshot' : 'attachment';
  return new File([file], `${prefix}_${stamp}${ext}`, { type: file.type || 'application/octet-stream' });
}

function inferExtensionFromMime(mime: string, existingName: string): string {
  const dotIdx = existingName.lastIndexOf('.');
  if (dotIdx > 0 && dotIdx < existingName.length - 1) {
    return existingName.slice(dotIdx);
  }
  const map: Record<string, string> = {
    'image/png': '.png',
    'image/jpeg': '.jpg',
    'image/gif': '.gif',
    'image/webp': '.webp',
    'image/bmp': '.bmp',
    'image/svg+xml': '.svg',
    'application/pdf': '.pdf',
    'text/plain': '.txt',
    'application/json': '.json'
  };
  return map[(mime || '').toLowerCase()] || '';
}

export function extractFilesFromClipboard(clipboardData: DataTransfer | null): File[] {
  if (!clipboardData) return [];
  const files: File[] = [];
  if (clipboardData.items && clipboardData.items.length > 0) {
    for (let i = 0; i < clipboardData.items.length; i++) {
      const item = clipboardData.items[i];
      if (item.kind === 'file') {
        const f = item.getAsFile();
        if (f && f.size > 0) {
          files.push(normalizeUploadedFile(f));
        }
      }
    }
  } else if (clipboardData.files && clipboardData.files.length > 0) {
    for (let i = 0; i < clipboardData.files.length; i++) {
      const f = clipboardData.files[i];
      if (f && f.size > 0) {
        files.push(normalizeUploadedFile(f));
      }
    }
  }
  return files;
}

export function extractFilesFromTransfer(dataTransfer: DataTransfer | null): File[] {
  if (!dataTransfer?.files || dataTransfer.files.length === 0) return [];
  const files: File[] = [];
  for (let i = 0; i < dataTransfer.files.length; i++) {
    const f = dataTransfer.files[i];
    if (f && f.size > 0) {
      files.push(f);
    }
  }
  return files;
}

export async function uploadFilesBatch(
  files: File[],
  transport: BoardTransport,
  options?: { taskId?: number; maxCount?: number; currentCount?: number }
): Promise<TaskAttachment[]> {
  const uploaded: TaskAttachment[] = [];
  const maxCount = options?.maxCount ?? 50;
  let count = options?.currentCount ?? 0;

  for (const file of files) {
    if (count >= maxCount) {
      showToast(`最多可附带 ${maxCount} 个附件，已忽略超出部分`, { isError: true });
      break;
    }
    if (file.size <= 0) {
      showToast(`已跳过空文件：${file.name}`, { isError: true });
      continue;
    }
    if (file.size > MAX_CLIENT_ATTACHMENT_SIZE_BYTES) {
      showToast(`文件 ${file.name} 超过 25 MB 上限`, { isError: true });
      continue;
    }

    const att = await transport.uploadAttachment(file, { taskId: options?.taskId });
    uploaded.push(att);
    count++;
  }
  return uploaded;
}

export function renderAttachmentGalleryHtml(
  attachments: TaskAttachment[],
  transport: BoardTransport,
  options?: { canDelete?: boolean; compact?: boolean }
): string {
  if (!attachments || attachments.length === 0) return '';
  const images = attachments.filter(a => a.isImage);
  const files = attachments.filter(a => !a.isImage);
  const canDelete = Boolean(options?.canDelete);
  const compactCls = options?.compact ? 'att-gallery-compact' : '';

  const imgHtml = images.length > 0
    ? `
      <div class="att-image-grid ${compactCls}">
        ${images.map(att => {
          const cachedUrl = transport.getCachedAttachmentPreviewUrl(att);
          const srcAttr = cachedUrl ? `src="${esc(cachedUrl)}"` : '';
          return `
            <div class="att-img-card" data-att-id="${esc(att.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${esc(att.id)}" title="点击放大预览 ${esc(att.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${esc(att.id)}" ${srcAttr} alt="${esc(att.fileName)}" loading="lazy" />
                ${cachedUrl ? '' : '<span class="att-img-loading">加载中...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${esc(att.fileName)} (${formatFileSize(att.sizeBytes)})">${esc(att.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${esc(att.id)}" title="复制本地绝对路径（供会话 read_file 读取）">📋</button>
                  <button type="button" class="att-icon-btn" data-att-download="${esc(att.id)}" title="下载原图">⬇</button>
                  ${canDelete ? `<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${esc(att.id)}" title="移除附件">✕</button>` : ''}
                </span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `
    : '';

  const fileHtml = files.length > 0
    ? `
      <div class="att-file-list">
        ${files.map(att => `
          <div class="att-file-row" data-att-id="${esc(att.id)}">
            <span class="att-file-icon">${getFileKindIcon(att)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${esc(att.fileName)}">${esc(att.fileName)}</span>
              <span class="att-size">${formatFileSize(att.sizeBytes)} · ${esc(att.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${esc(att.id)}" title="复制本地绝对路径">复制路径</button>
              <button type="button" class="btn btn-xs" data-att-download="${esc(att.id)}" title="下载文件">下载</button>
              ${canDelete ? `<button type="button" class="btn btn-xs btn-danger" data-att-delete="${esc(att.id)}" title="移除附件">✕</button>` : ''}
            </span>
          </div>
        `).join('')}
      </div>
    `
    : '';

  return `<div class="att-gallery">${imgHtml}${fileHtml}</div>`;
}

export function renderPendingAttachmentStripHtml(
  attachments: TaskAttachment[],
  transport: BoardTransport
): string {
  if (!attachments || attachments.length === 0) return '';
  return attachments.map(att => {
    const cachedUrl = att.isImage ? transport.getCachedAttachmentPreviewUrl(att) : null;
    const thumbHtml = att.isImage
      ? `<img class="att-pending-thumb" data-att-img-id="${esc(att.id)}" ${cachedUrl ? `src="${esc(cachedUrl)}"` : ''} alt="${esc(att.fileName)}" />`
      : `<span class="att-pending-icon">${getFileKindIcon(att)}</span>`;
    return `
      <div class="att-pending-chip" title="${esc(att.fileName)} (${formatFileSize(att.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${esc(att.id)}">
          ${thumbHtml}
          <span class="att-pending-name">${esc(att.fileName)}</span>
          <span class="att-pending-size">${formatFileSize(att.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${esc(att.id)}" title="移除">✕</button>
      </div>
    `;
  }).join('');
}

export function hydrateAttachmentImages(
  container: HTMLElement,
  attachments: TaskAttachment[],
  transport: BoardTransport
): void {
  if (!attachments || attachments.length === 0) return;
  const byId = new Map(attachments.map(a => [a.id, a]));
  container.querySelectorAll<HTMLImageElement>('img[data-att-img-id]').forEach(img => {
    const id = img.dataset.attImgId;
    if (!id) return;
    const att = byId.get(id);
    if (!att || !att.isImage) return;

    const cached = transport.getCachedAttachmentPreviewUrl(att);
    if (cached) {
      if (img.getAttribute('src') !== cached) {
        img.src = cached;
      }
      img.parentElement?.querySelector('.att-img-loading')?.remove();
      return;
    }

    if (img.dataset.loading === '1') return;
    img.dataset.loading = '1';
    void transport.getAttachmentPreviewUrl(att).then(url => {
      img.src = url;
      img.parentElement?.querySelector('.att-img-loading')?.remove();
    }).catch(() => {
      const loadingEl = img.parentElement?.querySelector('.att-img-loading');
      if (loadingEl) loadingEl.textContent = '预览失败';
    });
  });
}

export function bindAttachmentInteractions(
  container: HTMLElement,
  attachments: TaskAttachment[],
  transport: BoardTransport,
  options?: {
    onDelete?: (attachment: TaskAttachment) => Promise<void> | void;
    onRemovePending?: (attachment: TaskAttachment) => Promise<void> | void;
  }
): void {
  const byId = new Map(attachments.map(a => [a.id, a]));
  hydrateAttachmentImages(container, attachments, transport);

  container.querySelectorAll<HTMLElement>('[data-att-preview]').forEach(btn => {
    btn.onclick = (ev) => {
      ev.stopPropagation();
      const att = byId.get(btn.dataset.attPreview || '');
      if (!att) return;
      if (att.isImage) {
        openImageLightbox(att, transport);
      } else {
        void transport.downloadAttachment(att).catch(err => showToast(`下载失败：${(err as Error).message}`));
      }
    };
  });

  container.querySelectorAll<HTMLElement>('[data-att-copy-path]').forEach(btn => {
    btn.onclick = (ev) => {
      ev.stopPropagation();
      const att = byId.get(btn.dataset.attCopyPath || '');
      if (!att) return;
      copyTextWithToast(att.storagePath, '已复制附件本地路径');
    };
  });

  container.querySelectorAll<HTMLElement>('[data-att-download]').forEach(btn => {
    btn.onclick = (ev) => {
      ev.stopPropagation();
      const att = byId.get(btn.dataset.attDownload || '');
      if (!att) return;
      void transport.downloadAttachment(att).catch(err => showToast(`下载失败：${(err as Error).message}`));
    };
  });

  if (options?.onDelete) {
    container.querySelectorAll<HTMLElement>('[data-att-delete]').forEach(btn => {
      btn.onclick = (ev) => {
        ev.stopPropagation();
        const att = byId.get(btn.dataset.attDelete || '');
        if (!att) return;
        void Promise.resolve(options.onDelete!(att)).catch(err => showToast(`删除失败：${(err as Error).message}`));
      };
    });
  }

  if (options?.onRemovePending) {
    container.querySelectorAll<HTMLElement>('[data-att-remove-pending]').forEach(btn => {
      btn.onclick = (ev) => {
        ev.stopPropagation();
        const att = byId.get(btn.dataset.attRemovePending || '');
        if (!att) return;
        void Promise.resolve(options.onRemovePending!(att)).catch(err => showToast(`移除失败：${(err as Error).message}`));
      };
    });
  }
}

let lightboxKeyHandlerWired = false;

export function openImageLightbox(attachment: TaskAttachment, transport: BoardTransport): void {
  const modal = document.getElementById('imageLightbox');
  const imgEl = document.getElementById('lightboxImage') as HTMLImageElement | null;
  const titleEl = document.getElementById('lightboxTitle');
  const pathEl = document.getElementById('lightboxPath');
  const copyBtn = document.getElementById('lightboxCopyPathBtn');
  const dlBtn = document.getElementById('lightboxDownloadBtn');
  const closeBtn = document.getElementById('closeLightboxBtn');
  if (!modal || !imgEl || !titleEl || !pathEl) return;

  titleEl.textContent = `${attachment.fileName} (${formatFileSize(attachment.sizeBytes)})`;
  pathEl.textContent = attachment.storagePath;
  imgEl.alt = attachment.fileName;

  const cached = transport.getCachedAttachmentPreviewUrl(attachment);
  if (cached) {
    imgEl.src = cached;
  } else {
    imgEl.removeAttribute('src');
    void transport.getAttachmentPreviewUrl(attachment).then(url => {
      imgEl.src = url;
    }).catch(err => {
      showToast(`加载图片预览失败：${(err as Error).message}`);
    });
  }

  const close = () => {
    modal.classList.add('hidden');
  };

  if (closeBtn) closeBtn.onclick = close;
  modal.onclick = (ev) => {
    if (ev.target === modal) close();
  };
  if (copyBtn) {
    copyBtn.onclick = () => copyTextWithToast(attachment.storagePath, '已复制图片本地路径');
  }
  if (dlBtn) {
    dlBtn.onclick = () => {
      void transport.downloadAttachment(attachment).catch(err => showToast(`下载失败：${(err as Error).message}`));
    };
  }

  if (!lightboxKeyHandlerWired) {
    lightboxKeyHandlerWired = true;
    window.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && !modal.classList.contains('hidden')) {
        close();
      }
    });
  }

  modal.classList.remove('hidden');
}

export function wireDropZone(
  element: HTMLElement,
  onFilesDropped: (files: File[]) => void
): void {
  let dragDepth = 0;
  element.ondragenter = (ev) => {
    ev.preventDefault();
    dragDepth++;
    element.classList.add('is-dragover');
  };
  element.ondragover = (ev) => {
    ev.preventDefault();
    if (ev.dataTransfer) {
      ev.dataTransfer.dropEffect = 'copy';
    }
  };
  element.ondragleave = (ev) => {
    ev.preventDefault();
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) {
      element.classList.remove('is-dragover');
    }
  };
  element.ondrop = (ev) => {
    ev.preventDefault();
    dragDepth = 0;
    element.classList.remove('is-dragover');
    const files = extractFilesFromTransfer(ev.dataTransfer);
    if (files.length > 0) {
      onFilesDropped(files);
    }
  };
}
