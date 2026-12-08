import { esc } from '../utils';
import { svgIcon } from '../utils/icons';

export const PRESET_TAG_COLORS = [
  '#b83232', // 暗红（主强调）
  '#d14b3e', // 朱红
  '#c86428', // 茶橘
  '#b47b2b', // 琥珀茶棕
  '#7c5a3c', // 焙茶棕
  '#2e8555', // 松绿
  '#1b7a78', // 黛青
  '#2b6cb0', // 钴蓝
  '#6a4ca8', // 绛紫
  '#a63a6e', // 梅紫
  '#5d6670', // 工业灰
  '#8c7b68'  // 亚麻褐
];

export interface ColorPickerController {
  getValue: () => string;
  setValue: (hex: string) => void;
}

function normalizeHexColor(raw: string, fallback = '#b83232'): string {
  const cleaned = raw.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(cleaned)) {
    return cleaned.toLowerCase();
  }
  if (/^#[0-9a-fA-F]{3}$/.test(cleaned)) {
    const r = cleaned[1];
    const g = cleaned[2];
    const b = cleaned[3];
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  return fallback;
}

/**
 * 统一取色器：彩色预览按钮 + 系统原生取色盘 + Hex 输入框 + 预设色板快选。
 */
export function mountColorPicker(
  hostEl: HTMLElement,
  options: {
    initialColor?: string;
    onChange?: (hex: string) => void;
  } = {}
): ColorPickerController {
  let current = normalizeHexColor(options.initialColor || PRESET_TAG_COLORS[0]);

  hostEl.innerHTML = `
    <div class="color-picker-widget">
      <div class="color-picker-top">
        <label class="color-swatch-trigger" title="打开系统取色盘">
          <span class="color-swatch-preview" style="background:${esc(current)};"></span>
          <input type="color" class="color-native-input" value="${esc(current)}" aria-label="系统取色器" />
          <span class="color-trigger-icon">${svgIcon('palette', 13)}</span>
        </label>
        <input type="text" class="color-hex-input mono" value="${esc(current)}" maxlength="7" spellcheck="false" aria-label="十六进制颜色值" placeholder="#b83232" />
      </div>
      <div class="color-preset-grid" role="group" aria-label="预设色板">
        ${PRESET_TAG_COLORS.map(hex => `
          <button type="button" class="color-preset-dot ${hex.toLowerCase() === current ? 'is-active' : ''}" data-preset-color="${hex}" style="background:${hex};" title="${hex}" aria-label="选择颜色 ${hex}"></button>
        `).join('')}
      </div>
    </div>
  `;

  const nativeInput = hostEl.querySelector<HTMLInputElement>('.color-native-input')!;
  const previewEl = hostEl.querySelector<HTMLElement>('.color-swatch-preview')!;
  const hexInput = hostEl.querySelector<HTMLInputElement>('.color-hex-input')!;
  const presetBtns = Array.from(hostEl.querySelectorAll<HTMLButtonElement>('[data-preset-color]'));

  const syncUi = (nextHex: string, emit: boolean) => {
    current = normalizeHexColor(nextHex, current);
    nativeInput.value = current;
    hexInput.value = current;
    previewEl.style.background = current;
    for (const btn of presetBtns) {
      btn.classList.toggle('is-active', (btn.dataset.presetColor || '').toLowerCase() === current);
    }
    if (emit) {
      options.onChange?.(current);
    }
  };

  nativeInput.addEventListener('input', () => {
    syncUi(nativeInput.value, true);
  });

  hexInput.addEventListener('input', () => {
    const val = hexInput.value.trim();
    if (/^#[0-9a-fA-F]{6}$/.test(val)) {
      syncUi(val, true);
    }
  });

  hexInput.addEventListener('blur', () => {
    syncUi(hexInput.value, true);
  });

  for (const btn of presetBtns) {
    btn.onclick = () => {
      syncUi(btn.dataset.presetColor || current, true);
    };
  }

  return {
    getValue: () => current,
    setValue: (hex: string) => syncUi(hex, false)
  };
}
