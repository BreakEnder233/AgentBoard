/**
 * DeepSeek Harness Desktop Client 侧插件（纯无 JSX，使用 React.createElement）。
 * 负责在左侧边栏注册 AgentBoard 面板图标入口，并在主视图区渲染桥接状态条与同源反向代理内嵌看板。
 */
(function () {
  if (typeof window === 'undefined' || !window.__ModuleLoader__ || typeof window.__ModuleLoader__.load !== 'function') {
    return;
  }

  window.__ModuleLoader__.load({
    id: 'dsh-agent-board',
    factory(require) {
      const React = require('react');
      const { createElement: h, useCallback, useEffect, useState } = React;

      const PANEL_ID = 'agent-board';
      const STYLE_ID = 'dsh-agent-board/ui.css';
      const POLL_INTERVAL_MS = 15000;

      const CSS = `
.dab_root{display:flex;flex-direction:column;width:100%;height:100%;min-height:0;background:var(--dsw-alias-bg-layer-1,#0f1218);color:var(--dsw-alias-label-primary,#eef1f7)}
.dab_bar{flex:none;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:7px 12px;border-bottom:1px solid var(--dsw-alias-border-l2,rgba(229,235,248,.12));background:var(--dsw-alias-bg-layer-2,#161a23);font-size:12px;line-height:18px}
.dab_statusGroup{display:flex;align-items:center;gap:8px;min-width:0;flex-wrap:wrap}
.dab_dot{width:8px;height:8px;border-radius:50%;flex:none;background:var(--dsw-alias-label-tertiary,#8c97ad)}
.dab_dot[data-state="ok"]{background:var(--dsw-alias-state-success-primary,#30c48d)}
.dab_dot[data-state="err"]{background:var(--dsw-alias-state-error-primary,#f26874)}
.dab_title{font-weight:600;color:var(--dsw-alias-label-primary,#eef1f7)}
.dab_meta{color:var(--dsw-alias-label-tertiary,#8c97ad);font-family:ui-monospace,SFMono-Regular,Consolas,Menlo,monospace;font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dab_badge{padding:1px 6px;border-radius:999px;font-size:11px;border:1px solid var(--dsw-alias-border-l3,rgba(229,235,248,.16));color:var(--dsw-alias-label-secondary,#b5bfd3)}
.dab_badge[data-state="ok"]{border-color:rgba(48,196,141,.42);color:var(--dsw-alias-state-success-primary,#30c48d)}
.dab_badge[data-state="warn"]{border-color:rgba(245,180,65,.45);color:#f5b441}
.dab_badge[data-state="err"]{border-color:rgba(242,104,116,.48);color:var(--dsw-alias-state-error-primary,#f26874)}
.dab_actions{display:flex;align-items:center;gap:6px;flex:none}
.dab_btn{padding:4px 10px;border-radius:var(--dsw-radius-sm,6px);border:1px solid var(--dsw-alias-border-l3,rgba(229,235,248,.18));background:transparent;color:var(--dsw-alias-label-primary,#eef1f7);font:inherit;font-size:12px;line-height:16px;cursor:pointer;white-space:nowrap}
.dab_btn:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover,rgba(255,255,255,.08))}
.dab_btn:disabled{opacity:.5;cursor:default}
.dab_frameWrap{flex:1;min-height:0;display:flex;position:relative;width:100%}
.dab_frame{flex:1;width:100%;height:100%;border:0;background:#0f1218}
`;

      function injectStylesOnce() {
        if (typeof document === 'undefined') return;
        if (document.querySelector(`style[data-plugin-css="${STYLE_ID}"]`)) return;
        const styleEl = document.createElement('style');
        styleEl.dataset.pluginCss = STYLE_ID;
        styleEl.textContent = CSS;
        document.head.appendChild(styleEl);
      }

      function resolveDocUrl(relativePath) {
        try {
          return new URL(relativePath, document.baseURI).href;
        } catch {
          return relativePath;
        }
      }

      /**
       * 纯 16px SVG 图标组件：契合 DSH sidebar.panellist 插槽约定，
       * 外层按钮与文字 label 由 DSH 侧边栏统一绘制，避免重复文字和嵌套 button。
       */
      function BoardIcon() {
        return h(
          'svg',
          {
            width: 16,
            height: 16,
            viewBox: '0 0 16 16',
            fill: 'none',
            stroke: 'currentColor',
            strokeWidth: 1.4,
            strokeLinecap: 'round',
            strokeLinejoin: 'round',
            'aria-hidden': 'true',
          },
          h('rect', { x: 2, y: 2.5, width: 12, height: 11, rx: 2 }),
          h('line', { x1: 6, y1: 2.5, x2: 6, y2: 13.5 }),
          h('line', { x1: 10, y1: 2.5, x2: 10, y2: 13.5 }),
          h('line', { x1: 3.5, y1: 6, x2: 4.5, y2: 6 }),
          h('line', { x1: 7.5, y1: 8.5, x2: 8.5, y2: 8.5 }),
          h('line', { x1: 11.5, y1: 6, x2: 12.5, y2: 6 }),
        );
      }

      function resolveMcpBadge(status) {
        if (status === null) return null;
        if (status.mcpRegistered) {
          const detail = status.mcpUrl ? `MCP 已挂载（${status.mcpUrl}）` : 'MCP 已挂载';
          return { text: 'MCP 已挂载', state: 'ok', title: detail };
        }
        if (status.mcpState === 'pending') {
          return {
            text: 'MCP 启动中',
            state: 'warn',
            title: status.mcpError || 'MCP 客户端插件正在初始化',
          };
        }
        if (status.mcpState === 'failed') {
          return {
            text: 'MCP 挂载失败',
            state: 'err',
            title: status.mcpError || 'MCP 客户端挂载失败',
          };
        }
        return {
          text: 'MCP 未挂载',
          state: 'warn',
          title: status.mcpError || '未检测到 AgentBoard MCP 客户端挂载，请检查 cordis.patch.yml 及 MCP 服务状态',
        };
      }

      function AgentBoardMainView() {
        const [status, setStatus] = useState(null);
        const [reconnecting, setReconnecting] = useState(false);
        const [frameSeq, setFrameSeq] = useState(0);

        const fetchStatus = useCallback(async () => {
          try {
            const resp = await fetch(resolveDocUrl('api/agent-board/status'), {
              credentials: 'same-origin',
            });
            if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
            const data = await resp.json();
            setStatus(data);
          } catch (err) {
            setStatus((prev) => ({
              ...(prev || {}),
              registered: false,
              lastError: String(err?.message || err),
            }));
          }
        }, []);

        useEffect(() => {
          void fetchStatus();
          const timer = window.setInterval(() => {
            void fetchStatus();
          }, POLL_INTERVAL_MS);
          return () => window.clearInterval(timer);
        }, [fetchStatus]);

        const handleReconnect = useCallback(async () => {
          setReconnecting(true);
          try {
            const resp = await fetch(resolveDocUrl('api/agent-board/reconnect'), {
              method: 'POST',
              credentials: 'same-origin',
            });
            if (resp.ok) {
              const data = await resp.json();
              setStatus(data);
            } else {
              await fetchStatus();
            }
          } catch {
            await fetchStatus();
          } finally {
            setReconnecting(false);
          }
        }, [fetchStatus]);

        const handleRefreshBoard = useCallback(() => {
          setFrameSeq((n) => n + 1);
          void fetchStatus();
        }, [fetchStatus]);

        const isConnected = Boolean(status?.registered);
        const dotState = status === null ? 'pending' : isConnected ? 'ok' : 'err';
        const statusText = status === null
          ? '检测中...'
          : isConnected
            ? '桥接已连接'
            : '未连接 AgentBoard';
        const mcpBadge = resolveMcpBadge(status);
        const versionLabel = status?.pluginVersion
          ? `v${status.pluginVersion}${status?.pluginCodeHash ? ` #${status.pluginCodeHash}` : ''}`
          : null;
        const versionTitle = [
          status?.pluginVersion ? `插件版本：${status.pluginVersion}` : '',
          status?.pluginCodeHash ? `内存指纹：${status.pluginCodeHash}` : '',
          status?.pluginLoadedAt ? `加载时间：${status.pluginLoadedAt}` : '',
          status?.pluginBuildTime ? `文件时间：${status.pluginBuildTime}` : '',
        ].filter(Boolean).join('\n');

        const baseUiUrl = resolveDocUrl('api/agent-board/ui/');
        const iframeSrc = frameSeq > 0 ? `${baseUiUrl}?_r=${frameSeq}` : baseUiUrl;

        return h(
          'div',
          { className: 'dab_root' },
          h(
            'div',
            { className: 'dab_bar' },
            h(
              'div',
              { className: 'dab_statusGroup' },
              h('span', { className: 'dab_dot', 'data-state': dotState }),
              h('span', { className: 'dab_title' }, 'AgentBoard'),
              h('span', { className: 'dab_badge' }, statusText),
              versionLabel ? h('span', { className: 'dab_badge', title: versionTitle }, versionLabel) : null,
              status?.pendingRestart
                ? h(
                    'span',
                    {
                      className: 'dab_badge',
                      'data-state': 'warn',
                      title: '检测到磁盘上的插件源码已更新，请完整重启 DeepSeek Harness Desktop 使新代码生效',
                    },
                    '代码已更新·待重启 DSH',
                  )
                : null,
              status?.serverUrl ? h('span', { className: 'dab_meta', title: status.serverUrl }, status.serverUrl) : null,
              typeof status?.modelCount === 'number'
                ? h('span', { className: 'dab_badge' }, `模型 ${status.modelCount}`)
                : null,
              mcpBadge
                ? h('span', { className: 'dab_badge', 'data-state': mcpBadge.state, title: mcpBadge.title }, mcpBadge.text)
                : null,
              !isConnected && status?.lastError
                ? h('span', { className: 'dab_meta', title: status.lastError }, status.lastError)
                : null,
            ),
            h(
              'div',
              { className: 'dab_actions' },
              h(
                'button',
                {
                  type: 'button',
                  className: 'dab_btn',
                  disabled: reconnecting,
                  onClick: handleReconnect,
                },
                reconnecting ? '重连中...' : '重新注册 / 刷新模型',
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'dab_btn',
                  onClick: handleRefreshBoard,
                },
                '刷新看板',
              ),
            ),
          ),
          h(
            'div',
            { className: 'dab_frameWrap' },
            h('iframe', {
              key: String(frameSeq),
              className: 'dab_frame',
              src: iframeSrc,
              title: 'AgentBoard 任务编排看板',
            }),
          ),
        );
      }

      return {
        inject: ['slots'],
        apply(ctx) {
          injectStylesOnce();

          if (!ctx?.slots || typeof ctx.slots.inject !== 'function' || typeof ctx.slots.register !== 'function') {
            return;
          }

          try {
            ctx.slots.inject('sidebar.panellist', () => ctx.slots.register(
              {
                name: 'sidebar.panellist',
                id: PANEL_ID,
                order: 50,
                label: 'AgentBoard',
                icon: BoardIcon,
                inject: () => ({ ctx }),
              },
              BoardIcon,
            ));
          } catch {
            // 防御性兜底：不因侧边栏插槽差异中断主界面
          }

          try {
            ctx.slots.inject('main', () => ctx.slots.register(
              {
                name: 'main',
                key: PANEL_ID,
                inject: () => ({ ctx }),
              },
              AgentBoardMainView,
            ));
          } catch {
            // 防御性兜底：不因主视图插槽差异中断主界面
          }
        },
      };
    },
  });
})();
