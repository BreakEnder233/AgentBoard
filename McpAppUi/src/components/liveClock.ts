import { formatDuration } from '../utils';

let clockTimer: number | null = null;

/**
 * 1 秒级轻量跳表：仅更新带 data-live-since / data-live-est-ms / data-live-bar 属性的 DOM 节点，
 * 避免测试或合并运行期间界面耗时僵死不动，也不触发任何整页重绘。
 */
export function startLiveClock(): void {
  if (clockTimer !== null) return;
  clockTimer = window.setInterval(tickLiveClock, 1000);
}

export function tickLiveClock(): void {
  const nowMs = Date.now();

  document.querySelectorAll<HTMLElement>('[data-live-since]').forEach(el => {
    const iso = el.dataset.liveSince;
    if (!iso) return;
    const startMs = new Date(iso).getTime();
    if (!Number.isFinite(startMs)) return;

    const elapsedSec = Math.max(0, (nowMs - startMs) / 1000);
    const prefix = el.dataset.livePrefix || '';
    const suffix = el.dataset.liveSuffix || '';
    const estMs = Number(el.dataset.liveEstMs || 0);

    if (estMs > 0) {
      const estSec = estMs / 1000;
      const remSec = Math.max(0, estSec - elapsedSec);
      if (elapsedSec > estSec * 1.5) {
        el.classList.add('is-overtime');
        el.textContent = `${prefix}${formatDuration(elapsedSec)} · 高于平时(~${formatDuration(estSec)})${suffix}`;
      } else if (remSec >= 2) {
        el.classList.remove('is-overtime');
        el.textContent = `${prefix}${formatDuration(elapsedSec)} · 约剩 ${formatDuration(remSec)}${suffix}`;
      } else {
        el.classList.remove('is-overtime');
        el.textContent = `${prefix}${formatDuration(elapsedSec)} · 即将完成${suffix}`;
      }
    } else {
      el.textContent = `${prefix}${formatDuration(elapsedSec)}${suffix}`;
    }
  });

  document.querySelectorAll<HTMLElement>('[data-live-bar-since]').forEach(barEl => {
    const iso = barEl.dataset.liveBarSince;
    const estMs = Number(barEl.dataset.liveBarEstMs || 0);
    const basePct = Number(barEl.dataset.liveBarBasePct || 0);
    const stepSpanPct = Number(barEl.dataset.liveBarSpanPct || 0);
    if (!iso || estMs <= 0 || stepSpanPct <= 0) return;

    const startMs = new Date(iso).getTime();
    if (!Number.isFinite(startMs)) return;
    const ratio = Math.min(0.95, Math.max(0.08, (nowMs - startMs) / estMs));
    const pct = Math.min(97, Math.max(4, Math.round(basePct + stepSpanPct * ratio)));
    barEl.style.width = `${pct}%`;
  });
}
