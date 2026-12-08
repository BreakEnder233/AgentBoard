import { showToast } from '../utils';

export type ModalCloseReason = 'backdrop' | 'escape' | 'button' | 'programmatic';

export interface ModalRegistration {
  id: string;
  onClose?: (reason: ModalCloseReason) => void;
  hasUnsavedChanges?: () => boolean;
  unsavedMessage?: string;
  closeOnBackdrop?: boolean;
  closeOnEscape?: boolean;
}

interface StackEntry {
  id: string;
  openerEl: HTMLElement | null;
}

const BASE_Z_INDEX = 1000;
const Z_STEP = 10;

const registry = new Map<string, ModalRegistration>();
const openStack: StackEntry[] = [];
const backdropPointerDown = new Map<string, boolean>();
let globalListenersWired = false;

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const selectors = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled]):not([type="hidden"])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])'
  ].join(',');
  return Array.from(container.querySelectorAll<HTMLElement>(selectors)).filter(
    el => el.offsetParent !== null || el === document.activeElement
  );
}

function restackOverlays(): void {
  openStack.forEach((entry, index) => {
    const el = document.getElementById(entry.id);
    if (el) {
      el.style.zIndex = String(BASE_Z_INDEX + index * Z_STEP);
    }
  });
}

function pulseUnsavedFeedback(overlay: HTMLElement): void {
  const card = overlay.querySelector<HTMLElement>('.modal-card, .lightbox-card, .drawer-panel');
  if (!card) return;
  card.classList.remove('modal-unsaved-shake');
  // 触发回流以重播轻微提醒动效
  void card.offsetWidth;
  card.classList.add('modal-unsaved-shake');
  window.setTimeout(() => card.classList.remove('modal-unsaved-shake'), 380);
}

function wireGlobalModalKeys(): void {
  if (globalListenersWired) return;
  globalListenersWired = true;

  window.addEventListener(
    'keydown',
    (ev) => {
      if (openStack.length === 0) return;
      const topEntry = openStack[openStack.length - 1];
      const overlay = document.getElementById(topEntry.id);
      if (!overlay || overlay.classList.contains('hidden')) {
        openStack.pop();
        return;
      }

      if (ev.key === 'Escape') {
        const cfg = registry.get(topEntry.id);
        if (cfg?.closeOnEscape === false) return;
        ev.preventDefault();
        ev.stopPropagation();
        requestCloseModal(topEntry.id, 'escape');
        return;
      }

      if (ev.key === 'Tab') {
        const focusables = getFocusableElements(overlay);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (!active || !overlay.contains(active)) {
          ev.preventDefault();
          (ev.shiftKey ? last : first).focus();
        } else if (ev.shiftKey && active === first) {
          ev.preventDefault();
          last.focus();
        } else if (!ev.shiftKey && active === last) {
          ev.preventDefault();
          first.focus();
        }
      }
    },
    true
  );
}

export function registerModal(config: ModalRegistration): void {
  wireGlobalModalKeys();
  registry.set(config.id, config);

  const overlay = document.getElementById(config.id);
  if (!overlay || overlay.dataset.modalManaged === '1') {
    return;
  }

  overlay.dataset.modalManaged = '1';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');

  // 严格要求：必须在外侧遮罩上按下 AND 松开才触发外侧关闭，防止框内选中拖拽到外侧误关。
  overlay.addEventListener('pointerdown', (ev) => {
    const isPrimary = ev.pointerType !== 'mouse' || ev.button === 0;
    backdropPointerDown.set(config.id, isPrimary && ev.target === overlay);
  });

  overlay.addEventListener('pointercancel', () => {
    backdropPointerDown.set(config.id, false);
  });

  overlay.addEventListener('pointerup', (ev) => {
    const startedOutside = backdropPointerDown.get(config.id) === true;
    backdropPointerDown.set(config.id, false);
    if (startedOutside && ev.target === overlay) {
      requestCloseModal(config.id, 'backdrop');
    }
  });
}

export function openModal(id: string, options?: { focusSelector?: string }): void {
  wireGlobalModalKeys();
  if (!registry.has(id)) {
    registerModal({ id });
  }

  const overlay = document.getElementById(id);
  if (!overlay) return;

  const existingIdx = openStack.findIndex(e => e.id === id);
  let openerEl: HTMLElement | null = null;
  if (existingIdx >= 0) {
    openerEl = openStack[existingIdx].openerEl;
    openStack.splice(existingIdx, 1);
  } else {
    const active = document.activeElement as HTMLElement | null;
    if (active && !overlay.contains(active)) {
      openerEl = active;
    }
  }

  openStack.push({ id, openerEl });
  restackOverlays();
  overlay.classList.remove('hidden');

  if (options?.focusSelector) {
    const target = overlay.querySelector<HTMLElement>(options.focusSelector);
    if (target) {
      target.focus();
      return;
    }
  }

  const activeAfterOpen = document.activeElement as HTMLElement | null;
  if (!activeAfterOpen || !overlay.contains(activeAfterOpen)) {
    const autoTarget = overlay.querySelector<HTMLElement>('[autofocus]') || getFocusableElements(overlay)[0];
    if (autoTarget) {
      autoTarget.focus();
    } else {
      overlay.setAttribute('tabindex', '-1');
      overlay.focus();
    }
  }
}

export function closeModal(id: string): void {
  const overlay = document.getElementById(id);
  if (overlay) {
    overlay.classList.add('hidden');
  }
  backdropPointerDown.delete(id);

  const idx = openStack.findIndex(e => e.id === id);
  let openerEl: HTMLElement | null = null;
  if (idx >= 0) {
    openerEl = openStack[idx].openerEl;
    openStack.splice(idx, 1);
  }
  restackOverlays();

  if (openerEl && openerEl.isConnected && openStack.length === 0) {
    openerEl.focus();
  } else if (openStack.length > 0) {
    const topEl = document.getElementById(openStack[openStack.length - 1].id);
    if (topEl && !topEl.contains(document.activeElement)) {
      const first = getFocusableElements(topEl)[0];
      first?.focus();
    }
  }
}

export function requestCloseModal(id: string, reason: ModalCloseReason = 'button'): boolean {
  const cfg = registry.get(id);
  const overlay = document.getElementById(id);
  if (!overlay || overlay.classList.contains('hidden')) {
    return true;
  }

  if (reason === 'backdrop' && cfg?.closeOnBackdrop === false) {
    return false;
  }

  if ((reason === 'backdrop' || reason === 'escape') && cfg?.hasUnsavedChanges?.()) {
    pulseUnsavedFeedback(overlay);
    showToast(cfg.unsavedMessage || '存在未保存的内容，已阻止关闭，请先保存或点击取消按钮。');
    return false;
  }

  if (cfg?.onClose) {
    cfg.onClose(reason);
    // 若调用方 onClose 未隐藏弹窗，这里确保移出栈并关闭
    if (!overlay.classList.contains('hidden')) {
      closeModal(id);
    }
  } else {
    closeModal(id);
  }
  return true;
}

export function isModalOpen(id: string): boolean {
  const el = document.getElementById(id);
  return Boolean(el && !el.classList.contains('hidden'));
}

export function getTopModalId(): string | null {
  for (let i = openStack.length - 1; i >= 0; i--) {
    const id = openStack[i].id;
    const el = document.getElementById(id);
    if (el && !el.classList.contains('hidden')) {
      return id;
    }
  }
  return null;
}
