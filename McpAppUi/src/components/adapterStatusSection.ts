import type {
  AdapterModelsRefreshResult,
  AdapterStatusItem,
  HarnessProbeResult
} from '../types';
import { esc } from '../utils';

export interface AdapterStatusCallbacks {
  onProbeAdapter?: (adapterName: string) => Promise<HarnessProbeResult | null>;
  onRefreshAdapterModels?: (adapterName: string) => Promise<AdapterModelsRefreshResult | null>;
}

/**
 * 渲染非 Antigravity 适配器的状态列表与能力按钮（探活 / 刷新模型）。
 */
export function renderNonAntigravityAdapterSection(adapters: AdapterStatusItem[]): string {
  const others = adapters.filter(a => a.name !== 'antigravity');
  if (others.length === 0) {
    return '';
  }

  const rowsHtml = others.map((adapter) => {
    const label = adapter.displayName?.trim() || adapter.name;
    const canProbe = Boolean(adapter.capabilities?.supportsLiveProbe);
    const canRefreshModels = Boolean(adapter.capabilities?.supportsDynamicModelSync);
    const transportBadge = adapter.transportKind
      ? `<span class="tag" style="font-size:10px;" title="传输方式">${esc(adapter.transportKind)}</span>`
      : '';

    const actionsHtml = (canProbe || canRefreshModels)
      ? `<div style="display:flex;gap:4px;flex-shrink:0;">
           ${canProbe ? `<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${esc(adapter.name)}" title="探活检查 ${esc(label)} 连接状态">探活</button>` : ''}
           ${canRefreshModels ? `<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${esc(adapter.name)}" title="刷新并同步 ${esc(label)} 可用模型列表">刷新模型</button>` : ''}
         </div>`
      : '';

    return `
      <div style="padding:6px 8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2, rgba(255,255,255,0.03));">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
            <span class="tag ${adapter.isAvailable ? 'tag-hash' : 'tag-warn'}" title="${esc(adapter.statusSummary)}">
              ${esc(label)}: ${adapter.isAvailable ? '就绪' : '未连'}
            </span>
            ${transportBadge}
          </div>
          ${actionsHtml}
        </div>
        ${adapter.statusSummary ? `<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${esc(adapter.statusSummary)}</div>` : ''}
      </div>
    `;
  }).join('');

  return `<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${rowsHtml}</div>`;
}

export function bindNonAntigravityAdapterActions(
  panel: HTMLElement,
  callbacks: AdapterStatusCallbacks
): void {
  panel.querySelectorAll<HTMLButtonElement>('.res-adapter-probe-btn').forEach((btn) => {
    btn.onclick = () => {
      const adapterName = btn.dataset.adapterProbe || '';
      if (!adapterName || !callbacks.onProbeAdapter) return;
      btn.disabled = true;
      btn.textContent = '探活中...';
      void callbacks.onProbeAdapter(adapterName).finally(() => {
        btn.disabled = false;
        btn.textContent = '探活';
      });
    };
  });

  panel.querySelectorAll<HTMLButtonElement>('.res-adapter-refresh-models-btn').forEach((btn) => {
    btn.onclick = () => {
      const adapterName = btn.dataset.adapterRefreshModels || '';
      if (!adapterName || !callbacks.onRefreshAdapterModels) return;
      btn.disabled = true;
      btn.textContent = '刷新中...';
      void callbacks.onRefreshAdapterModels(adapterName).finally(() => {
        btn.disabled = false;
        btn.textContent = '刷新模型';
      });
    };
  });
}
