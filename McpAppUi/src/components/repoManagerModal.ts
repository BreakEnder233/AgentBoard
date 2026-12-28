import type { BoardTransport } from '../transport';
import type {
  BoardPayload,
  BoardRepositorySummary,
  ModelTierKey,
  ReviewPolicy,
  ScopeEnforcementMode,
  UserBoardConfigPayload,
  UserModelTierConfig,
  VcsKind,
  WorkspaceIsolationMode
} from '../types';
import { MODEL_TIERS, mountModelSelector, type ModelSelectorController } from './modelSelector';

function parseScopePatterns(raw: string): string[] {
  return raw
    .split(/[\r\n,，]+/)
    .map(s => s.trim())
    .filter(Boolean);
}

function renderVcsTag(vcsKind?: VcsKind): string {
  if (vcsKind === 'Svn') return '<span class="tag">SVN</span>';
  if (vcsKind === 'Directory') return '<span class="tag">目录</span>';
  return '';
}

function renderIsolationTag(repo: BoardRepositorySummary): string {
  if (repo.effectiveIsolationMode === 'InPlaceBackup') {
    const title = repo.isolationModeReason || '仓库体量较大，已切换为原地受影响文件备份模式（串行执行与测试）';
    return `<span class="tag tag-warn" title="${esc(title)}">原地备份</span>`;
  }
  return '';
}
import { confirmAction, esc, showToast } from '../utils';
import { svgIcon } from '../utils/icons';
import { closeModal, openModal, registerModal } from '../utils/modalManager';
import { attachPathPicker } from './pathPickerModal';

export interface RepoManagerCallbacks {
  onRepositoryChanged: () => Promise<void>;
  onUserConfigUpdated: () => Promise<void>;
  onOpenWorkflowLibrary?: () => void;
  onOpenSessionLocal?: () => void;
}

/**
 * 渲染顶栏点击仓库胶囊后的快速切仓浮层。
 */
export function renderRepoSwitcherPopover(
  panel: HTMLElement,
  boardState: BoardPayload,
  callbacks: {
    onSwitchRepo: (repoId: string) => Promise<void>;
    onOpenManager: (tab: 'repos' | 'user') => void;
  }
): void {
  const repos = boardState.repositories || [];
  const activeId = boardState.activeRepositoryId || null;

  const listHtml = repos.length === 0
    ? '<div class="text-muted" style="padding:10px 4px;font-size:12px;">尚未登记任何 Git 仓库。可点击下方按钮添加已有仓库或新建一个仓库。</div>'
    : repos.map(repo => {
      const isActive = Boolean(activeId && repo.id === activeId);
      const statusPill = !repo.exists
        ? '<span class="tag tag-warn">目录缺失</span>'
        : repo.loadError
          ? '<span class="tag tag-warn">加载异常</span>'
          : repo.runningTaskCount > 0 || repo.mergeQueuedCount > 0
            ? `<span class="tag tag-hash">运行 ${repo.runningTaskCount}${repo.mergeQueuedCount > 0 ? ` · 合并 ${repo.mergeQueuedCount}` : ''}</span>`
            : `<span class="tag">活跃 ${repo.activeTaskCount}</span>`;
      return `
        <button type="button" class="repo-switcher-item ${isActive ? 'is-active' : ''}" data-switch-repo="${esc(repo.id)}" title="${esc(repo.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${isActive ? '✓ ' : ''}${esc(repo.name)} <span class="text-muted" style="font-weight:400;">· ${esc(repo.baseBranch || 'main')}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${renderVcsTag(repo.vcsKind)}
              ${renderIsolationTag(repo)}
              ${(repo.defaultAllowedScopes?.length ?? 0) > 0 ? `<span class="tag" title="默认允许范围：${esc(repo.defaultAllowedScopes!.join(', '))}">限范围</span>` : ''}
              ${repo.requireWalkthroughByDefault ? '<span class="tag tag-warn" title="该仓库已开启强制 Walkthrough">需WT</span>' : ''}
              ${repo.requireParentAuditRound === false ? '<span class="tag" title="该仓库已关闭父单独立审计轮次">免审计</span>' : ''}
              ${statusPill}
            </div>
          </div>
          <div class="repo-switcher-path mono">${esc(repo.path)}</div>
        </button>
      `;
    }).join('');

  panel.innerHTML = `
    <div class="section-head" style="margin-bottom:6px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);display:flex;align-items:center;gap:6px;">${svgIcon('folder', 14)}<span>切换 Git 仓库</span></h3>
      <span class="text-muted">${repos.length} 个已登记</span>
    </div>
    <div class="repo-switcher-list">${listHtml}</div>
    <div class="repo-switcher-footer">
      <button type="button" class="btn btn-primary btn-sm" id="popAddRepoBtn">${svgIcon('plus', 13)}<span>添加 / 新建仓库</span></button>
      <button type="button" class="btn btn-sm" id="popOpenUserConfigBtn">${svgIcon('sliders', 13)}<span>用户配置</span></button>
    </div>
  `;

  panel.querySelectorAll<HTMLButtonElement>('[data-switch-repo]').forEach(btn => {
    btn.onclick = () => {
      const targetId = btn.dataset.switchRepo || '';
      if (!targetId || targetId === activeId) {
        panel.classList.add('hidden');
        return;
      }
      btn.disabled = true;
      void callbacks.onSwitchRepo(targetId).finally(() => {
        panel.classList.add('hidden');
      });
    };
  });

  panel.querySelector<HTMLButtonElement>('#popAddRepoBtn')!.onclick = () => {
    panel.classList.add('hidden');
    callbacks.onOpenManager('repos');
  };
  panel.querySelector<HTMLButtonElement>('#popOpenUserConfigBtn')!.onclick = () => {
    panel.classList.add('hidden');
    callbacks.onOpenManager('user');
  };
}

/**
 * 渲染无仓库启动时的主视图引导页：允许添加已有本地 Git 仓库、一键新建 Git 仓库，以及配置个人默认 Harness。
 */
