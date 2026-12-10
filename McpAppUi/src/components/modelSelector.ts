import type { BoardTransport } from '../transport';
import type {
  AdapterModelOption,
  BoardPayload,
  EffectiveModelTierSummary,
  ModelTierKey
} from '../types';
import { esc, resolveDefaultAdapterName, showToast } from '../utils';
import { svgIcon } from '../utils/icons';

export interface ModelTierMeta {
  key: ModelTierKey;
  label: string;
  shortDesc: string;
  badgeClass: string;
}

export const MODEL_TIERS: ModelTierMeta[] = [
  { key: 'pro', label: 'Pro', shortDesc: '高阶推理 / 架构设计', badgeClass: 'tier-badge-pro' },
  { key: 'flash', label: 'Flash', shortDesc: '均衡主力 / 常规开发', badgeClass: 'tier-badge-flash' },
  { key: 'lite', label: 'Lite', shortDesc: '轻量极速 / 文档巡检', badgeClass: 'tier-badge-lite' }
];

export function normalizeTierKey(raw?: string | null): ModelTierKey | null {
  if (!raw) return null;
  const normalized = raw.trim().toLowerCase();
  if (normalized === 'pro') return 'pro';
  if (normalized === 'flash') return 'flash';
  if (normalized === 'lite' || normalized === 'flash_lite' || normalized === 'flash-lite') return 'lite';
  return null;
}

export function getEffectiveTierSummary(
  boardState: BoardPayload | null | undefined,
  tierKey: ModelTierKey
): EffectiveModelTierSummary {
  const fromServer = boardState?.userConfig?.effectiveModelTiers?.[tierKey];
  if (fromServer) return fromServer;

  const rawTier = boardState?.userConfig?.modelTiers?.[tierKey];
  const fallbackAdapter = resolveDefaultAdapterName(boardState);
  const adapterName = rawTier?.adapterName && rawTier.adapterName !== 'auto'
    ? rawTier.adapterName
    : fallbackAdapter;
  const adapterObj = boardState?.adapters?.find(a => a.name.toLowerCase() === adapterName.toLowerCase());
  const model = rawTier?.model?.trim() || tierKey;
  const models = boardState?.modelsByAdapter?.[adapterName] || [];
  const modelObj = models.find(m => m.modelId.toLowerCase() === model.toLowerCase());

  return {
    tier: tierKey,
    isConfigured: Boolean(rawTier?.adapterName?.trim() || rawTier?.model?.trim()),
    configuredAdapterName: rawTier?.adapterName?.trim() || '',
    configuredModel: rawTier?.model?.trim() || '',
    adapterName,
    adapterDisplayName: adapterObj?.displayName || adapterName,
    model,
    modelDisplayName: modelObj?.displayName || model
  };
}

export interface TierShortcutBarCallbacks {
  onSelectTier: (tierKey: ModelTierKey, summary: EffectiveModelTierSummary) => void;
  onOpenTierConfig?: () => void;
}

/**
 * 渲染 Pro / Flash / Lite 快捷档位切换条，支持一键套用用户级实际 Harness + 模型。
 */
