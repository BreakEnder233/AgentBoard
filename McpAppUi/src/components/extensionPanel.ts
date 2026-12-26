import type { BoardTransport } from '../transport';
import type {
  BoardPayload,
  ExtensionCommandDescriptor,
  ExtensionJobRecord,
  ExtensionJsonSchema,
  ExtensionListPayload,
  ExtensionPlanRecord,
  ExtensionSummary,
  ExtensionVerifyResult
} from '../types';
import { copyTextWithToast, esc, showToast } from '../utils';
import { closeModal, openModal, registerModal } from '../utils/modalManager';

export interface ExtensionPanelModalController {
  open(boardState: BoardPayload | null): Promise<void>;
  reset(): void;
  close(): void;
}

type ExtensionTab = 'run' | 'jobs';

function buildInitialInputFromSchema(schema: ExtensionJsonSchema | undefined): Record<string, unknown> {
  if (!schema || schema.type !== 'object' || !schema.properties) {
    return {};
  }
  const result: Record<string, unknown> = {};
  for (const [key, propSchema] of Object.entries(schema.properties)) {
    if (propSchema.default !== undefined) {
      result[key] = structuredClone(propSchema.default);
    } else if (propSchema.type === 'object') {
      result[key] = buildInitialInputFromSchema(propSchema);
    } else if (propSchema.type === 'boolean') {
      result[key] = false;
    } else if (propSchema.type === 'array') {
      result[key] = [];
    }
  }
  return result;
}

function getByPath(obj: Record<string, unknown>, path: string[]): unknown {
  let cur: unknown = obj;
  for (const seg of path) {
    if (!cur || typeof cur !== 'object') return undefined;
    cur = (cur as Record<string, unknown>)[seg];
  }
  return cur;
}

function setByPath(obj: Record<string, unknown>, path: string[], value: unknown): void {
  let cur: Record<string, unknown> = obj;
  for (let i = 0; i < path.length - 1; i++) {
    const seg = path[i];
    if (!cur[seg] || typeof cur[seg] !== 'object' || Array.isArray(cur[seg])) {
      cur[seg] = {};
    }
    cur = cur[seg] as Record<string, unknown>;
  }
  const leaf = path[path.length - 1];
  if (value === undefined) {
    delete cur[leaf];
  } else {
    cur[leaf] = value;
  }
}

function generateDefaultKey(extId: string, cmdName: string): string {
  const safeExt = extId.replace(/[^A-Za-z0-9._-]/g, '_').slice(0, 24);
  const safeCmd = cmdName.replace(/[^A-Za-z0-9._-]/g, '_').slice(0, 16);
  const ts = Date.now().toString(36);
  return `ui_${safeExt}_${safeCmd}_${ts}`;
}