export function renderZeroRepoEmptyView(
  mainEl: HTMLElement,
  boardState: BoardPayload,
  transport: BoardTransport,
  callbacks: RepoManagerCallbacks
): void {
  const adapters = boardState.adapters || [];
  const userCfg = boardState.userConfig;
  const currentDefault = userCfg?.defaultAdapter || 'auto';
  const effectiveDefault = userCfg?.effectiveDefaultAdapter || boardState.config?.defaultAdapter || '';

  const adapterOptionsHtml = [
    `<option value="auto"${currentDefault === 'auto' ? ' selected' : ''}>自动选择可用运行环境${effectiveDefault ? `（当前：${esc(effectiveDefault)}）` : ''}</option>`,
    ...adapters.map(a => {
      const label = a.displayName || a.name;
      const status = a.isAvailable ? '就绪' : '未连';
      return `<option value="${esc(a.name)}"${currentDefault === a.name ? ' selected' : ''}>${esc(label)} (${status})</option>`;
    })
  ].join('');

  const adapterBadgesHtml = adapters.map(a => `
    <span class="tag ${a.isAvailable ? 'tag-hash' : ''}" title="${esc(a.statusSummary)}">
      ${esc(a.displayName || a.name)}: ${a.isAvailable ? '就绪' : '未连'}
    </span>
  `).join('');

  mainEl.className = 'tree-page';
  mainEl.innerHTML = `
    <div class="empty-workspace-wrap">
      <div class="empty-workspace-hero">
        <h2>欢迎使用 AgentBoard 多仓库编排看板</h2>
        <p class="text-muted">当前以无仓库模式启动。每个 Git 仓库拥有独立隔离的工单数据库、附件与工作树，你可以随时添加多个仓库并在顶栏一键切换。</p>
        ${userCfg?.configFilePath ? `<div class="text-muted mono" style="font-size:11px;margin-top:6px;">用户配置文件：${esc(userCfg.configFilePath)}</div>` : ''}
      </div>

      <div class="empty-workspace-grid">
        <form id="emptyAddRepoForm" class="empty-workspace-card">
          <h3>${svgIcon('folder', 15)}<span>添加已有本地 Git 仓库</span></h3>
          <p class="text-muted" style="font-size:12px;margin:0 0 10px;">关联本机已有的代码仓库目录，不会污染该仓库的 Git 工作区。</p>
          <label class="field">
            <span>仓库本地目录路径 *</span>
            <input id="emptyAddRepoPath" type="text" required placeholder="例如：C:\\Projects\\my-app" />
          </label>
          <div class="field-row">
            <label class="field">
              <span>显示名称（可选）</span>
              <input id="emptyAddRepoName" type="text" placeholder="默认取目录名" />
            </label>
            <label class="field">
              <span>主分支（可选）</span>
              <input id="emptyAddRepoBranch" type="text" placeholder="自动检测（默认 main）" />
            </label>
          </div>
          <label class="checkbox-inline" style="margin-top:4px;">
            <input id="emptyAddInitGit" type="checkbox" />
            <span>若目录尚不是 Git 仓库，自动执行 git init</span>
          </label>
          <div class="action-bar" style="justify-content:flex-end;margin-top:12px;">
            <button type="submit" id="emptyAddRepoBtn" class="btn btn-primary">添加并进入看板</button>
          </div>
        </form>

        <form id="emptyCreateRepoForm" class="empty-workspace-card">
          <h3>${svgIcon('folder-plus', 15)}<span>新建本地 Git 仓库</span></h3>
          <p class="text-muted" style="font-size:12px;margin:0 0 10px;">自动创建空目录、初始化 Git 并生成初始提交，创建完即可立即派发 Worktree 任务。</p>
          <label class="field">
            <span>新仓库目录路径 *</span>
            <input id="emptyCreateRepoPath" type="text" required placeholder="例如：C:\\Projects\\new-app" />
          </label>
          <div class="field-row">
            <label class="field">
              <span>显示名称（可选）</span>
              <input id="emptyCreateRepoName" type="text" placeholder="默认取目录名" />
            </label>
            <label class="field">
              <span>初始主分支</span>
              <input id="emptyCreateRepoBranch" type="text" value="main" />
            </label>
          </div>
          <label class="checkbox-inline" style="margin-top:4px;">
            <input id="emptyCreateInitCommit" type="checkbox" checked />
            <span>自动创建初始提交（支持立即创建 Git Worktree）</span>
          </label>
          <div class="action-bar" style="justify-content:flex-end;margin-top:12px;">
            <button type="submit" id="emptyCreateRepoBtn" class="btn btn-primary">新建并进入看板</button>
          </div>
        </form>
      </div>

      <div class="empty-workspace-card" style="margin-top:14px;">
        <div class="section-head" style="margin-bottom:8px;">
          <h3 style="margin:0;font-size:13px;">${svgIcon('bot', 15)}<span>逐用户默认执行环境与模型档位（Harness）</span></h3>
          <div class="card-meta">${adapterBadgesHtml || '<span class="text-muted">暂无适配器</span>'}</div>
        </div>
        <form id="emptyUserPrefForm" class="field-row" style="align-items:flex-end;">
          <label class="field" style="flex:1.2;">
            <span>默认执行环境</span>
            <select id="emptyPrefAdapter">${adapterOptionsHtml}</select>
          </label>
          <div class="field" style="flex:1.4;">
            <span>默认模型（可选，支持 Pro / Flash / Lite 档位）</span>
            <div id="emptyPrefModelHost"></div>
          </div>
          <button type="submit" class="btn btn-primary btn-sm">保存个人偏好</button>
        </form>
      </div>

      <div class="empty-workspace-card" style="margin-top:14px;">
        <div class="section-head" style="margin-bottom:6px;">
          <h3 style="margin:0;font-size:13px;">${svgIcon('zap', 15)}<span>无仓库工作流能力（Global / Builtin &amp; session_local）</span></h3>
          <div class="action-bar">
            <button type="button" id="emptyOpenSessionLocalBtn" class="btn btn-primary btn-sm">⚡ 轻量活跃流程 (session_local)</button>
            <button type="button" id="emptyOpenWorkflowLibBtn" class="btn btn-sm">打开流程库</button>
          </div>
        </div>
        <p class="text-muted" style="font-size:12px;margin:0;">无需关联 Git 仓库即可浏览与编辑全局/内置工作流模板，或启动并审批轻量级 session_local (wfl_*) 运行。</p>
      </div>
    </div>
  `;

  attachPathPicker(mainEl.querySelector<HTMLInputElement>('#emptyAddRepoPath'), transport, {
    title: '选择本地 Git 仓库目录',
    mode: 'directory',
    allowCreateFolder: false
  });
  attachPathPicker(mainEl.querySelector<HTMLInputElement>('#emptyCreateRepoPath'), transport, {
    title: '选择或新建仓库目录',
    mode: 'directory',
    allowCreateFolder: true
  });

  const addForm = mainEl.querySelector<HTMLFormElement>('#emptyAddRepoForm')!;
  addForm.onsubmit = (ev) => {
    ev.preventDefault();
    const btn = mainEl.querySelector<HTMLButtonElement>('#emptyAddRepoBtn')!;
    const path = (mainEl.querySelector<HTMLInputElement>('#emptyAddRepoPath')!).value.trim();
    const name = (mainEl.querySelector<HTMLInputElement>('#emptyAddRepoName')!).value.trim();
    const baseBranch = (mainEl.querySelector<HTMLInputElement>('#emptyAddRepoBranch')!).value.trim();
    const initializeGit = (mainEl.querySelector<HTMLInputElement>('#emptyAddInitGit')!).checked;
    if (!path) return;
    btn.disabled = true;
    btn.textContent = '添加中...';
    void transport.addOrCreateRepository({
      path,
      name: name || undefined,
      baseBranch: baseBranch || undefined,
      createDirectory: false,
      initializeGit,
      createInitialCommit: true,
      activate: true
    }).then(async (res) => {
      showToast(`已添加仓库：${res.repository.name}`);
      await callbacks.onRepositoryChanged();
    }).catch((err) => {
      showToast(`添加仓库失败：${(err as Error).message}`);
    }).finally(() => {
      btn.disabled = false;
      btn.textContent = '添加并进入看板';
    });
  };

  const createForm = mainEl.querySelector<HTMLFormElement>('#emptyCreateRepoForm')!;
  createForm.onsubmit = (ev) => {
    ev.preventDefault();
    const btn = mainEl.querySelector<HTMLButtonElement>('#emptyCreateRepoBtn')!;
    const path = (mainEl.querySelector<HTMLInputElement>('#emptyCreateRepoPath')!).value.trim();
    const name = (mainEl.querySelector<HTMLInputElement>('#emptyCreateRepoName')!).value.trim();
    const baseBranch = (mainEl.querySelector<HTMLInputElement>('#emptyCreateRepoBranch')!).value.trim() || 'main';
    const createInitialCommit = (mainEl.querySelector<HTMLInputElement>('#emptyCreateInitCommit')!).checked;
    if (!path) return;
    btn.disabled = true;
    btn.textContent = '创建中...';
    void transport.addOrCreateRepository({
      path,
      name: name || undefined,
      baseBranch,
      createDirectory: true,
      initializeGit: true,
      createInitialCommit,
      activate: true
    }).then(async (res) => {
      showToast(`已新建并切换到仓库：${res.repository.name}`);
      await callbacks.onRepositoryChanged();
    }).catch((err) => {
      showToast(`新建仓库失败：${(err as Error).message}`);
    }).finally(() => {
      btn.disabled = false;
      btn.textContent = '新建并进入看板';
    });
  };

  const prefForm = mainEl.querySelector<HTMLFormElement>('#emptyUserPrefForm')!;
  const emptyPrefAdapterEl = mainEl.querySelector<HTMLSelectElement>('#emptyPrefAdapter')!;
  const emptyPrefModelHost = mainEl.querySelector<HTMLElement>('#emptyPrefModelHost')!;
  const emptyModelSelector = mountModelSelector(emptyPrefModelHost, {
    transport,
    boardState,
    adapterName: emptyPrefAdapterEl.value,
    value: userCfg?.defaultModel || '',
    allowEmpty: true,
    emptyLabel: '（留空 / 按环境默认模型）',
    includeTierOptions: true,
    allowCustom: true
  });
  emptyPrefAdapterEl.onchange = () => {
    emptyModelSelector.setState({ adapterName: emptyPrefAdapterEl.value });
  };

  prefForm.onsubmit = (ev) => {
    ev.preventDefault();
    const defaultAdapter = emptyPrefAdapterEl.value;
    const defaultModel = emptyModelSelector.getValue();
    void transport.updateUserConfig({ defaultAdapter, defaultModel }).then(async () => {
      showToast('已保存逐用户默认执行环境配置');
      await callbacks.onUserConfigUpdated();
    }).catch((err) => {
      showToast(`保存失败：${(err as Error).message}`);
    });
  };

  mainEl.querySelector<HTMLButtonElement>('#emptyOpenSessionLocalBtn')?.addEventListener('click', () => {
    callbacks.onOpenSessionLocal?.();
  });
  mainEl.querySelector<HTMLButtonElement>('#emptyOpenWorkflowLibBtn')?.addEventListener('click', () => {
    callbacks.onOpenWorkflowLibrary?.();
  });
}