export function renderTierShortcutBar(
  container: HTMLElement,
  boardState: BoardPayload | null | undefined,
  activeSelection: { adapterName: string; model: string },
  callbacks: TierShortcutBarCallbacks
): void {
  const curAdapter = (activeSelection.adapterName || '').trim().toLowerCase();
  const curModel = (activeSelection.model || '').trim().toLowerCase();
  const curTierAlias = normalizeTierKey(curModel);

  const pillsHtml = MODEL_TIERS.map((meta) => {
    const summary = getEffectiveTierSummary(boardState, meta.key);
    const matchesConfigured = summary.isConfigured &&
      summary.adapterName.toLowerCase() === curAdapter &&
      summary.model.toLowerCase() === curModel;
    const matchesAlias = curTierAlias === meta.key && (curAdapter === 'auto' || curAdapter === '' || !summary.isConfigured);
    const isActive = matchesConfigured || matchesAlias;

    const targetText = summary.isConfigured
      ? `${summary.adapterDisplayName} · ${summary.modelDisplayName}`
      : '未配置（点配置）';
    const titleText = summary.isConfigured
      ? `${meta.label} 档位 → ${summary.adapterDisplayName} (${summary.adapterName}) / ${summary.modelDisplayName} (${summary.model})`
      : `${meta.label} 档位尚未自定义，将按当前环境默认解析`;

    return `
      <button type="button" class="tier-pill ${meta.badgeClass}${isActive ? ' is-active' : ''}${summary.isConfigured ? '' : ' is-unconfigured'}" data-tier-key="${meta.key}" title="${esc(titleText)}">
        <span class="tier-pill-head">
          <span class="tier-pill-badge">${esc(meta.label)}</span>
          ${isActive ? '<span class="tier-pill-check">✓</span>' : ''}
        </span>
        <span class="tier-pill-target">${esc(targetText)}</span>
      </button>
    `;
  }).join('');

  container.innerHTML = `
    <div class="tier-shortcut-bar">
      <div class="tier-shortcut-pills">${pillsHtml}</div>
      ${callbacks.onOpenTierConfig ? `<button type="button" class="btn btn-xs tier-config-link" title="前往用户配置设置 Pro / Flash / Lite 实际 Harness 与模型">${svgIcon('sliders', 12)}<span>配置档位</span></button>` : ''}
    </div>
  `;

  container.querySelectorAll<HTMLButtonElement>('[data-tier-key]').forEach((btn) => {
    btn.onclick = () => {
      const key = btn.dataset.tierKey as ModelTierKey;
      const summary = getEffectiveTierSummary(boardState, key);
      callbacks.onSelectTier(key, summary);
    };
  });

  const cfgBtn = container.querySelector<HTMLButtonElement>('.tier-config-link');
  if (cfgBtn && callbacks.onOpenTierConfig) {
    cfgBtn.onclick = () => callbacks.onOpenTierConfig?.();
  }
}

export interface ModelSelectorOptions {
  transport: BoardTransport;
  boardState: BoardPayload | null;
  adapterName: string;
  value?: string;
  allowEmpty?: boolean;
  emptyLabel?: string;
  includeTierOptions?: boolean;
  allowCustom?: boolean;
  allowSaveCustom?: boolean;
  placeholder?: string;
  onChange?: (value: string, meta: { isCustom: boolean; saveCustom: boolean }) => void;
  onModelsRefreshed?: (adapterName: string, models: AdapterModelOption[]) => void;
}

export interface ModelSelectorController {
  getValue(): string;
  isCustomValue(): boolean;
  shouldSaveCustom(): boolean;
  setState(patch: {
    boardState?: BoardPayload | null;
    adapterName?: string;
    value?: string;
    includeTierOptions?: boolean;
    allowEmpty?: boolean;
  }): void;
  destroy(): void;
}

interface SelectableEntry {
  group: 'tier' | 'synced' | 'builtin' | 'custom';
  value: string;
  displayName: string;
  subtitle: string;
  description: string;
  sourceLabel: string;
  tierKey?: ModelTierKey;
}

const SOURCE_LABELS: Record<string, string> = {
  'antigravity-cli': 'Antigravity',
  'antigravity-sync': 'Antigravity',
  paseo: 'Paseo',
  'remote-bridge': '远程插件',
  'claude-settings': 'Claude 配置',
  'codex-config': 'Codex 配置',
  'codex-cache': 'Codex 缓存',
  builtin: '内置',
  config: '项目配置',
  custom: '自定义',
  tier: '用户档位'
};

function classifySourceGroup(option: AdapterModelOption): 'synced' | 'builtin' | 'custom' {
  if (option.isCustom || option.source === 'custom') return 'custom';
  if (option.source === 'builtin' || option.source === 'config') return 'builtin';
  return 'synced';
}

function formatSourceBadge(source: string): string {
  return SOURCE_LABELS[source] || source || '模型';
}

let activeOpenCloser: (() => void) | null = null;