function renderSchemaFieldsHtml(
  schema: ExtensionJsonSchema,
  values: Record<string, unknown>,
  prefix: string[] = []
): string {
  const props = schema.properties || {};
  const requiredSet = new Set(schema.required || []);
  const entries = Object.entries(props);
  if (entries.length === 0) {
    return '<div class="text-muted" style="font-size:12px;">该命令无需额外参数。</div>';
  }

  return entries.map(([key, prop]) => {
    const path = [...prefix, key];
    const pathKey = path.join('.');
    const isRequired = requiredSet.has(key);
    const label = prop.title || key;
    const reqMark = isRequired ? ' <span style="color:var(--danger);">*</span>' : '';
    const current = getByPath(values, path);
    const descHtml = prop.description
      ? `<span class="text-faint" style="font-size:11px;">${esc(prop.description)}</span>`
      : '';

    if (prop.type === 'object' && prop.properties) {
      return `
        <fieldset style="border:1px solid var(--border);border-radius:8px;padding:10px;margin:0;display:flex;flex-direction:column;gap:8px;">
          <legend style="font-size:12px;font-weight:600;padding:0 6px;">${esc(label)}${reqMark}</legend>
          ${descHtml}
          ${renderSchemaFieldsHtml(prop, values, path)}
        </fieldset>`;
    }

    if (prop.type === 'boolean') {
      const checked = Boolean(current ?? prop.default ?? false);
      return `
        <label class="checkbox-inline" style="font-size:12.5px;align-items:flex-start;">
          <input type="checkbox" data-ext-field="${esc(pathKey)}" data-ext-type="boolean" ${checked ? 'checked' : ''} />
          <span><strong>${esc(label)}</strong>${reqMark}${prop.description ? ` — <span class="text-muted">${esc(prop.description)}</span>` : ''}</span>
        </label>`;
    }

    if (Array.isArray(prop.enum) && prop.enum.length > 0) {
      const selectedStr = current !== undefined ? String(current) : (prop.default !== undefined ? String(prop.default) : '');
      const opts = prop.enum.map(v => {
        const s = String(v);
        return `<option value="${esc(s)}" ${s === selectedStr ? 'selected' : ''}>${esc(s)}</option>`;
      }).join('');
      return `
        <label class="field">
          <span>${esc(label)}${reqMark} <code class="text-faint" style="font-size:10.5px;">(${esc(prop.type)})</code></span>
          <select data-ext-field="${esc(pathKey)}" data-ext-type="${esc(prop.type)}">
            ${!isRequired && prop.default === undefined ? '<option value="">— 未指定 —</option>' : ''}
            ${opts}
          </select>
          ${descHtml}
        </label>`;
    }

    if (prop.type === 'integer' || prop.type === 'number') {
      const valStr = current !== undefined && current !== null ? String(current) : '';
      const bounds: string[] = [];
      if (prop.minimum !== undefined) bounds.push(`min=${prop.minimum}`);
      if (prop.maximum !== undefined) bounds.push(`max=${prop.maximum}`);
      const boundHint = bounds.length > 0 ? ` [${bounds.join(', ')}]` : '';
      return `
        <label class="field">
          <span>${esc(label)}${reqMark} <code class="text-faint" style="font-size:10.5px;">${esc(prop.type)}${esc(boundHint)}</code></span>
          <input
            type="number"
            data-ext-field="${esc(pathKey)}"
            data-ext-type="${esc(prop.type)}"
            value="${esc(valStr)}"
            ${prop.minimum !== undefined ? `min="${prop.minimum}"` : ''}
            ${prop.maximum !== undefined ? `max="${prop.maximum}"` : ''}
            step="${prop.type === 'integer' ? '1' : 'any'}"
            placeholder="${prop.default !== undefined ? `默认 ${esc(String(prop.default))}` : ''}"
          />
          ${descHtml}
        </label>`;
    }

    if (prop.type === 'array') {
      const arrVal = Array.isArray(current) ? current.map(String).join('\n') : '';
      const itemType = prop.items?.type || 'string';
      return `
        <label class="field">
          <span>${esc(label)}${reqMark} <code class="text-faint" style="font-size:10.5px;">array&lt;${esc(itemType)}&gt; (每行一项)</code></span>
          <textarea rows="3" data-ext-field="${esc(pathKey)}" data-ext-type="array" data-ext-item-type="${esc(itemType)}" placeholder="每行输入一项">${esc(arrVal)}</textarea>
          ${descHtml}
        </label>`;
    }

    const strVal = current !== undefined && current !== null ? String(current) : '';
    return `
      <label class="field">
        <span>${esc(label)}${reqMark} <code class="text-faint" style="font-size:10.5px;">string</code></span>
        <input
          type="text"
          data-ext-field="${esc(pathKey)}"
          data-ext-type="string"
          value="${esc(strVal)}"
          ${prop.minLength !== undefined ? `minlength="${prop.minLength}"` : ''}
          ${prop.maxLength !== undefined ? `maxlength="${prop.maxLength}"` : ''}
          placeholder="${prop.default !== undefined ? `默认 ${esc(String(prop.default))}` : ''}"
        />
        ${descHtml}
      </label>`;
  }).join('');
}

