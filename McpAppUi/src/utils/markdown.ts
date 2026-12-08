import { esc } from '../utils';

export interface MarkdownRenderOptions {
  /** 当前文档在工单存储空间内的相对路径（如 docs/plan.md），用于解析相对图片与链接 */
  currentRelativePath?: string;
}

/**
 * 将相对文档路径与相对引用解析为工单存储空间内的标准相对路径（防止目录穿越）。
 * 若引用为绝对 URL（http/https/data/mailto）或锚点，返回 null。
 */
export function resolveRelativeWorkspacePath(currentDocPath: string | undefined, rawHref: string): string | null {
  const trimmed = (rawHref || '').trim().replace(/^<|>$/g, '');
  if (!trimmed) return null;
  if (trimmed.startsWith('#')) return null;
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) return null;
  if (trimmed.startsWith('//')) return null;

  // 去掉 query 和 hash
  const cleanHref = trimmed.split('#')[0].split('?')[0].replace(/\\/g, '/');
  if (!cleanHref) return null;

  const baseDirParts = (currentDocPath || '')
    .replace(/\\/g, '/')
    .split('/')
    .filter(Boolean);
  if (baseDirParts.length > 0) {
    baseDirParts.pop(); // 去掉文件名保留所在目录
  }

  const parts = cleanHref.startsWith('/')
    ? cleanHref.slice(1).split('/')
    : [...baseDirParts, ...cleanHref.split('/')];

  const resolved: string[] = [];
  for (const seg of parts) {
    if (!seg || seg === '.') continue;
    if (seg === '..') {
      if (resolved.length === 0) return null; // 越出工单存储根目录
      resolved.pop();
      continue;
    }
    resolved.push(seg);
  }

  return resolved.length > 0 ? resolved.join('/') : null;
}

function isSafeExternalUrl(rawHref: string): boolean {
  const trimmed = (rawHref || '').trim();
  return /^https?:\/\//i.test(trimmed) || /^mailto:/i.test(trimmed);
}

function renderInline(raw: string, currentDocPath?: string): string {
  // 先抽出行内代码段，避免代码里的符号被二次格式化
  const codeTokens: string[] = [];
  let text = raw.replace(/`([^`\n]+)`/g, (_m, code: string) => {
    const idx = codeTokens.length;
    codeTokens.push(`<code>${esc(code)}</code>`);
    return `\u0000CODE${idx}\u0000`;
  });

  // 图片：![alt](src "title")
  const mediaTokens: string[] = [];
  text = text.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (_m, alt: string, src: string, title?: string) => {
    const idx = mediaTokens.length;
    const rel = resolveRelativeWorkspacePath(currentDocPath, src);
    const safeAlt = esc(alt || '');
    const safeTitle = title ? ` title="${esc(title)}"` : '';
    if (rel) {
      mediaTokens.push(
        `<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${esc(rel)}" alt="${safeAlt}"${safeTitle} loading="lazy" />` +
        `${safeAlt ? `<span class="md-img-caption">${safeAlt}</span>` : ''}</span>`
      );
    } else if (isSafeExternalUrl(src)) {
      mediaTokens.push(
        `<span class="md-img-wrap"><img class="md-img" src="${esc(src)}" alt="${safeAlt}"${safeTitle} loading="lazy" />` +
        `${safeAlt ? `<span class="md-img-caption">${safeAlt}</span>` : ''}</span>`
      );
    } else {
      mediaTokens.push(`<span class="md-broken-ref">[图片: ${safeAlt || esc(src)}]</span>`);
    }
    return `\u0000MEDIA${idx}\u0000`;
  });

  // 链接：[label](href)
  text = text.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (_m, label: string, href: string, title?: string) => {
    const idx = mediaTokens.length;
    const safeLabel = esc(label);
    const safeTitle = title ? ` title="${esc(title)}"` : '';
    const rel = resolveRelativeWorkspacePath(currentDocPath, href);
    if (rel) {
      mediaTokens.push(`<a href="#" class="md-rel-link" data-md-rel-link="${esc(rel)}"${safeTitle}>${safeLabel}</a>`);
    } else if (isSafeExternalUrl(href)) {
      mediaTokens.push(`<a href="${esc(href)}" target="_blank" rel="noopener noreferrer"${safeTitle}>${safeLabel}</a>`);
    } else if (href.startsWith('#')) {
      mediaTokens.push(`<a href="${esc(href)}"${safeTitle}>${safeLabel}</a>`);
    } else {
      mediaTokens.push(`<span class="md-file-ref"${safeTitle}>${safeLabel} <span class="text-faint mono">(${esc(href)})</span></span>`);
    }
    return `\u0000MEDIA${idx}\u0000`;
  });

  // 转义剩余普通文本
  text = esc(text);

  // 加粗、斜体、删除线
  text = text.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
  text = text.replace(/__([^_\n]+)__/g, '<strong>$1</strong>');
  text = text.replace(/~~([^~\n]+)~~/g, '<del>$1</del>');
  text = text.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>');

  // 还原媒体与行内代码占位符
  text = text.replace(/\u0000MEDIA(\d+)\u0000/g, (_m, idx) => mediaTokens[Number(idx)] || '');
  text = text.replace(/\u0000CODE(\d+)\u0000/g, (_m, idx) => codeTokens[Number(idx)] || '');

  return text;
}

function splitTableRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  return trimmed.split('|').map(cell => cell.trim());
}

function isTableSeparator(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.includes('|') || !trimmed.includes('-')) return false;
  const cells = splitTableRow(trimmed);
  return cells.length > 0 && cells.every(cell => /^:?-{3,}:?$/.test(cell));
}

/**
 * 将 Markdown 文本安全渲染为 HTML（所有原始 HTML 均严格转义，支持表格、代码块、GitHub Alert、相对路径图片/链接）。
 */
export function renderMarkdownHtml(markdown: string, options: MarkdownRenderOptions = {}): string {
  const docPath = options.currentRelativePath;
  const lines = (markdown || '').replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // 空行
    if (!line.trim()) {
      i++;
      continue;
    }

    // 围栏代码块 ```lang
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);
    if (fenceMatch) {
      const fence = fenceMatch[1];
      const lang = fenceMatch[2] || '';
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !new RegExp(`^\\s*${fence[0]}{${fence.length},}\\s*$`).test(lines[i])) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      const langBadge = lang ? `<div class="md-code-head"><span>${esc(lang)}</span></div>` : '';
      out.push(`<div class="md-code-block">${langBadge}<pre><code>${esc(codeLines.join('\n'))}</code></pre></div>`);
      continue;
    }

    // 标题 # ~ ######
    const headingMatch = line.match(/^(#{1,6})\s+(.+?)\s*#*$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      out.push(`<h${level}>${renderInline(headingMatch[2], docPath)}</h${level}>`);
      i++;
      continue;
    }

    // 分隔线
    if (/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(line)) {
      out.push('<hr />');
      i++;
      continue;
    }

    // 引用块 / GitHub Alert（> [!NOTE] / [!TIP] / [!IMPORTANT] / [!WARNING] / [!CAUTION]）
    if (/^\s*>\s?/.test(line)) {
      const quoteLines: string[] = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
        quoteLines.push(lines[i].replace(/^\s*>\s?/, ''));
        i++;
      }
      const alertMatch = quoteLines[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);
      if (alertMatch) {
        const kind = alertMatch[1].toUpperCase();
        const labelMap: Record<string, string> = {
          NOTE: '说明',
          TIP: '提示',
          IMPORTANT: '重要',
          WARNING: '注意',
          CAUTION: '警告'
        };
        const rest = [alertMatch[2], ...quoteLines.slice(1)].filter(Boolean).join('\n');
        out.push(
          `<div class="md-alert md-alert-${kind.toLowerCase()}">` +
          `<div class="md-alert-title">${labelMap[kind] || kind}</div>` +
          `<div class="md-alert-body">${renderMarkdownHtml(rest, options)}</div></div>`
        );
      } else {
        out.push(`<blockquote>${renderMarkdownHtml(quoteLines.join('\n'), options)}</blockquote>`);
      }
      continue;
    }

    // 表格（表头 + 分隔行）
    if (line.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = splitTableRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim() && lines[i].includes('|')) {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      const headHtml = headers.map(h => `<th>${renderInline(h, docPath)}</th>`).join('');
      const bodyHtml = rows
        .map(row => `<tr>${headers.map((_h, idx) => `<td>${renderInline(row[idx] ?? '', docPath)}</td>`).join('')}</tr>`)
        .join('');
      out.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${headHtml}</tr></thead><tbody>${bodyHtml}</tbody></table></div>`);
      continue;
    }

    // 无序列表 / 任务列表
    if (/^\s*[-*+]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
        const body = lines[i].replace(/^\s*[-*+]\s+/, '');
        const taskMatch = body.match(/^\[( |x|X)\]\s+(.*)$/);
        if (taskMatch) {
          const checked = taskMatch[1].toLowerCase() === 'x';
          items.push(`<li class="md-task-item"><input type="checkbox" disabled ${checked ? 'checked' : ''} /> <span>${renderInline(taskMatch[2], docPath)}</span></li>`);
        } else {
          items.push(`<li>${renderInline(body, docPath)}</li>`);
        }
        i++;
      }
      out.push(`<ul>${items.join('')}</ul>`);
      continue;
    }

    // 有序列表
    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        const body = lines[i].replace(/^\s*\d+\.\s+/, '');
        items.push(`<li>${renderInline(body, docPath)}</li>`);
        i++;
      }
      out.push(`<ol>${items.join('')}</ol>`);
      continue;
    }

    // 普通段落（连续非特殊行合并）
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^\s*(`{3,}|~{3,})/.test(lines[i]) &&
      !/^#{1,6}\s+/.test(lines[i]) &&
      !/^\s*>\s?/.test(lines[i]) &&
      !/^\s*[-*+]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(lines[i]) &&
      !(lines[i].includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
    ) {
      paraLines.push(lines[i]);
      i++;
    }
    out.push(`<p>${paraLines.map(l => renderInline(l, docPath)).join('<br/>')}</p>`);
  }

  return out.join('\n');
}