/**
 * 挂载可搜索、可一键刷新、支持分组与用户档位展示的模型选择器组件，
 * 最大限度避免用户手动输入模型 ID。
 */
export function mountModelSelector(
  host: HTMLElement,
  initialOptions: ModelSelectorOptions
): ModelSelectorController {
  let boardState: BoardPayload | null = initialOptions.boardState;
  let adapterName = initialOptions.adapterName || '';
  let value = initialOptions.value ?? '';
  let allowEmpty = Boolean(initialOptions.allowEmpty);
  const emptyLabel = initialOptions.emptyLabel || '（留空 / 跟随默认）';
  let includeTierOptions = Boolean(initialOptions.includeTierOptions);
  const allowCustom = initialOptions.allowCustom !== false;
  const allowSaveCustom = Boolean(initialOptions.allowSaveCustom);
  const placeholder = initialOptions.placeholder || '选择模型...';

  let customMode = false;
  let saveCustomChecked = false;
  let refreshing = false;
  let dropdownOpen = false;
  let searchQuery = '';
  let highlightedIndex = -1;
  let portalEl: HTMLElement | null = null;

  host.classList.add('ms-host');

  const resolveEffectiveAdapter = (): string => {
    if (adapterName && adapterName !== 'auto' && adapterName !== 'tier') {
      return adapterName;
    }
    return resolveDefaultAdapterName(boardState);
  };

  const getCurrentAdapterMeta = () => {
    const resolved = resolveEffectiveAdapter();
    return boardState?.adapters?.find(a => a.name.toLowerCase() === resolved.toLowerCase()) || null;
  };

  const getAdapterModels = (): AdapterModelOption[] => {
    const resolved = resolveEffectiveAdapter();
    if (!boardState?.modelsByAdapter) return [];
    const direct = boardState.modelsByAdapter[resolved];
    if (direct) return direct;
    const matchedKey = Object.keys(boardState.modelsByAdapter)
      .find(k => k.toLowerCase() === resolved.toLowerCase());
    return matchedKey ? boardState.modelsByAdapter[matchedKey] : [];
  };

  const buildEntries = (): SelectableEntry[] => {
    const entries: SelectableEntry[] = [];
    const seen = new Set<string>();

    if (includeTierOptions) {
      for (const meta of MODEL_TIERS) {
        const summary = getEffectiveTierSummary(boardState, meta.key);
        const targetLabel = summary.isConfigured
          ? `→ ${summary.adapterDisplayName} / ${summary.modelDisplayName}`
          : `→ 跟随默认环境 (${summary.adapterDisplayName})`;
        entries.push({
          group: 'tier',
          value: meta.key,
          displayName: `${meta.label} 档位`,
          subtitle: meta.key,
          description: `${meta.shortDesc} ${targetLabel}`,
          sourceLabel: '用户档位',
          tierKey: meta.key
        });
        seen.add(meta.key.toLowerCase());
      }
    }

    const models = getAdapterModels();
    for (const m of models) {
      const lower = m.modelId.toLowerCase();
      if (includeTierOptions && seen.has(lower)) {
        continue;
      }
      seen.add(lower);
      entries.push({
        group: classifySourceGroup(m),
        value: m.modelId,
        displayName: m.displayName || m.modelId,
        subtitle: m.displayName && m.displayName !== m.modelId ? m.modelId : '',
        description: m.description || '',
        sourceLabel: formatSourceBadge(m.source)
      });
    }

    return entries;
  };

  const findMatchingEntry = (targetValue: string): SelectableEntry | null => {
    if (!targetValue) return null;
    const entries = buildEntries();
    const direct = entries.find(e => e.value.toLowerCase() === targetValue.toLowerCase());
    if (direct) return direct;
    if (includeTierOptions) {
      const normTier = normalizeTierKey(targetValue);
      if (normTier) {
        return entries.find(e => e.group === 'tier' && e.value === normTier) || null;
      }
    }
    return null;
  };

  const isValueKnown = (targetValue: string): boolean => {
    if (!targetValue) return allowEmpty;
    return findMatchingEntry(targetValue) !== null;
  };

  const emitChange = () => {
    initialOptions.onChange?.(value, {
      isCustom: customMode || (Boolean(value) && !isValueKnown(value)),
      saveCustom: saveCustomChecked
    });
  };

  const closeDropdown = () => {
    if (!dropdownOpen) return;
    dropdownOpen = false;
    searchQuery = '';
    highlightedIndex = -1;
    if (portalEl) {
      portalEl.remove();
      portalEl = null;
    }
    document.removeEventListener('mousedown', handleOutsideMouseDown, true);
    document.removeEventListener('keydown', handleDocumentKeyDown, true);
    window.removeEventListener('resize', positionPortal);
    if (activeOpenCloser === closeDropdown) {
      activeOpenCloser = null;
    }
    renderHost();
  };

  const handleOutsideMouseDown = (ev: MouseEvent) => {
    const target = ev.target as Node | null;
    if (!target) return;
    if (host.contains(target) || portalEl?.contains(target)) return;
    closeDropdown();
  };

  const handleDocumentKeyDown = (ev: KeyboardEvent) => {
    if (!dropdownOpen) return;
    if (ev.key === 'Escape') {
      ev.preventDefault();
      ev.stopPropagation();
      closeDropdown();
    }
  };

  const positionPortal = () => {
    if (!portalEl) return;
    const trigger = host.querySelector<HTMLElement>('.ms-trigger');
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const panelWidth = Math.max(rect.width, 280);
    const maxW = Math.min(panelWidth, window.innerWidth - 20);
    const left = Math.max(10, Math.min(rect.left, window.innerWidth - maxW - 10));
    const spaceBelow = window.innerHeight - rect.bottom - 12;
    const spaceAbove = rect.top - 12;
    const openUp = spaceBelow < 220 && spaceAbove > spaceBelow;
    const maxHeight = Math.max(160, Math.min(340, openUp ? spaceAbove : spaceBelow));

    portalEl.style.width = `${maxW}px`;
    portalEl.style.left = `${left}px`;
    if (openUp) {
      portalEl.style.top = 'auto';
      portalEl.style.bottom = `${window.innerHeight - rect.top + 4}px`;
    } else {
      portalEl.style.bottom = 'auto';
      portalEl.style.top = `${rect.bottom + 4}px`;
    }
    const listEl = portalEl.querySelector<HTMLElement>('.ms-list');
    if (listEl) {
      listEl.style.maxHeight = `${Math.max(120, maxHeight - 92)}px`;
    }
  };

  const selectValue = (nextValue: string, enterCustom = false) => {
    value = nextValue;
    customMode = enterCustom;
    if (!enterCustom) {
      saveCustomChecked = false;
    }
    closeDropdown();
    renderHost();
    emitChange();
    if (enterCustom) {
      window.setTimeout(() => {
        host.querySelector<HTMLInputElement>('.ms-custom-input')?.focus();
      }, 0);
    }
  };

  const handleRefreshModels = async () => {
    const resolvedAdapter = resolveEffectiveAdapter();
    if (!resolvedAdapter || refreshing) return;
    refreshing = true;
    renderHost();
    if (dropdownOpen) renderPortalList();
    try {
      const res = await initialOptions.transport.refreshAdapterModels(resolvedAdapter);
      if (boardState) {
        boardState.modelsByAdapter = {
          ...(boardState.modelsByAdapter || {}),
          [res.adapterName || resolvedAdapter]: res.models || []
        };
      }
      initialOptions.onModelsRefreshed?.(res.adapterName || resolvedAdapter, res.models || []);
      showToast(`已刷新 ${resolvedAdapter} 模型列表（${(res.models || []).length} 个）`);
    } catch (err) {
      showToast(`刷新模型失败：${(err as Error).message}`);
    } finally {
      refreshing = false;
      renderHost();
      if (dropdownOpen) renderPortalList();
    }
  };

  const getFilteredEntries = (): Array<{ type: 'empty' } | { type: 'entry'; entry: SelectableEntry }> => {
    const q = searchQuery.trim().toLowerCase();
    const items: Array<{ type: 'empty' } | { type: 'entry'; entry: SelectableEntry }> = [];
    if (allowEmpty && (!q || emptyLabel.toLowerCase().includes(q) || '默认'.includes(q) || '留空'.includes(q))) {
      items.push({ type: 'empty' });
    }
    for (const entry of buildEntries()) {
      if (!q ||
        entry.displayName.toLowerCase().includes(q) ||
        entry.value.toLowerCase().includes(q) ||
        entry.description.toLowerCase().includes(q) ||
        entry.sourceLabel.toLowerCase().includes(q)) {
        items.push({ type: 'entry', entry });
      }
    }
    return items;
  };

  const renderPortalList = () => {
    if (!portalEl) return;
    const listEl = portalEl.querySelector<HTMLElement>('.ms-list');
    if (!listEl) return;

    const filtered = getFilteredEntries();
    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="ms-empty">未找到匹配「${esc(searchQuery)}」的模型${allowCustom ? '，可在下方手动输入自定义 ID' : ''}</div>`;
      return;
    }

    const groupTitles: Record<SelectableEntry['group'], string> = {
      tier: '用户模型档位（自动匹配实际 Harness + 模型）',
      synced: '已同步可用模型',
      builtin: '内置与预设模型',
      custom: '自定义已保存模型'
    };

    const htmlParts: string[] = [];
    let flatIdx = 0;
    let lastGroup: string | null = null;

    for (const item of filtered) {
      if (item.type === 'empty') {
        const isSelected = !customMode && value === '';
        const isHi = flatIdx === highlightedIndex;
        htmlParts.push(`
          <button type="button" class="ms-option${isSelected ? ' is-selected' : ''}${isHi ? ' is-highlighted' : ''}" data-ms-idx="${flatIdx}" data-ms-val="">
            <div class="ms-option-main">
              <span class="ms-option-name">${esc(emptyLabel)}</span>
            </div>
            ${isSelected ? '<span class="ms-check">✓</span>' : ''}
          </button>
        `);
        flatIdx++;
        continue;
      }

      const { entry } = item;
      if (entry.group !== lastGroup) {
        lastGroup = entry.group;
        htmlParts.push(`<div class="ms-group-label">${esc(groupTitles[entry.group])}</div>`);
      }

      const isSelected = !customMode && value.toLowerCase() === entry.value.toLowerCase();
      const isHi = flatIdx === highlightedIndex;
      const tierBadge = entry.tierKey
        ? `<span class="ms-tier-tag tier-badge-${entry.tierKey}">${esc(entry.tierKey.toUpperCase())}</span>`
        : '';

      htmlParts.push(`
        <button type="button" class="ms-option${isSelected ? ' is-selected' : ''}${isHi ? ' is-highlighted' : ''}" data-ms-idx="${flatIdx}" data-ms-val="${esc(entry.value)}">
          <div class="ms-option-body">
            <div class="ms-option-main">
              ${tierBadge}
              <span class="ms-option-name">${esc(entry.displayName)}</span>
              ${entry.subtitle ? `<span class="ms-option-id mono">${esc(entry.subtitle)}</span>` : ''}
              <span class="ms-option-source">${esc(entry.sourceLabel)}</span>
            </div>
            ${entry.description ? `<div class="ms-option-desc">${esc(entry.description)}</div>` : ''}
          </div>
          ${isSelected ? '<span class="ms-check">✓</span>' : ''}
        </button>
      `);
      flatIdx++;
    }

    listEl.innerHTML = htmlParts.join('');
    listEl.querySelectorAll<HTMLButtonElement>('[data-ms-val]').forEach((btn) => {
      btn.onclick = () => {
        selectValue(btn.dataset.msVal ?? '', false);
      };
    });
  };

  const openDropdown = () => {
    if (dropdownOpen) {
      closeDropdown();
      return;
    }
    if (activeOpenCloser && activeOpenCloser !== closeDropdown) {
      activeOpenCloser();
    }
    activeOpenCloser = closeDropdown;
    dropdownOpen = true;
    searchQuery = '';
    highlightedIndex = -1;

    const adapterMeta = getCurrentAdapterMeta();
    const canRefresh = Boolean(adapterMeta?.capabilities?.supportsDynamicModelSync);
    const resolvedAdapter = resolveEffectiveAdapter();

    portalEl = document.createElement('div');
    portalEl.className = 'ms-dropdown';
    portalEl.innerHTML = `
      <div class="ms-search-row">
        <input type="text" class="ms-search-input" placeholder="搜索 ${esc(adapterMeta?.displayName || resolvedAdapter || '')} 模型名称或 ID..." />
        ${canRefresh ? `<button type="button" class="btn btn-xs ms-dropdown-refresh" title="从 ${esc(adapterMeta?.displayName || resolvedAdapter)} 重新拉取模型列表">${svgIcon('refresh', 12)}</button>` : ''}
      </div>
      <div class="ms-list"></div>
      ${allowCustom ? `
        <div class="ms-footer">
          <button type="button" class="ms-custom-trigger">+ 手动输入自定义模型 ID</button>
        </div>
      ` : ''}
    `;
    document.body.appendChild(portalEl);

    renderPortalList();
    positionPortal();
    renderHost();

    const searchInput = portalEl.querySelector<HTMLInputElement>('.ms-search-input')!;
    searchInput.oninput = () => {
      searchQuery = searchInput.value;
      highlightedIndex = 0;
      renderPortalList();
    };
    searchInput.onkeydown = (ev) => {
      const filtered = getFilteredEntries();
      if (ev.key === 'ArrowDown') {
        ev.preventDefault();
        if (filtered.length > 0) {
          highlightedIndex = (highlightedIndex + 1) % filtered.length;
          renderPortalList();
          portalEl?.querySelector<HTMLElement>(`[data-ms-idx="${highlightedIndex}"]`)?.scrollIntoView({ block: 'nearest' });
        }
      } else if (ev.key === 'ArrowUp') {
        ev.preventDefault();
        if (filtered.length > 0) {
          highlightedIndex = highlightedIndex <= 0 ? filtered.length - 1 : highlightedIndex - 1;
          renderPortalList();
          portalEl?.querySelector<HTMLElement>(`[data-ms-idx="${highlightedIndex}"]`)?.scrollIntoView({ block: 'nearest' });
        }
      } else if (ev.key === 'Enter') {
        ev.preventDefault();
        const chosen = filtered[highlightedIndex >= 0 ? highlightedIndex : 0];
        if (chosen) {
          selectValue(chosen.type === 'empty' ? '' : chosen.entry.value, false);
        } else if (allowCustom && searchQuery.trim()) {
          selectValue(searchQuery.trim(), true);
        }
      }
    };

    const refreshBtn = portalEl.querySelector<HTMLButtonElement>('.ms-dropdown-refresh');
    if (refreshBtn) {
      refreshBtn.onclick = () => { void handleRefreshModels(); };
    }

    const customBtn = portalEl.querySelector<HTMLButtonElement>('.ms-custom-trigger');
    if (customBtn) {
      customBtn.onclick = () => {
        const seed = searchQuery.trim() || value;
        selectValue(seed, true);
      };
    }

    window.setTimeout(() => searchInput.focus(), 0);
    document.addEventListener('mousedown', handleOutsideMouseDown, true);
    document.addEventListener('keydown', handleDocumentKeyDown, true);
    window.addEventListener('resize', positionPortal);
  };

  const renderHost = () => {
    const adapterMeta = getCurrentAdapterMeta();
    const canRefresh = Boolean(adapterMeta?.capabilities?.supportsDynamicModelSync);
    const matched = findMatchingEntry(value);

    let triggerInner = '';
    if (customMode) {
      triggerInner = `<span class="ms-trigger-text"><span class="ms-option-source">自定义</span><span class="ms-trigger-name mono">${esc(value || '手动输入中...')}</span></span>`;
    } else if (!value) {
      triggerInner = `<span class="ms-trigger-text ms-trigger-placeholder">${esc(allowEmpty ? emptyLabel : placeholder)}</span>`;
    } else if (matched) {
      const tierBadge = matched.tierKey
        ? `<span class="ms-tier-tag tier-badge-${matched.tierKey}">${esc(matched.tierKey.toUpperCase())}</span>`
        : '';
      triggerInner = `
        <span class="ms-trigger-text">
          ${tierBadge}
          <span class="ms-trigger-name">${esc(matched.displayName)}</span>
          ${matched.subtitle ? `<span class="ms-trigger-id mono">${esc(matched.subtitle)}</span>` : ''}
        </span>
      `;
    } else {
      triggerInner = `<span class="ms-trigger-text"><span class="ms-trigger-name mono">${esc(value)}</span><span class="ms-option-source">自定义</span></span>`;
    }

    host.innerHTML = `
      <div class="ms-control-row">
        <button type="button" class="ms-trigger${dropdownOpen ? ' is-open' : ''}" aria-expanded="${dropdownOpen ? 'true' : 'false'}">
          ${triggerInner}
          <span class="ms-chevron">▾</span>
        </button>
        ${canRefresh ? `<button type="button" class="btn btn-sm ms-refresh-btn${refreshing ? ' is-spinning' : ''}" title="刷新当前运行环境可用模型列表" ${refreshing ? 'disabled' : ''}>${svgIcon('refresh', 13)}</button>` : ''}
      </div>
      ${allowCustom && customMode ? `
        <div class="ms-custom-box">
          <input type="text" class="ms-custom-input" value="${esc(value)}" placeholder="输入自定义模型 ID（例如：provider/model-id）" />
          <div class="ms-custom-actions">
            ${allowSaveCustom ? `
              <label class="checkbox-inline" style="font-size:11px;">
                <input type="checkbox" class="ms-save-custom-cb" ${saveCustomChecked ? 'checked' : ''} />
                <span>保存到模型表</span>
              </label>
            ` : '<span></span>'}
            <button type="button" class="btn btn-xs ms-back-picker-btn">返回列表选择</button>
          </div>
        </div>
      ` : ''}
    `;

    const triggerBtn = host.querySelector<HTMLButtonElement>('.ms-trigger')!;
    triggerBtn.onclick = () => openDropdown();

    const refreshBtn = host.querySelector<HTMLButtonElement>('.ms-refresh-btn');
    if (refreshBtn) {
      refreshBtn.onclick = () => { void handleRefreshModels(); };
    }

    const customInput = host.querySelector<HTMLInputElement>('.ms-custom-input');
    if (customInput) {
      customInput.oninput = () => {
        value = customInput.value.trim();
        emitChange();
      };
    }

    const saveCb = host.querySelector<HTMLInputElement>('.ms-save-custom-cb');
    if (saveCb) {
      saveCb.onchange = () => {
        saveCustomChecked = saveCb.checked;
        emitChange();
      };
    }

    const backBtn = host.querySelector<HTMLButtonElement>('.ms-back-picker-btn');
    if (backBtn) {
      backBtn.onclick = () => {
        customMode = false;
        saveCustomChecked = false;
        renderHost();
        openDropdown();
      };
    }
  };

  renderHost();

  return {
    getValue: () => value.trim(),
    isCustomValue: () => customMode || (Boolean(value.trim()) && !isValueKnown(value.trim())),
    shouldSaveCustom: () => customMode && saveCustomChecked,
    setState(patch) {
      if (patch.boardState !== undefined) boardState = patch.boardState;
      if (patch.adapterName !== undefined) adapterName = patch.adapterName;
      if (patch.includeTierOptions !== undefined) includeTierOptions = patch.includeTierOptions;
      if (patch.allowEmpty !== undefined) allowEmpty = patch.allowEmpty;
      if (patch.value !== undefined) {
        value = patch.value;
        customMode = false;
        saveCustomChecked = false;
      }
      renderHost();
      if (dropdownOpen) renderPortalList();
    },
    destroy() {
      closeDropdown();
      host.innerHTML = '';
    }
  };
}