export function createExtensionPanelModal(transport: BoardTransport): ExtensionPanelModalController {
  const bodyEl = document.getElementById('extensionPanelBody')!;
  const tabRunBtn = document.getElementById('extTabRunBtn')!;
  const tabJobsBtn = document.getElementById('extTabJobsBtn')!;
  const refreshBtn = document.getElementById('extRefreshBtn')!;
  const closeBtn = document.getElementById('closeExtensionModalBtn')!;

  let activeTab: ExtensionTab = 'run';
  let latestBoard: BoardPayload | null = null;
  let listPayload: ExtensionListPayload | null = null;
  let jobs: ExtensionJobRecord[] = [];
  let selectedExtRef = '';
  let selectedCommandName = '';
  let formValues: Record<string, unknown> = {};
  let selectedTaskId = '';
  let ifRevisionInput = '';
  let idempotencyKeyInput = '';
  let currentPlan: ExtensionPlanRecord | null = null;
  let currentJob: ExtensionJobRecord | null = null;
  let currentVerify: ExtensionVerifyResult | null = null;
  let busyLabel: string | null = null;
  let errorBanner: string | null = null;

  const getSelectedExt = (): ExtensionSummary | null =>
    listPayload?.extensions.find(e => e.ref === selectedExtRef) ?? listPayload?.extensions[0] ?? null;

  const getSelectedCmd = (ext: ExtensionSummary | null): ExtensionCommandDescriptor | null =>
    ext?.commands.find(c => c.name === selectedCommandName) ?? ext?.commands[0] ?? null;

  const syncSelectionDefaults = (resetValues: boolean) => {
    const ext = getSelectedExt();
    if (!ext) {
      selectedExtRef = '';
      selectedCommandName = '';
      return;
    }
    selectedExtRef = ext.ref;
    const cmd = getSelectedCmd(ext);
    if (!cmd) {
      selectedCommandName = '';
      return;
    }
    selectedCommandName = cmd.name;
    if (resetValues) {
      formValues = buildInitialInputFromSchema(cmd.inputSchema);
      currentPlan = null;
      currentJob = null;
      currentVerify = null;
      idempotencyKeyInput = generateDefaultKey(ext.id, cmd.name);
    }
  };

  const loadData = async () => {
    busyLabel = '正在发现已启用扩展...';
    errorBanner = null;
    render();
    try {
      const [extRes, jobsRes] = await Promise.all([
        transport.listExtensions(false),
        latestBoard?.activeRepositoryId
          ? transport.listExtensionJobs({ limit: 30 }).catch(() => ({ protocol: 'agentboard.extensions/1', count: 0, jobs: [] }))
          : Promise.resolve({ protocol: 'agentboard.extensions/1', count: 0, jobs: [] })
      ]);
      listPayload = extRes;
      jobs = jobsRes.jobs || [];
      const hadSelection = Boolean(selectedExtRef && listPayload.extensions.some(e => e.ref === selectedExtRef));
      syncSelectionDefaults(!hadSelection);
    } catch (err) {
      errorBanner = (err as Error).message || '加载扩展清单失败';
    } finally {
      busyLabel = null;
      render();
    }
  };

  const render = () => {
    tabRunBtn.classList.toggle('active', activeTab === 'run');
    tabJobsBtn.classList.toggle('active', activeTab === 'jobs');

    if (busyLabel && !listPayload) {
      bodyEl.innerHTML = `<div class="empty-col" style="padding:28px;">${esc(busyLabel)}</div>`;
      return;
    }

    if (activeTab === 'jobs') {
      renderJobsTab();
      return;
    }

    renderRunTab();
  };

  const renderRunTab = () => {
    const extensions = listPayload?.extensions ?? [];
    const ext = getSelectedExt();
    const cmd = getSelectedCmd(ext);
    const tasks = latestBoard?.snapshot?.tasks ?? [];

    const issuesHtml = listPayload?.issues && listPayload.issues.length > 0
      ? `<div class="banner banner-warn" style="margin-bottom:10px;font-size:12px;">
          <strong>发现 ${listPayload.issues.length} 个被拒绝/无效扩展清单：</strong>
          ${listPayload.issues.map(i => `<div><code>[${esc(i.code)}]</code> ${esc(i.message)}</div>`).join('')}
        </div>`
      : '';

    const errorHtml = errorBanner
      ? `<div class="banner banner-danger" style="margin-bottom:10px;font-size:12px;">${esc(errorBanner)}</div>`
      : '';

    const extListHtml = extensions.map(item => `
      <button type="button" class="wf-lib-item ${item.ref === ext?.ref ? 'active' : ''}" data-select-ext="${esc(item.ref)}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <strong style="font-size:12.5px;">${esc(item.name)}</strong>
          <span class="tag-pill" style="font-size:10px;">${esc(item.layer)}</span>
        </div>
        <div class="text-faint mono" style="font-size:10.5px;">${esc(item.ref)} · v${esc(item.version)}</div>
        <div class="text-muted" style="font-size:11px;margin-top:2px;">${esc(item.kind)}</div>
      </button>
    `).join('');

    let detailHtml = '<div class="empty-col" style="padding:24px;">未发现可用扩展。</div>';
    if (ext && cmd) {
      const permBadges = ext.permissions.map(p =>
        `<span class="tag-pill" style="font-size:11px;">${esc(p)}</span>`
      ).join(' ');

      const cmdOpts = ext.commands.map(c =>
        `<option value="${esc(c.name)}" ${c.name === cmd.name ? 'selected' : ''}>${esc(c.title || c.name)} (${esc(c.name)})</option>`
      ).join('');

      const taskOpts = tasks.slice(0, 80).map(t =>
        `<option value="${t.id}" data-rev="${t.revision ?? 1}" ${String(t.id) === selectedTaskId ? 'selected' : ''}>#${t.id} [r${t.revision ?? 1}] ${esc(t.title)}</option>`
      ).join('');

      const planPreviewHtml = currentPlan
        ? `<div id="extPlanPreviewCard" style="border:1px solid var(--border);border-radius:8px;padding:10px;background:var(--surface-1);display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <strong style="font-size:12.5px;">Step 1 预检计划已签发（15 分钟有效）</strong>
              <button type="button" class="btn btn-xs" id="extCopyPlanIdBtn">复制 planId</button>
            </div>
            <div class="text-muted" style="font-size:11.5px;">${esc(currentPlan.previewSummary)}</div>
            <div class="mono text-faint" style="font-size:11px;word-break:break-all;">planId: ${esc(currentPlan.planId)}</div>
            <div class="text-faint" style="font-size:11px;">过期时间：${esc(new Date(currentPlan.expiresAtUtc).toLocaleString())}</div>
            <div class="field-row" style="align-items:flex-end;margin-top:4px;">
              <label class="field" style="flex:1;">
                <span>幂等执行键 (key)</span>
                <input id="extRunKeyInput" type="text" value="${esc(idempotencyKeyInput)}" placeholder="例如 ui_audit_1" />
              </label>
              <button type="button" id="extExecuteRunBtn" class="btn btn-primary btn-sm" ${busyLabel ? 'disabled' : ''}>Step 2 执行计划 (Run)</button>
            </div>
          </div>`
        : '';

      const jobResultHtml = currentJob
        ? `<div style="border:1px solid var(--border);border-radius:8px;padding:10px;background:var(--surface-1);display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <strong style="font-size:12.5px;">执行结果：<code>${esc(currentJob.status)}</code> ${currentJob.replayed ? '(Replayed)' : ''}</strong>
              <button type="button" id="extVerifyJobBtn" class="btn btn-sm" ${busyLabel ? 'disabled' : ''}>Step 3 独立回读核验 (Verify)</button>
            </div>
            <div class="text-muted" style="font-size:12px;">${esc(currentJob.summary)}</div>
            <div class="text-faint mono" style="font-size:11px;">状态轨迹：${esc((currentJob.statusHistory || []).join(' → '))}</div>
            ${currentJob.artifacts.length > 0 ? `
              <div style="font-size:11.5px;">
                <strong>产物清单（${currentJob.artifacts.length}）：</strong>
                ${currentJob.artifacts.map(a => `
                  <div class="mono text-faint" style="font-size:10.5px;margin-top:2px;word-break:break-all;">
                    • ${esc(a.relativePath || a.path)} (${a.size} B | sha256:${esc(a.sha256.slice(0, 16))}...)
                  </div>
                `).join('')}
              </div>` : ''}
          </div>`
        : '';

      const verifyResultHtml = currentVerify
        ? `<div class="banner ${currentVerify.verified ? 'banner-ok' : 'banner-danger'}" style="font-size:12px;display:flex;flex-direction:column;gap:4px;">
            <strong>核验结果：verified = ${currentVerify.verified ? 'true ✓' : 'false ✕'}（${esc(currentVerify.status)}）</strong>
            <div>${esc(currentVerify.summary)}</div>
            ${currentVerify.artifacts.map(a => `
              <div class="mono" style="font-size:10.5px;">
                ${a.verified ? '✓' : '✕'} ${esc(a.relativePath || a.path)} | size=${a.actualSize ?? 'missing'}/${a.expectedSize} | sha256=${esc((a.actualSha256 || 'missing').slice(0, 12))}...${a.mismatchReason ? ` [${esc(a.mismatchReason)}]` : ''}
              </div>
            `).join('')}
          </div>`
        : '';

      detailHtml = `
        <div class="stack-sm">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;">
            <div>
              <h3 style="margin:0;font-size:14px;">${esc(ext.name)} <span class="text-faint mono" style="font-size:11px;">v${esc(ext.version)}</span></h3>
              <div class="text-muted" style="font-size:12px;margin-top:2px;">${esc(ext.description || '')}</div>
            </div>
            <span class="tag-pill mono" style="font-size:10.5px;" title="Manifest SHA-256">sha256:${esc(ext.manifestSha256.slice(0, 12))}</span>
          </div>

          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;">
            <span class="text-muted">最小权限声明：</span>
            ${permBadges}
          </div>

          <div class="field-row">
            <label class="field" style="flex:1.4;">
              <span>选择扩展命令</span>
              <select id="extCommandSelect">${cmdOpts}</select>
            </label>
            <label class="field" style="flex:1.4;">
              <span>绑定工单${cmd.requiresTask ? ' *' : '（可选）'}</span>
              <select id="extTaskSelect">
                <option value="">— 不绑定工单 —</option>
                ${taskOpts}
              </select>
            </label>
            <label class="field" style="flex:0.7;">
              <span>ifRevision</span>
              <input id="extIfRevisionInput" type="number" min="1" value="${esc(ifRevisionInput)}" placeholder="自动" />
            </label>
          </div>

          <div style="border:1px solid var(--border);border-radius:8px;padding:10px;display:flex;flex-direction:column;gap:8px;">
            <div style="font-size:12px;font-weight:600;">封闭 Schema 自动表单（additionalProperties: false）</div>
            <div id="extSchemaFormHost" class="stack-sm">
              ${renderSchemaFieldsHtml(cmd.inputSchema, formValues)}
            </div>
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="extGeneratePlanBtn" class="btn btn-primary btn-sm" ${busyLabel ? 'disabled' : ''}>
                ${busyLabel ? esc(busyLabel) : 'Step 1 预检生成计划 (Plan)'}
              </button>
            </div>
          </div>

          ${planPreviewHtml}
          ${jobResultHtml}
          ${verifyResultHtml}
        </div>`;
    }

    bodyEl.innerHTML = `
      ${issuesHtml}
      ${errorHtml}
      <div class="wf-lib-split">
        <div class="wf-lib-sidebar">
          <div class="wf-lib-list">${extListHtml || '<div class="empty-col">暂无扩展</div>'}</div>
        </div>
        <div class="wf-lib-inspector">${detailHtml}</div>
      </div>`;

    bindRunTabEvents(ext, cmd);
  };

  const bindRunTabEvents = (ext: ExtensionSummary | null, cmd: ExtensionCommandDescriptor | null) => {
    bodyEl.querySelectorAll<HTMLButtonElement>('[data-select-ext]').forEach(btn => {
      btn.onclick = () => {
        selectedExtRef = btn.dataset.selectExt || '';
        selectedCommandName = '';
        errorBanner = null;
        syncSelectionDefaults(true);
        render();
      };
    });

    const cmdSel = document.getElementById('extCommandSelect') as HTMLSelectElement | null;
    if (cmdSel) {
      cmdSel.onchange = () => {
        selectedCommandName = cmdSel.value;
        errorBanner = null;
        syncSelectionDefaults(true);
        render();
      };
    }

    const invalidateCurrentPlan = () => {
      if (!currentPlan) return;
      currentPlan = null;
      const previewCard = document.getElementById('extPlanPreviewCard');
      if (previewCard) {
        previewCard.remove();
      }
      const staleRunBtn = document.getElementById('extExecuteRunBtn') as HTMLButtonElement | null;
      if (staleRunBtn) {
        staleRunBtn.disabled = true;
      }
    };

    const taskSel = document.getElementById('extTaskSelect') as HTMLSelectElement | null;
    const revInput = document.getElementById('extIfRevisionInput') as HTMLInputElement | null;
    if (taskSel) {
      taskSel.onchange = () => {
        selectedTaskId = taskSel.value;
        const opt = taskSel.selectedOptions[0];
        if (selectedTaskId && opt?.dataset.rev) {
          ifRevisionInput = opt.dataset.rev;
          if (revInput) revInput.value = ifRevisionInput;
        } else {
          ifRevisionInput = '';
          if (revInput) revInput.value = '';
        }
        invalidateCurrentPlan();
      };
    }
    if (revInput) {
      revInput.oninput = () => {
        ifRevisionInput = revInput.value.trim();
        invalidateCurrentPlan();
      };
    }

    bodyEl.querySelectorAll<HTMLElement>('[data-ext-field]').forEach(el => {
      const path = (el.dataset.extField || '').split('.').filter(Boolean);
      const fieldType = el.dataset.extType || 'string';
      const itemType = el.dataset.extItemType || 'string';
      const updateValue = () => {
        if (fieldType === 'boolean') {
          setByPath(formValues, path, (el as HTMLInputElement).checked);
        } else if (fieldType === 'integer') {
          const raw = (el as HTMLInputElement | HTMLSelectElement).value.trim();
          setByPath(formValues, path, raw === '' ? undefined : parseInt(raw, 10));
        } else if (fieldType === 'number') {
          const raw = (el as HTMLInputElement | HTMLSelectElement).value.trim();
          setByPath(formValues, path, raw === '' ? undefined : Number(raw));
        } else if (fieldType === 'array') {
          const lines = (el as HTMLTextAreaElement).value
            .split(/\r?\n/)
            .map(s => s.trim())
            .filter(Boolean);
          const parsed = lines.map(s => {
            if (itemType === 'integer') return parseInt(s, 10);
            if (itemType === 'number') return Number(s);
            if (itemType === 'boolean') return s === 'true';
            return s;
          });
          setByPath(formValues, path, parsed);
        } else {
          const raw = (el as HTMLInputElement | HTMLSelectElement).value;
          setByPath(formValues, path, raw === '' ? undefined : raw);
        }
        invalidateCurrentPlan();
      };
      el.onchange = updateValue;
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.oninput = updateValue;
      }
    });

    const planBtn = document.getElementById('extGeneratePlanBtn');
    if (planBtn && ext && cmd) {
      planBtn.onclick = () => {
        void (async () => {
          busyLabel = '正在预检并签发计划...';
          errorBanner = null;
          render();
          try {
            const taskIdNum = selectedTaskId ? parseInt(selectedTaskId, 10) : undefined;
            const ifRevNum = ifRevisionInput ? parseInt(ifRevisionInput, 10) : undefined;
            currentPlan = await transport.planExtension({
              extensionRef: ext.ref,
              command: cmd.name,
              input: formValues,
              taskId: Number.isFinite(taskIdNum) ? taskIdNum : undefined,
              ifRevision: Number.isFinite(ifRevNum) ? ifRevNum : undefined
            });
            currentJob = null;
            currentVerify = null;
            idempotencyKeyInput = generateDefaultKey(ext.id, cmd.name);
            showToast('扩展执行计划预检通过');
          } catch (err) {
            errorBanner = (err as Error).message || '预检计划失败';
          } finally {
            busyLabel = null;
            render();
          }
        })();
      };
    }

    const copyPlanBtn = document.getElementById('extCopyPlanIdBtn');
    if (copyPlanBtn && currentPlan) {
      copyPlanBtn.onclick = () => { void copyTextWithToast(currentPlan!.planId, 'planId'); };
    }

    const keyInput = document.getElementById('extRunKeyInput') as HTMLInputElement | null;
    if (keyInput) {
      keyInput.oninput = () => { idempotencyKeyInput = keyInput.value.trim(); };
    }

    const runBtn = document.getElementById('extExecuteRunBtn');
    if (runBtn && currentPlan) {
      runBtn.onclick = () => {
        const activePlan = currentPlan;
        if (!activePlan) {
          errorBanner = '输入参数已变更，请先重新执行 Step 1 预检生成计划。';
          render();
          return;
        }
        void (async () => {
          const key = idempotencyKeyInput.trim();
          if (!key) {
            errorBanner = '请提供合法的幂等执行键 (key)。';
            render();
            return;
          }
          busyLabel = '正在执行扩展计划...';
          errorBanner = null;
          render();
          try {
            currentJob = await transport.runExtension({ planId: activePlan.planId, key });
            currentVerify = null;
            const jobsRes = await transport.listExtensionJobs({ limit: 30 }).catch(() => null);
            if (jobsRes) jobs = jobsRes.jobs || [];
            showToast(`扩展作业已完成（${currentJob.status}）`);
          } catch (err) {
            errorBanner = (err as Error).message || '执行扩展计划失败';
          } finally {
            busyLabel = null;
            render();
          }
        })();
      };
    }

    const verifyBtn = document.getElementById('extVerifyJobBtn');
    if (verifyBtn && currentJob) {
      verifyBtn.onclick = () => {
        void (async () => {
          busyLabel = '正在独立回读核验产物...';
          errorBanner = null;
          render();
          try {
            currentVerify = await transport.verifyExtension({ jobId: currentJob!.jobId });
            showToast(currentVerify.verified ? '产物独立回读核验通过' : '产物核验失败：发现内容篡改或缺失');
          } catch (err) {
            errorBanner = (err as Error).message || '产物核验失败';
          } finally {
            busyLabel = null;
            render();
          }
        })();
      };
    }
  };

  const renderJobsTab = () => {
    const errorHtml = errorBanner
      ? `<div class="banner banner-danger" style="margin-bottom:10px;font-size:12px;">${esc(errorBanner)}</div>`
      : '';
    if (jobs.length === 0) {
      bodyEl.innerHTML = `${errorHtml}<div class="empty-col" style="padding:24px;">暂无扩展作业历史记录。</div>`;
      return;
    }

    bodyEl.innerHTML = `
      ${errorHtml}
      <div class="stack-sm">
        ${jobs.map(job => `
          <div style="border:1px solid var(--border);border-radius:8px;padding:10px;display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div>
                <strong>${esc(job.extensionRef)} / ${esc(job.command)}</strong>
                <span class="tag-pill" style="margin-left:6px;font-size:10.5px;">${esc(job.status)}</span>
                <span class="text-faint mono" style="margin-left:6px;font-size:10.5px;">verified=${String(job.verified)}</span>
              </div>
              <button type="button" class="btn btn-xs" data-verify-job="${esc(job.jobId)}">重新核验</button>
            </div>
            <div class="text-muted" style="font-size:11.5px;">${esc(job.summary)}</div>
            <div class="text-faint mono" style="font-size:10.5px;">jobId=${esc(job.jobId)} | key=${esc(job.idempotencyKey)} | artifacts=${job.artifacts.length}</div>
          </div>
        `).join('')}
      </div>`;

    bodyEl.querySelectorAll<HTMLButtonElement>('[data-verify-job]').forEach(btn => {
      btn.onclick = () => {
        const jobId = btn.dataset.verifyJob || '';
        void (async () => {
          try {
            const res = await transport.verifyExtension({ jobId });
            currentVerify = res;
            showToast(`${jobId}: ${res.verified ? '核验通过 ✓' : '核验失败 ✕'}`);
            await loadData();
          } catch (err) {
            showToast(`核验失败：${(err as Error).message}`);
          }
        })();
      };
    });
  };

  tabRunBtn.onclick = () => { activeTab = 'run'; render(); };
  tabJobsBtn.onclick = () => { activeTab = 'jobs'; render(); };
  refreshBtn.onclick = () => { void loadData(); };
  closeBtn.onclick = () => closeModal('extensionModal');

  registerModal({ id: 'extensionModal' });

  return {
    async open(boardState: BoardPayload | null) {
      latestBoard = boardState;
      activeTab = 'run';
      openModal('extensionModal');
      await loadData();
    },
    reset() {
      listPayload = null;
      jobs = [];
      selectedExtRef = '';
      selectedCommandName = '';
      formValues = {};
      currentPlan = null;
      currentJob = null;
      currentVerify = null;
      errorBanner = null;
    },
    close() {
      closeModal('extensionModal');
    }
  };
}
