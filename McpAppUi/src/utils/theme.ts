export type ThemePreference = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';

const STORAGE_KEY = 'agentboard.theme';
const listeners = new Set<(resolved: ResolvedTheme, pref: ThemePreference) => void>();

let currentPref: ThemePreference = loadStoredPreference();
let hostThemeHint: ResolvedTheme | null = null;
let initialized = false;

function loadStoredPreference(): ThemePreference {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === 'light' || raw === 'dark' || raw === 'system') {
      return raw;
    }
  } catch {
    // 沙盒 iframe 内可能禁用 localStorage
  }
  return 'system';
}

function savePreference(pref: ThemePreference): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, pref);
  } catch {
    // 忽略持久化限制
  }
}

export function getThemePreference(): ThemePreference {
  return currentPref;
}

export function getResolvedTheme(): ResolvedTheme {
  if (currentPref === 'light' || currentPref === 'dark') {
    return currentPref;
  }
  if (hostThemeHint) {
    return hostThemeHint;
  }
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'dark';
}

export function applyCurrentTheme(): ResolvedTheme {
  const resolved = getResolvedTheme();
  const root = document.documentElement;
  root.dataset.theme = resolved;
  root.dataset.themePref = currentPref;
  root.style.colorScheme = resolved;
  for (const cb of listeners) {
    cb(resolved, currentPref);
  }
  return resolved;
}

export function initThemeSystem(): void {
  if (initialized) return;
  initialized = true;
  applyCurrentTheme();

  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = () => {
      if (currentPref === 'system') {
        applyCurrentTheme();
      }
    };
    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', handleMediaChange);
    } else if (typeof media.addListener === 'function') {
      media.addListener(handleMediaChange);
    }
  }
}

export function setThemePreference(pref: ThemePreference): ResolvedTheme {
  currentPref = pref;
  savePreference(pref);
  return applyCurrentTheme();
}

export function cycleThemePreference(): { pref: ThemePreference; resolved: ResolvedTheme } {
  const order: ThemePreference[] = ['system', 'light', 'dark'];
  const idx = order.indexOf(currentPref);
  const next = order[(idx + 1) % order.length];
  const resolved = setThemePreference(next);
  return { pref: next, resolved };
}

export function setHostThemeHint(theme: string | undefined | null): void {
  if (theme === 'light' || theme === 'dark') {
    hostThemeHint = theme;
    if (currentPref === 'system') {
      applyCurrentTheme();
    }
  }
}

export function onThemeChange(listener: (resolved: ResolvedTheme, pref: ThemePreference) => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function describeThemePreference(pref: ThemePreference, resolved: ResolvedTheme): string {
  if (pref === 'system') {
    return `跟随系统（当前：${resolved === 'light' ? '米色茶韵' : '工业深灰'}）`;
  }
  return pref === 'light' ? '明亮 · 米色茶韵' : '暗色 · 工业灰';
}