/**
 * 仓库管理与逐用户配置弹窗控制器。
 */
export function createRepoManagerModal(
  transport: BoardTransport,
  callbacks: RepoManagerCallbacks
) {
  const bodyEl = document.getElementById('repoManagerBody')!;
  const tabReposBtn = document.getElementById('repoMgrTabReposBtn')!;
  const tabUserBtn = document.getElementById('repoMgrTabUserBtn')!;

  let activeTab: 'repos' | 'user' = 'repos';
  let latestBoard: BoardPayload | null = null;
  let latestRepos: BoardRepositorySummary[] = [];
  let latestActiveId: string | null = null;
  let latestUserCfg: UserBoardConfigPayload | null = null;
  let mountedUserSelectors: ModelSelectorController[] = [];

  const cleanupMountedUserSelectors = () => {
    for (const sel of mountedUserSelectors) {
      sel.destroy();
    }
    mountedUserSelectors = [];
  };

  const close = () => {
    cleanupMountedUserSelectors();
    closeModal('repoManagerModal');
  };
  registerModal({
    id: 'repoManagerModal',
    onClose: close
  });
  document.getElementById('closeRepoManagerBtn')!.onclick = close;

  tabReposBtn.onclick = () => {
    activeTab = 'repos';
    try {
      render();
    } catch (err) {
      showToast(`渲染仓库配置面板失败：${(err as Error).message}`);
    }
  };
  tabUserBtn.onclick = () => {
    activeTab = 'user';
    try {
      render();
    } catch (err) {
      showToast(`渲染仓库配置面板失败：${(err as Error).message}`);
    }
  };

  async function loadLatest(boardState: BoardPayload | null): Promise<void> {
    latestBoard = boardState;
    try {
      const data = await transport.listRepositories();
      latestRepos = data.repositories || [];
      latestActiveId = data.activeRepositoryId || null;
      latestUserCfg = data.userConfig || boardState?.userConfig || null;
    } catch {
      latestRepos = boardState?.repositories || [];
      latestActiveId = boardState?.activeRepositoryId || null;
      latestUserCfg = boardState?.userConfig || null;
    }
    try {
      render();
    } catch (err) {
      showToast(`渲染仓库配置面板失败：${(err as Error).message}`);
    }
  }

  function render(): void {
    tabReposBtn.classList.toggle('active', activeTab === 'repos');
    tabUserBtn.classList.toggle('active', activeTab === 'user');
    if (activeTab === 'repos') {
      renderReposTab();
    } else {
      renderUserConfigTab();
    }
  }

  function renderReposTab(): void {
    cleanupMountedUserSelectors();
    const adapters = latestBoard?.adapters || [];
    const repoRows = latestRepos.length === 0
      ? '<div class="text-muted" style="padding:12px 0;">当前尚未登记任何 Git 仓库，请在下方添加已有目录或新建仓库。</div>'
      : latestRepos.map(repo => {
        const isActive = Boolean(latestActiveId && repo.id === latestActiveId);
        const repoConfiguredAdapter = repo.configuredDefaultAdapter || '';
        const repoAdapterOpts = [
          `<option value=""${!repoConfiguredAdapter ? ' selected' : ''}>跟随用户默认${latestUserCfg?.effectiveDefaultAdapter ? `（${esc(latestUserCfg.effectiveDefaultAdapter)}）` : ''}</option>`,
          ...adapters.map(a => {
            const label = a.displayName || a.name;
            return `<option value="${esc(a.name)}"${repoConfiguredAdapter.toLowerCase() === a.name.toLowerCase() ? ' selected' : ''}>${esc(label)}（${a.isAvailable ? '就绪' : '未连'}）</option>`;
          })
        ].join('');
        const hasRepoModelOverride = Boolean(repo.configuredDefaultAdapter || repo.configuredDefaultModel);
        const effAdapterLabel = repo.effectiveDefaultAdapter || latestUserCfg?.effectiveDefaultAdapter || '-';
        const effModelLabel = repo.effectiveDefaultModel || latestUserCfg?.effectiveDefaultModel || '-';
        return `
          <div class="repo-mgr-row ${isActive ? 'is-active' : ''}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${esc(repo.name)}</strong>
                <span class="tag">${esc(repo.baseBranch || 'main')}</span>
                ${renderVcsTag(repo.vcsKind)}
                ${renderIsolationTag(repo)}
                ${hasRepoModelOverride ? `<span class="tag tag-plan" title="仓库级模型覆写：${esc(effAdapterLabel)} / ${esc(effModelLabel)}">仓级模型</span>` : ''}
                ${isActive ? '<span class="tag tag-hash">当前活跃</span>' : ''}
                ${!repo.exists ? '<span class="tag tag-warn">目录不存在</span>' : ''}
                ${repo.loadError ? `<span class="tag tag-warn" title="${esc(repo.loadError)}">异常</span>` : ''}
                <span class="text-muted" style="font-size:11px;">活跃 ${repo.activeTaskCount} · 运行 ${repo.runningTaskCount}</span>
              </div>
              <div class="text-muted mono" style="font-size:11px;margin-top:3px;word-break:break-all;">代码目录：${esc(repo.path)}</div>
              <div class="text-muted mono" style="font-size:10.5px;margin-top:2px;word-break:break-all;">隔离数据：${esc(repo.dataDirectory)}</div>
              <div class="field-row" style="margin-top:8px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>仓库默认执行环境</span>
                  <select data-mgr-default-adapter="${esc(repo.id)}">${repoAdapterOpts}</select>
                </label>
                <div class="field" style="flex:1.45;min-width:190px;font-size:11.5px;">
                  <span>仓库默认模型（可选，支持 Pro / Flash / Lite）</span>
                  <div data-mgr-default-model-host="${esc(repo.id)}"></div>
                </div>
                <div class="action-bar" style="flex-shrink:0;padding-bottom:1px;">
                  <button type="button" class="btn btn-sm" data-mgr-save-model="${esc(repo.id)}" title="保存此仓库默认模型并自动同步未开始工单">保存模型</button>
                  ${hasRepoModelOverride ? `<button type="button" class="btn btn-ghost btn-sm" data-mgr-reset-model="${esc(repo.id)}" title="清除仓库级模型覆写，恢复跟随用户默认">恢复默认</button>` : ''}
                </div>
              </div>
              <div class="text-muted" style="font-size:10.5px;margin-top:2px;">当前生效默认：<code>${esc(effAdapterLabel)}</code> / <code>${esc(effModelLabel)}</code>（修改后将自动同步本仓使用默认项的未开始工单）</div>
              <label class="checkbox-inline" style="margin-top:6px;font-size:11.5px;">
                <input type="checkbox" data-mgr-wt-toggle="${esc(repo.id)}" ${repo.requireWalkthroughByDefault ? 'checked' : ''} />
                <span>强制要求 Walkthrough（关闭工单前必交总结文档，默认关闭）</span>
              </label>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-audit-toggle="${esc(repo.id)}" ${repo.requireParentAuditRound !== false ? 'checked' : ''} />
                <span>父单收尾前启用独立审计轮次（须派独立子代理循环审查完整改动、清理技术债与程序边界直到共识，默认开启）</span>
              </label>
              <div class="field-row" style="margin-top:6px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>最低审阅策略（ReviewPolicy）</span>
                  <select data-mgr-review-policy="${esc(repo.id)}">
                    <option value="Agent"${(repo.reviewPolicy || 'Agent') === 'Agent' ? ' selected' : ''}>Agent（仅需 AI 审阅 · 默认）</option>
                    <option value="None"${repo.reviewPolicy === 'None' ? ' selected' : ''}>None（无需审阅）</option>
                    <option value="RequiredHuman"${repo.reviewPolicy === 'RequiredHuman' ? ' selected' : ''}>RequiredHuman（必须人工审阅）</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:150px;font-size:11.5px;">
                  <span>范围校验模式</span>
                  <select data-mgr-scope-mode="${esc(repo.id)}">
                    <option value="EnforceWhenDeclared"${(repo.scopeEnforcement || 'EnforceWhenDeclared') === 'EnforceWhenDeclared' ? ' selected' : ''}>EnforceWhenDeclared（声明即强制 · 默认）</option>
                    <option value="RequireScope"${repo.scopeEnforcement === 'RequireScope' ? ' selected' : ''}>RequireScope（全员必须声明范围）</option>
                    <option value="WarnOnly"${repo.scopeEnforcement === 'WarnOnly' ? ' selected' : ''}>WarnOnly（仅警告不阻断）</option>
                    <option value="Off"${repo.scopeEnforcement === 'Off' ? ' selected' : ''}>Off（关闭范围校验）</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:155px;font-size:11.5px;">
                  <span>工作区隔离策略</span>
                  <select data-mgr-isolation-mode="${esc(repo.id)}">
                    <option value="Auto"${(repo.workspaceIsolationMode || 'Auto') === 'Auto' ? ' selected' : ''}>Auto（按体积自动选择 · 默认）</option>
                    <option value="Isolated"${repo.workspaceIsolationMode === 'Isolated' ? ' selected' : ''}>Isolated（强制完整隔离）</option>
                    <option value="InPlaceBackup"${repo.workspaceIsolationMode === 'InPlaceBackup' ? ' selected' : ''}>InPlaceBackup（原地备份 · 串行）</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:170px;font-size:11.5px;">
                  <span>工作流草稿审批策略</span>
                  <select data-mgr-draft-approval-policy="${esc(repo.id)}">
                    <option value="AutoPromote"${(repo.workflowDraftApprovalPolicy || 'AutoPromote') === 'AutoPromote' ? ' selected' : ''}>AutoPromote（默认自动批准并晋升）</option>
                    <option value="AutoApproveTrial"${repo.workflowDraftApprovalPolicy === 'AutoApproveTrial' ? ' selected' : ''}>AutoApproveTrial（自动放行试用 · 人工晋升）</option>
                    <option value="RequireManualApproval"${repo.workflowDraftApprovalPolicy === 'RequireManualApproval' ? ' selected' : ''}>RequireManualApproval（严格人工审批）</option>
                  </select>
                </label>
              </div>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-self-expand="${esc(repo.id)}" ${repo.allowAgentSelfExpandScope ? 'checked' : ''} />
                <span>允许子代理/MCP 自批扩范围（AllowAgentSelfExpandScope，默认关闭）</span>
              </label>
              <div style="display:flex;gap:6px;align-items:end;margin-top:6px;">
                <label class="field" style="flex:1;font-size:11.5px;">
                  <span>默认允许修改范围（defaultAllowedScopes，留空即不限制；目录请带 /** 或末尾 /）</span>
                  <input type="text" class="mono" data-mgr-scopes-input="${esc(repo.id)}" value="${esc((repo.defaultAllowedScopes || []).join(', '))}" placeholder="留空不设限制；例如 Src/**, Docs/, docs/*.md（逗号分隔）" />
                </label>
                <button type="button" class="btn btn-sm" data-mgr-save-scopes="${esc(repo.id)}">保存范围</button>
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;align-items:center;">
              ${isActive ? '' : `<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${esc(repo.id)}">切换</button>`}
              <button type="button" class="btn btn-sm btn-danger" data-mgr-remove="${esc(repo.id)}" data-mgr-name="${esc(repo.name)}">移除</button>
            </div>
          </div>
        `;
      }).join('');

    bodyEl.innerHTML = `
      <div class="stack-sm">
        <div class="section-head">
          <h3 style="margin:0;font-size:13px;">已登记仓库列表（各仓库数据库、附件与 Worktree 严格隔离）</h3>
          <span class="text-muted">${latestRepos.length} 个仓库</span>
        </div>
        <div class="repo-mgr-list">${repoRows}</div>
        <hr style="border:none;border-top:1px solid var(--border-subtle);margin:8px 0;" />
        <form id="mgrAddRepoForm" class="stack-sm">
          <h3 style="margin:0;font-size:13px;">添加已有仓库 / 新建本地 Git 仓库</h3>
          <div class="field-row">
            <label class="field" style="flex:2;">
              <span>本地仓库目录路径 *</span>
              <input id="mgrRepoPath" type="text" required placeholder="例如：C:\\Projects\\another-repo" />
            </label>
            <label class="field" style="flex:1;">
              <span>显示名称（可选）</span>
              <input id="mgrRepoName" type="text" placeholder="默认取目录名" />
            </label>
            <label class="field" style="flex:0.8;">
              <span>主分支（可选）</span>
              <input id="mgrRepoBranch" type="text" placeholder="自动检测 / main" />
            </label>
            <label class="field" style="flex:0.9;">
              <span>VCS 模式</span>
              <select id="mgrVcsKind">
                <option value="Auto" selected>自动识别 (Auto)</option>
                <option value="Git">Git (Worktree)</option>
                <option value="Svn">SVN (工作副本)</option>
                <option value="Directory">Directory (纯目录)</option>
              </select>
            </label>
            <label class="field" style="flex:1;">
              <span>工作区隔离策略</span>
              <select id="mgrIsolationMode">
                <option value="Auto" selected>按体积自动 (Auto)</option>
                <option value="Isolated">强制完整隔离 (Isolated)</option>
                <option value="InPlaceBackup">原地备份 (InPlaceBackup)</option>
              </select>
            </label>
          </div>
          <div style="display:flex;gap:14px;flex-wrap:wrap;">
            <label class="checkbox-inline">
              <input id="mgrCreateDir" type="checkbox" />
              <span>目录不存在时自动新建目录并 git init</span>
            </label>
            <label class="checkbox-inline">
              <input id="mgrInitGit" type="checkbox" />
              <span>非 Git 目录时自动初始化</span>
            </label>
            <label class="checkbox-inline">
              <input id="mgrInitCommit" type="checkbox" checked />
              <span>空仓自动创建初始提交</span>
            </label>
          </div>
          <div class="action-bar" style="justify-content:flex-end;">
            <button type="submit" id="mgrAddRepoSubmitBtn" class="btn btn-primary btn-sm">+ 登记并切换</button>
          </div>
        </form>
      </div>
    `;

    // 绑定各仓库的仓库级默认模型选择器
    for (const repo of latestRepos) {
      const adapterSel = bodyEl.querySelector<HTMLSelectElement>(`[data-mgr-default-adapter="${CSS.escape(repo.id)}"]`);
      const modelHost = bodyEl.querySelector<HTMLElement>(`[data-mgr-default-model-host="${CSS.escape(repo.id)}"]`);
      const saveModelBtn = bodyEl.querySelector<HTMLButtonElement>(`[data-mgr-save-model="${CSS.escape(repo.id)}"]`);
      const resetModelBtn = bodyEl.querySelector<HTMLButtonElement>(`[data-mgr-reset-model="${CSS.escape(repo.id)}"]`);
      if (!adapterSel || !modelHost || !saveModelBtn) continue;

      const repoModelSel = mountModelSelector(modelHost, {
        transport,
        boardState: latestBoard,
        adapterName: adapterSel.value || 'auto',
        value: repo.configuredDefaultModel || '',
        allowEmpty: true,
        emptyLabel: '（跟随用户默认）',
        includeTierOptions: true,
        allowCustom: true
      });
      mountedUserSelectors.push(repoModelSel);

      adapterSel.onchange = () => {
        repoModelSel.setState({ adapterName: adapterSel.value || 'auto' });
      };

      saveModelBtn.onclick = () => {
        saveModelBtn.disabled = true;
        saveModelBtn.textContent = '保存中...';
        void transport.updateRepositorySettings(repo.id, {
          defaultAdapter: adapterSel.value,
          defaultModel: repoModelSel.getValue()
        }).then(async (res) => {
          latestRepos = res.repositories || latestRepos;
          const synced = res.syncedTaskCount ?? 0;
          const syncedHint = synced > 0 ? `（已同步更新 ${synced} 个未开始工单）` : '';
          showToast(`已保存「${res.repository.name}」默认模型配置${syncedHint}`);
          await callbacks.onUserConfigUpdated();
          renderReposTab();
        }).catch(err => {
          showToast(`保存仓库模型配置失败：${(err as Error).message}`);
        }).finally(() => {
          saveModelBtn.disabled = false;
          saveModelBtn.textContent = '保存模型';
        });
      };

      if (resetModelBtn) {
        resetModelBtn.onclick = () => {
          resetModelBtn.disabled = true;
          void transport.updateRepositorySettings(repo.id, {
            defaultAdapter: '',
            defaultModel: ''
          }).then(async (res) => {
            latestRepos = res.repositories || latestRepos;
            const synced = res.syncedTaskCount ?? 0;
            const syncedHint = synced > 0 ? `（已同步更新 ${synced} 个未开始工单）` : '';
            showToast(`已恢复「${res.repository.name}」跟随用户默认模型${syncedHint}`);
            await callbacks.onUserConfigUpdated();
            renderReposTab();
          }).catch(err => {
            showToast(`恢复默认失败：${(err as Error).message}`);
          }).finally(() => {
            resetModelBtn.disabled = false;
          });
        };
      }
    }

    bodyEl.querySelectorAll<HTMLInputElement>('[data-mgr-wt-toggle]').forEach(cb => {
      cb.onchange = () => {
        const repoId = cb.dataset.mgrWtToggle || '';
        if (!repoId) return;
        const enabled = cb.checked;
        cb.disabled = true;
        void transport.updateRepositorySettings(repoId, { requireWalkthrough: enabled }).then(async (res) => {
          latestRepos = res.repositories || latestRepos;
          showToast(`已为仓库「${res.repository.name}」${enabled ? '开启' : '关闭'}默认 Walkthrough 要求`);
          await callbacks.onUserConfigUpdated();
        }).catch(err => {
          cb.checked = !enabled;
          showToast(`更新仓库 Walkthrough 开关失败：${(err as Error).message}`);
        }).finally(() => {
          cb.disabled = false;
        });
      };
    });

    bodyEl.querySelectorAll<HTMLInputElement>('[data-mgr-audit-toggle]').forEach(cb => {
      cb.onchange = () => {
        const repoId = cb.dataset.mgrAuditToggle || '';
        if (!repoId) return;
        const enabled = cb.checked;
        cb.disabled = true;
        void transport.updateRepositorySettings(repoId, { requireParentAuditRound: enabled }).then(async (res) => {
          latestRepos = res.repositories || latestRepos;
          showToast(`已为仓库「${res.repository.name}」${enabled ? '开启' : '关闭'}父单收尾前独立审计轮次`);
          await callbacks.onUserConfigUpdated();
        }).catch(err => {
          cb.checked = !enabled;
          showToast(`更新父单独立审计开关失败：${(err as Error).message}`);
        }).finally(() => {
          cb.disabled = false;
        });
      };
    });

    bodyEl.querySelectorAll<HTMLSelectElement>('[data-mgr-review-policy]').forEach(sel => {
      const repoId = sel.dataset.mgrReviewPolicy || '';
      const initialVal = sel.value as ReviewPolicy;
      sel.dataset.prev = initialVal;
      sel.onchange = () => {
        if (!repoId) return;
        const nextVal = sel.value as ReviewPolicy;
        const prevVal = (sel.dataset.prev || 'Agent') as ReviewPolicy;
        sel.disabled = true;
        void transport.updateRepositorySettings(repoId, { reviewPolicy: nextVal }).then(async (res) => {
          latestRepos = res.repositories || latestRepos;
          sel.dataset.prev = nextVal;
          showToast(`已将「${res.repository.name}」最低审阅策略设为 ${nextVal}`);
          await callbacks.onUserConfigUpdated();
        }).catch(err => {
          sel.value = prevVal;
          showToast(`更新审阅策略失败：${(err as Error).message}`);
        }).finally(() => {
          sel.disabled = false;
        });
      };
    });

    bodyEl.querySelectorAll<HTMLSelectElement>('[data-mgr-scope-mode]').forEach(sel => {
      const repoId = sel.dataset.mgrScopeMode || '';
      const initialVal = sel.value as ScopeEnforcementMode;
      sel.dataset.prev = initialVal;
      sel.onchange = () => {
        if (!repoId) return;
        const nextVal = sel.value as ScopeEnforcementMode;
        const prevVal = (sel.dataset.prev || 'EnforceWhenDeclared') as ScopeEnforcementMode;
        sel.disabled = true;
        void transport.updateRepositorySettings(repoId, { scopeEnforcement: nextVal }).then(async (res) => {
          latestRepos = res.repositories || latestRepos;
          sel.dataset.prev = nextVal;
          showToast(`已将「${res.repository.name}」范围校验模式设为 ${nextVal}`);
          await callbacks.onUserConfigUpdated();
        }).catch(err => {
          sel.value = prevVal;
          showToast(`更新范围校验模式失败：${(err as Error).message}`);
        }).finally(() => {
          sel.disabled = false;
        });
      };
    });

    bodyEl.querySelectorAll<HTMLSelectElement>('[data-mgr-isolation-mode]').forEach(sel => {
      const repoId = sel.dataset.mgrIsolationMode || '';
      const initialVal = sel.value as WorkspaceIsolationMode;
      sel.dataset.prev = initialVal;
      sel.onchange = () => {
        if (!repoId) return;
        const nextVal = sel.value as WorkspaceIsolationMode;
        const prevVal = (sel.dataset.prev || 'Auto') as WorkspaceIsolationMode;
        sel.disabled = true;
        void transport.updateRepositorySettings(repoId, { workspaceIsolationMode: nextVal }).then(async (res) => {
          latestRepos = res.repositories || latestRepos;
          sel.dataset.prev = nextVal;
          showToast(`已将「${res.repository.name}」隔离策略设为 ${nextVal}`);
          await callbacks.onUserConfigUpdated();
          await loadLatest(latestBoard);
        }).catch(err => {
          sel.value = prevVal;
          showToast(`更新隔离策略失败：${(err as Error).message}`);
        }).finally(() => {
          sel.disabled = false;
        });
      };
    });

    bodyEl.querySelectorAll<HTMLSelectElement>('[data-mgr-draft-approval-policy]').forEach(sel => {
      const repoId = sel.dataset.mgrDraftApprovalPolicy || '';
      const initialVal = sel.value;
      sel.dataset.prev = initialVal;
      sel.onchange = () => {
        if (!repoId) return;
        const nextVal = sel.value;
        const prevVal = sel.dataset.prev || 'AutoPromote';
        sel.disabled = true;
        void transport.updateRepositorySettings(repoId, { workflowDraftApprovalPolicy: nextVal }).then(async (res) => {
          latestRepos = res.repositories || latestRepos;
          sel.dataset.prev = nextVal;
          showToast(`已将「${res.repository.name}」工作流草稿审批策略设为 ${nextVal}`);
          await callbacks.onUserConfigUpdated();
        }).catch(err => {
          sel.value = prevVal;
          showToast(`更新工作流草稿审批策略失败：${(err as Error).message}`);
        }).finally(() => {
          sel.disabled = false;
        });
      };
    });

    bodyEl.querySelectorAll<HTMLInputElement>('[data-mgr-self-expand]').forEach(cb => {
      cb.onchange = () => {
        const repoId = cb.dataset.mgrSelfExpand || '';
        if (!repoId) return;
        const enabled = cb.checked;
        cb.disabled = true;
        void transport.updateRepositorySettings(repoId, { allowAgentSelfExpandScope: enabled }).then(async (res) => {
          latestRepos = res.repositories || latestRepos;
          showToast(`已为「${res.repository.name}」${enabled ? '允许' : '禁止'}代理自批扩范围`);
          await callbacks.onUserConfigUpdated();
        }).catch(err => {
          cb.checked = !enabled;
          showToast(`更新自批扩范围开关失败：${(err as Error).message}`);
        }).finally(() => {
          cb.disabled = false;
        });
      };
    });

    bodyEl.querySelectorAll<HTMLButtonElement>('[data-mgr-save-scopes]').forEach(btn => {
      const repoId = btn.dataset.mgrSaveScopes || '';
      const input = bodyEl.querySelector<HTMLInputElement>(`[data-mgr-scopes-input="${CSS.escape(repoId)}"]`);
      const saveScopes = () => {
        if (!repoId || !input) return;
        const scopes = parseScopePatterns(input.value);
        btn.disabled = true;
        btn.textContent = '保存中...';
        void transport.updateRepositorySettings(repoId, { defaultAllowedScopes: scopes }).then(async (res) => {
          latestRepos = res.repositories || latestRepos;
          const saved = res.repository.defaultAllowedScopes || [];
          input.value = saved.join(', ');
          showToast(saved.length > 0
            ? `已保存「${res.repository.name}」默认允许范围（${saved.length} 条）`
            : `已清空「${res.repository.name}」默认修改范围限制`);
          await callbacks.onUserConfigUpdated();
        }).catch(err => {
          showToast(`保存默认范围失败：${(err as Error).message}`);
        }).finally(() => {
          btn.disabled = false;
          btn.textContent = '保存范围';
        });
      };
      btn.onclick = saveScopes;
      if (input) {
        input.onkeydown = (ev) => {
          if (ev.key === 'Enter') {
            ev.preventDefault();
            saveScopes();
          }
        };
      }
    });

    bodyEl.querySelectorAll<HTMLButtonElement>('[data-mgr-switch]').forEach(btn => {
      btn.onclick = () => {
        const repoId = btn.dataset.mgrSwitch || '';
        if (!repoId) return;
        btn.disabled = true;
        void transport.switchRepository(repoId).then(async (res) => {
          showToast(`已切换仓库：${res.repository.name}`);
          close();
          await callbacks.onRepositoryChanged();
        }).catch(err => {
          showToast(`切换失败：${(err as Error).message}`);
          btn.disabled = false;
        });
      };
    });

    bodyEl.querySelectorAll<HTMLButtonElement>('[data-mgr-remove]').forEach(btn => {
      btn.onclick = () => {
        const repoId = btn.dataset.mgrRemove || '';
        const name = btn.dataset.mgrName || repoId;
        if (!repoId) return;
        void (async () => {
          const ok = await confirmAction(
            `确定将仓库「${name}」从 AgentBoard 看板列表中移除吗？（不会删除磁盘上的代码目录和历史数据库，后续可随时重新添加）`,
            '移除仓库登记',
            '确认移除',
            true
          );
          if (!ok) return;
          try {
            await transport.removeRepository(repoId, false);
            showToast(`已移除仓库登记：${name}`);
            await callbacks.onRepositoryChanged();
            await loadLatest(latestBoard);
          } catch (err) {
            const msg = (err as Error).message;
            if (msg.includes('force=true')) {
              try {
                const forceOk = await confirmAction(`${msg}\n\n是否强制从看板列表移除？`, '强制移除仓库', '强制移除', true);
                if (!forceOk) return;
                await transport.removeRepository(repoId, true);
                showToast(`已强制移除仓库登记：${name}`);
                await callbacks.onRepositoryChanged();
                await loadLatest(latestBoard);
              } catch (forceErr) {
                showToast(`强制移除失败：${(forceErr as Error).message}`);
              }
            } else {
              showToast(`移除失败：${msg}`);
            }
          }
        })();
      };
    });

    const mgrPathInput = bodyEl.querySelector<HTMLInputElement>('#mgrRepoPath');
    attachPathPicker(mgrPathInput, transport, {
      title: '选择或新建仓库目录',
      mode: 'directory',
      allowCreateFolder: true
    });

    const form = bodyEl.querySelector<HTMLFormElement>('#mgrAddRepoForm')!;
    form.onsubmit = (ev) => {
      ev.preventDefault();
      const submitBtn = bodyEl.querySelector<HTMLButtonElement>('#mgrAddRepoSubmitBtn')!;
      const path = (bodyEl.querySelector<HTMLInputElement>('#mgrRepoPath')!).value.trim();
      const name = (bodyEl.querySelector<HTMLInputElement>('#mgrRepoName')!).value.trim();
      const baseBranch = (bodyEl.querySelector<HTMLInputElement>('#mgrRepoBranch')!).value.trim();
      const vcsKind = ((bodyEl.querySelector<HTMLSelectElement>('#mgrVcsKind')?.value || 'Auto') as VcsKind);
      const workspaceIsolationMode = ((bodyEl.querySelector<HTMLSelectElement>('#mgrIsolationMode')?.value || 'Auto') as WorkspaceIsolationMode);
      const createDirectory = (bodyEl.querySelector<HTMLInputElement>('#mgrCreateDir')!).checked;
      const initializeGit = (bodyEl.querySelector<HTMLInputElement>('#mgrInitGit')!).checked || (createDirectory && (vcsKind === 'Auto' || vcsKind === 'Git'));
      const createInitialCommit = (bodyEl.querySelector<HTMLInputElement>('#mgrInitCommit')!).checked;
      if (!path) return;

      submitBtn.disabled = true;
      submitBtn.textContent = '处理中...';
      void transport.addOrCreateRepository({
        path,
        name: name || undefined,
        baseBranch: baseBranch || undefined,
        vcsKind,
        workspaceIsolationMode,
        createDirectory,
        initializeGit,
        createInitialCommit,
        activate: true
      }).then(async (res) => {
        showToast(`已登记并切换到仓库：${res.repository.name}`);
        close();
        await callbacks.onRepositoryChanged();
      }).catch(err => {
        showToast(`登记仓库失败：${(err as Error).message}`);
      }).finally(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = '+ 登记并切换';
      });
    };
  }

  function renderUserConfigTab(): void {
    cleanupMountedUserSelectors();
    const cfg = latestUserCfg;
    const adapters = latestBoard?.adapters || [];
    const currentDefault = cfg?.defaultAdapter || 'auto';
    const effective = cfg?.effectiveDefaultAdapter || latestBoard?.config?.defaultAdapter || '';

    const optionsHtml = [
      `<option value="auto"${currentDefault === 'auto' ? ' selected' : ''}>自动选择可用运行环境${effective ? `（当前生效：${esc(effective)}）` : ''}</option>`,
      ...adapters.map(a => {
        const label = a.displayName || a.name;
        return `<option value="${esc(a.name)}"${currentDefault === a.name ? ' selected' : ''}>${esc(label)}（${a.isAvailable ? '就绪' : '未连'}）</option>`;
      })
    ].join('');

    const buildTierAdapterOptions = (selectedAdapter: string) => [
      `<option value=""${!selectedAdapter || selectedAdapter === 'auto' ? ' selected' : ''}>跟随默认执行环境${effective ? `（${esc(effective)}）` : ''}</option>`,
      ...adapters.map(a => {
        const label = a.displayName || a.name;
        return `<option value="${esc(a.name)}"${selectedAdapter.toLowerCase() === a.name.toLowerCase() ? ' selected' : ''}>${esc(label)}（${a.isAvailable ? '就绪' : '未连'}）</option>`;
      })
    ].join('');

    const tierCardsHtml = MODEL_TIERS.map((meta) => {
      const savedTier = cfg?.modelTiers?.[meta.key];
      const tierAdapter = savedTier?.adapterName || '';
      return `
        <div class="tier-config-card">
          <div class="tier-config-head">
            <div class="tier-config-title">
              <span class="ms-tier-tag ${meta.badgeClass}">${esc(meta.label.toUpperCase())}</span>
              <strong>${esc(meta.label)} 档位</strong>
              <span class="text-muted" style="font-size:11px;">${esc(meta.shortDesc)}</span>
            </div>
            <button type="button" class="btn btn-xs" data-clear-tier="${meta.key}" title="清空该档位自定义配置">重置</button>
          </div>
          <div class="field-row" style="margin-top:6px;">
            <label class="field" style="flex:1;">
              <span>实际运行环境（Harness）</span>
              <select id="ucTierAdapter_${meta.key}">${buildTierAdapterOptions(tierAdapter)}</select>
            </label>
            <div class="field" style="flex:1.45;">
              <span>实际模型</span>
              <div id="ucTierModelHost_${meta.key}"></div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    bodyEl.innerHTML = `
      <form id="userConfigForm" class="stack-sm">
        <div class="info-callout" style="font-size:12px;">
          <div><strong>逐用户本地配置（不进入 Git 仓库）</strong></div>
          <div class="text-muted mono" style="font-size:11px;margin-top:4px;word-break:break-all;">配置目录：${esc(cfg?.userHomeDirectory || '~/.agentboard')}</div>
          <div class="text-muted mono" style="font-size:11px;word-break:break-all;">配置文件：${esc(cfg?.configFilePath || '~/.agentboard/user-config.json')}</div>
        </div>

        <div class="tier-config-section">
          <div class="section-head" style="margin-bottom:6px;">
            <h3 style="margin:0;font-size:13px;">${svgIcon('bot', 14)}<span>用户级模型档位映射（Pro / Flash / Lite）</span></h3>
          </div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            为 Pro / Flash / Lite 分别绑定实际的运行环境（Harness）与模型。工单、标签、定时任务或 Agent 拆单使用对应档位时会自动路由至此配置。
          </div>
          <div class="stack-sm">${tierCardsHtml}</div>
        </div>

        <div class="field-row">
          <label class="field" style="flex:1;">
            <span>默认执行环境（Harness）</span>
            <select id="ucDefaultAdapter">${optionsHtml}</select>
          </label>
          <div class="field" style="flex:1.45;">
            <span>默认模型（可选，支持选 Pro / Flash / Lite）</span>
            <div id="ucDefaultModelHost"></div>
          </div>
        </div>
        <span class="text-muted" style="font-size:11px;margin-top:-4px;">仅对未在项目 .agentboard.json 中写死 defaultAdapter 的仓库生效；选「自动」会优先选用本机已连接/可用的 Harness。</span>

        <label class="field">
          <span>默认 Worktree 根目录（可选）</span>
          <input id="ucDefaultWorktreeRoot" type="text" value="${esc(cfg?.defaultWorktreeRoot || '')}" placeholder="留空按项目默认 ../.agentboard-worktrees" />
        </label>
        <div class="field-row">
          <label class="field">
            <span>默认监听主机（重启服务生效）</span>
            <input id="ucServerHost" type="text" value="${esc(cfg?.serverHost || '127.0.0.1')}" />
          </label>
          <label class="field">
            <span>默认监听端口（重启服务生效）</span>
            <input id="ucServerPort" type="number" min="1024" max="65535" value="${cfg?.serverPort || 18490}" />
          </label>
        </div>
        <label class="field">
          <span>自定义更新源 URL（可选，预编译包模式生效）</span>
          <input id="ucUpdateFeedUrl" type="text" class="mono" value="${esc(cfg?.updateFeedUrl || '')}" placeholder="留空默认使用 GitHub Releases，可填自定义 manifest.json 或镜像前缀" />
          <span class="text-muted mono" style="font-size:11px;word-break:break-all;">当前实际生效地址：${esc(cfg?.effectiveUpdateFeedUrl || '默认 GitHub Releases')}</span>
        </label>
        <div class="field" style="margin-top:4px;">
          <span>桌面系统通知（本机偏好）</span>
          <label class="checkbox-inline" style="margin-top:4px;font-size:12px;color:var(--text);">
            <input id="ucNotifyHumanAction" type="checkbox" ${cfg?.notifyOnHumanActionReady !== false ? 'checked' : ''} />
            <span>当【人工参与】工单前置完成、进入待人工处理状态时发送系统桌面通知（默认开启）</span>
          </label>
        </div>
        <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
          <button type="submit" id="ucSaveBtn" class="btn btn-primary btn-sm">保存用户配置</button>
        </div>
      </form>
    `;

    const defaultAdapterSelect = bodyEl.querySelector<HTMLSelectElement>('#ucDefaultAdapter')!;
    const defaultModelSelector = mountModelSelector(
      bodyEl.querySelector<HTMLElement>('#ucDefaultModelHost')!,
      {
        transport,
        boardState: latestBoard,
        adapterName: defaultAdapterSelect.value,
        value: cfg?.defaultModel || '',
        allowEmpty: true,
        emptyLabel: '（留空 / 使用各环境默认模型）',
        includeTierOptions: true,
        allowCustom: true
      }
    );
    mountedUserSelectors.push(defaultModelSelector);

    const tierControls: Record<ModelTierKey, { adapterSelect: HTMLSelectElement; modelSelector: ModelSelectorController }> = {} as Record<ModelTierKey, { adapterSelect: HTMLSelectElement; modelSelector: ModelSelectorController }>;

    for (const meta of MODEL_TIERS) {
      const adapterSelect = bodyEl.querySelector<HTMLSelectElement>(`#ucTierAdapter_${meta.key}`)!;
      const modelHost = bodyEl.querySelector<HTMLElement>(`#ucTierModelHost_${meta.key}`)!;
      const savedTier = cfg?.modelTiers?.[meta.key];
      const effectiveAdapterForRow = adapterSelect.value || defaultAdapterSelect.value || 'auto';

      const selector = mountModelSelector(modelHost, {
        transport,
        boardState: latestBoard,
        adapterName: effectiveAdapterForRow,
        value: savedTier?.model || '',
        allowEmpty: true,
        emptyLabel: `（留空 / 跟随 ${meta.label} 环境默认）`,
        includeTierOptions: false,
        allowCustom: true
      });
      mountedUserSelectors.push(selector);
      tierControls[meta.key] = { adapterSelect, modelSelector: selector };

      adapterSelect.onchange = () => {
        const nextAdapter = adapterSelect.value || defaultAdapterSelect.value || 'auto';
        const resolvedName = nextAdapter === 'auto'
          ? (cfg?.effectiveDefaultAdapter || latestBoard?.config?.defaultAdapter || '')
          : nextAdapter;
        const nextModels = latestBoard?.modelsByAdapter?.[resolvedName] || [];
        const currentModel = selector.getValue();
        const stillValid = !currentModel || nextModels.some(m => m.modelId.toLowerCase() === currentModel.toLowerCase());
        selector.setState({
          adapterName: nextAdapter,
          value: stillValid ? currentModel : (nextModels[0]?.modelId || '')
        });
      };

      const clearBtn = bodyEl.querySelector<HTMLButtonElement>(`[data-clear-tier="${meta.key}"]`);
      if (clearBtn) {
        clearBtn.onclick = () => {
          adapterSelect.value = '';
          selector.setState({
            adapterName: defaultAdapterSelect.value || 'auto',
            value: ''
          });
        };
      }
    }

    defaultAdapterSelect.onchange = () => {
      defaultModelSelector.setState({ adapterName: defaultAdapterSelect.value });
      for (const meta of MODEL_TIERS) {
        const ctrl = tierControls[meta.key];
        if (!ctrl.adapterSelect.value) {
          ctrl.modelSelector.setState({ adapterName: defaultAdapterSelect.value || 'auto' });
        }
      }
    };

    const wtInput = bodyEl.querySelector<HTMLInputElement>('#ucDefaultWorktreeRoot');
    attachPathPicker(wtInput, transport, {
      title: '选择默认 Worktree 根目录',
      mode: 'directory',
      allowCreateFolder: true
    });

    const form = bodyEl.querySelector<HTMLFormElement>('#userConfigForm')!;
    form.onsubmit = (ev) => {
      ev.preventDefault();
      const saveBtn = bodyEl.querySelector<HTMLButtonElement>('#ucSaveBtn')!;
      const defaultAdapter = defaultAdapterSelect.value;
      const defaultModel = defaultModelSelector.getValue();
      const defaultWorktreeRoot = (bodyEl.querySelector<HTMLInputElement>('#ucDefaultWorktreeRoot')!).value.trim();
      const serverHost = (bodyEl.querySelector<HTMLInputElement>('#ucServerHost')!).value.trim();
      const serverPort = Number((bodyEl.querySelector<HTMLInputElement>('#ucServerPort')!).value) || 18490;
      const rawFeedUrl = (bodyEl.querySelector<HTMLInputElement>('#ucUpdateFeedUrl')!).value;
      const notifyOnHumanActionReady = (bodyEl.querySelector<HTMLInputElement>('#ucNotifyHumanAction')!).checked;

      const modelTiers: Record<ModelTierKey, UserModelTierConfig> = {
        pro: {
          adapterName: tierControls.pro.adapterSelect.value,
          model: tierControls.pro.modelSelector.getValue()
        },
        flash: {
          adapterName: tierControls.flash.adapterSelect.value,
          model: tierControls.flash.modelSelector.getValue()
        },
        lite: {
          adapterName: tierControls.lite.adapterSelect.value,
          model: tierControls.lite.modelSelector.getValue()
        }
      };

      saveBtn.disabled = true;
      void transport.updateUserConfig({
        defaultAdapter,
        defaultModel,
        modelTiers,
        defaultWorktreeRoot,
        serverHost,
        serverPort,
        updateFeedUrl: rawFeedUrl.trim(),
        notifyOnHumanActionReady
      }).then(async (updated) => {
        latestUserCfg = updated;
        if (latestBoard) {
          latestBoard.userConfig = updated;
        }
        const synced = updated.syncedTaskCount ?? 0;
        const syncedHint = synced > 0 ? `（已同步更新 ${synced} 个未开始工单）` : '';
        showToast(`逐用户配置与模型档位已保存${syncedHint}`);
        await callbacks.onUserConfigUpdated();
        renderUserConfigTab();
      }).catch(err => {
        showToast(`保存失败：${(err as Error).message}`);
      }).finally(() => {
        saveBtn.disabled = false;
      });
    };
  }

  return {
    open(boardState: BoardPayload | null, tab: 'repos' | 'user' = 'repos') {
      activeTab = tab;
      openModal('repoManagerModal');
      void loadLatest(boardState);
    },
    close
  };
}
