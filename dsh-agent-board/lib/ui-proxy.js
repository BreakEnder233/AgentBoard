import http from 'node:http';
import https from 'node:https';
import { UI_PROXY_PREFIX } from './config.js';
import { parseRequestUrl } from './http-utils.js';

const HOP_BY_HOP_HEADERS = new Set([
  'connection',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
  'host',
]);

/**
 * 生成注入到 AgentBoard index.html 的路径重写脚本，
 * 将绝对根路径（/api/...、/events、/app.js）透明映射到同源代理前缀下。
 * @param {string} proxyPrefix
 * @returns {string}
 */
export function buildPathRewriteScript(proxyPrefix = UI_PROXY_PREFIX) {
  const safePrefix = JSON.stringify(proxyPrefix);
  return `<script data-dsh-agent-board-proxy="1">
(function(){
  var PREFIX = ${safePrefix};
  function rewritePath(url) {
    if (typeof url !== 'string' || !url) return url;
    if (url.startsWith(PREFIX + '/') || url === PREFIX) return url;
    if (url.startsWith('/api/') || url === '/api' || url.startsWith('/events') || url === '/app.js' || url.startsWith('/app.js?')) {
      return PREFIX + url;
    }
    return url;
  }
  var origFetch = window.fetch;
  if (typeof origFetch === 'function') {
    window.fetch = function(input, init) {
      if (typeof input === 'string') {
        return origFetch.call(this, rewritePath(input), init);
      }
      if (input && typeof input === 'object' && typeof input.url === 'string') {
        try {
          var parsed = new URL(input.url, window.location.href);
          if (parsed.origin === window.location.origin) {
            var nextPath = rewritePath(parsed.pathname + parsed.search);
            if (nextPath !== parsed.pathname + parsed.search) {
              return origFetch.call(this, new Request(parsed.origin + nextPath, input), init);
            }
          }
        } catch (e) {}
      }
      return origFetch.call(this, input, init);
    };
  }
  var OrigEventSource = window.EventSource;
  if (typeof OrigEventSource === 'function') {
    var PatchedEventSource = function(url, eventSourceInitDict) {
      return new OrigEventSource(rewritePath(String(url)), eventSourceInitDict);
    };
    PatchedEventSource.prototype = OrigEventSource.prototype;
    PatchedEventSource.CONNECTING = OrigEventSource.CONNECTING;
    PatchedEventSource.OPEN = OrigEventSource.OPEN;
    PatchedEventSource.CLOSED = OrigEventSource.CLOSED;
    window.EventSource = PatchedEventSource;
  }
})();
</script>`;
}

/**
 * 重写 AgentBoard 首页 HTML：注入 fetch/EventSource 补丁并改写静态脚本路径。
 * @param {string} html
 * @param {string} [proxyPrefix]
 * @returns {string}
 */
export function rewriteIndexHtml(html, proxyPrefix = UI_PROXY_PREFIX) {
  const patchScript = buildPathRewriteScript(proxyPrefix);
  let output = html.replace(
    /(src|href)=["'](\/(?:app\.js|api\/|events)[^"']*)["']/gi,
    (_match, attr, pathValue) => `${attr}="${proxyPrefix}${pathValue}"`,
  );

  if (/<head(\s[^>]*)?>/i.test(output)) {
    output = output.replace(/<head(\s[^>]*)?>/i, (m) => `${m}\n${patchScript}`);
  } else {
    output = `${patchScript}\n${output}`;
  }
  return output;
}

/**
 * 构建 AgentBoard 未启动时的友好中文离线提示页。
 * @param {string} serverUrl
 * @param {string} reason
 * @returns {string}
 */
export function renderOfflineHtml(serverUrl, reason = '') {
  const esc = (s) => String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AgentBoard 未连接</title>
  <style>
    * { box-sizing: border-box; }
    html, body { height: 100%; margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Microsoft YaHei", sans-serif; background: #0f1218; color: #eef1f7; }
    .wrap { min-height: 100%; display: flex; align-items: center; justify-content: center; padding: 24px; }
    .card { width: min(520px, 100%); background: #161a23; border: 1px solid rgba(229,235,248,0.14); border-radius: 12px; padding: 22px 24px; box-shadow: 0 12px 32px rgba(0,0,0,0.35); }
    h1 { margin: 0 0 8px; font-size: 17px; }
    p { margin: 0 0 12px; font-size: 13px; line-height: 1.6; color: #b5bfd3; }
    code, pre { font-family: ui-monospace, "Cascadia Code", Consolas, monospace; font-size: 12px; }
    pre { margin: 0 0 14px; padding: 10px 12px; border-radius: 8px; background: #0d1017; border: 1px solid rgba(229,235,248,0.1); overflow-x: auto; color: #dbe5ff; }
    .err { margin-bottom: 14px; padding: 8px 10px; border-radius: 8px; background: rgba(242,104,116,0.12); color: #f79aa3; font-size: 12px; word-break: break-all; }
    button { border: 1px solid rgba(94,139,255,0.45); background: #5e8bff; color: #fff; border-radius: 8px; padding: 7px 14px; font-size: 13px; font-weight: 600; cursor: pointer; }
    button:hover { background: #4d7bf7; }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="card">
      <h1>无法连接到本地 AgentBoard 服务</h1>
      <p>当前配置地址：<code>${esc(serverUrl)}</code>。请先启动 AgentBoard 看板服务，或通过环境变量 <code>AGENTBOARD_SERVER_URL</code> 指定实际监听地址。</p>
      ${reason ? `<div class="err">连接详情：${esc(reason)}</div>` : ''}
      <pre>dotnet run --project Tools/AgentBoard/Src/AgentBoard.Server</pre>
      <button type="button" onclick="window.location.reload()">立即重试</button>
    </div>
  </div>
</body>
</html>`;
}

/**
 * 过滤逐跳请求头。
 * @param {Record<string, any>} headers
 * @param {boolean} disableCompression
 */
function filterHeaders(headers, disableCompression = false) {
  const result = {};
  for (const [key, value] of Object.entries(headers || {})) {
    const lower = key.toLowerCase();
    if (HOP_BY_HOP_HEADERS.has(lower)) continue;
    if (disableCompression && lower === 'accept-encoding') continue;
    if (value !== undefined) result[lower] = value;
  }
  if (disableCompression) {
    result['accept-encoding'] = 'identity';
  }
  return result;
}

/**
 * 创建同源反向代理处理器，用于 /api/agent-board/ui 及 /api/agent-board/ui/*。
 * @param {{
 *   serverUrl: string,
 *   proxyPrefix?: string,
 *   fetchImpl?: typeof fetch,
 * }} options
 */
export function createUiProxyHandler(options) {
  const {
    serverUrl,
    proxyPrefix = UI_PROXY_PREFIX,
    fetchImpl = globalThis.fetch,
  } = options;

  const targetOrigin = new URL(serverUrl);
  const transport = targetOrigin.protocol === 'https:' ? https : http;

  function sendOffline(req, res, reason, isRootPage) {
    const accept = String(req.headers?.accept || '');
    if (isRootPage || accept.includes('text/html')) {
      const html = Buffer.from(renderOfflineHtml(serverUrl, reason), 'utf8');
      if (!res.headersSent) {
        res.writeHead(503, {
          'content-type': 'text/html; charset=utf-8',
          'content-length': String(html.length),
          'cache-control': 'no-store',
        });
      }
      res.end(html);
      return;
    }
    const payload = Buffer.from(JSON.stringify({
      error: 'AgentBoard 服务未连接',
      serverUrl,
      detail: reason,
    }), 'utf8');
    if (!res.headersSent) {
      res.writeHead(502, {
        'content-type': 'application/json; charset=utf-8',
        'content-length': String(payload.length),
        'cache-control': 'no-store',
      });
    }
    res.end(payload);
  }

  return async function handleUiProxy(req, res) {
    const method = String(req.method || 'GET').toUpperCase();
    const url = parseRequestUrl(req);
    const pathname = url.pathname;

    let subPath = '/';
    if (pathname === proxyPrefix || pathname === `${proxyPrefix}/`) {
      subPath = '/';
    } else if (pathname.startsWith(`${proxyPrefix}/`)) {
      subPath = pathname.slice(proxyPrefix.length) || '/';
    }

    const isRootPage = method === 'GET' && (subPath === '/' || subPath === '/index.html');

    // 根页面：拉取 HTML 并注入路径重写补丁
    if (isRootPage) {
      try {
        const upstreamUrl = `${serverUrl}${subPath}${url.search}`;
        const upstreamRes = await fetchImpl(upstreamUrl, {
          method: 'GET',
          headers: { accept: 'text/html,*/*;q=0.8' },
        });
        const rawHtml = await upstreamRes.text();
        if (!upstreamRes.ok) {
          sendOffline(req, res, `HTTP ${upstreamRes.status}`, true);
          return;
        }
        const rewritten = rewriteIndexHtml(rawHtml, proxyPrefix);
        const body = Buffer.from(rewritten, 'utf8');
        res.writeHead(200, {
          'content-type': 'text/html; charset=utf-8',
          'content-length': String(body.length),
          'cache-control': 'no-store',
        });
        res.end(body);
      } catch (err) {
        sendOffline(req, res, String(err?.message || err), true);
      }
      return;
    }

    // 其余请求（静态脚本、API、SSE 事件流）：流式透明转发
    await new Promise((resolve) => {
      let settled = false;
      const done = () => {
        if (!settled) {
          settled = true;
          resolve();
        }
      };

      const upstreamReq = transport.request(
        {
          protocol: targetOrigin.protocol,
          hostname: targetOrigin.hostname,
          port: targetOrigin.port || (targetOrigin.protocol === 'https:' ? 443 : 80),
          method,
          path: `${subPath}${url.search}`,
          headers: filterHeaders(req.headers, true),
        },
        (upstreamRes) => {
          const outHeaders = filterHeaders(upstreamRes.headers, false);
          const contentType = String(outHeaders['content-type'] || '').toLowerCase();
          const isSse = contentType.includes('text/event-stream');

          if (isSse) {
            delete outHeaders['content-length'];
            outHeaders['cache-control'] = 'no-cache, no-transform';
            outHeaders['x-accel-buffering'] = 'no';
          }

          res.writeHead(upstreamRes.statusCode || 502, outHeaders);
          if (isSse && typeof res.flushHeaders === 'function') {
            res.flushHeaders();
          }

          upstreamRes.pipe(res);
          upstreamRes.on('end', done);
          upstreamRes.on('error', () => {
            if (!res.writableEnded) res.end();
            done();
          });
        },
      );

      upstreamReq.on('error', (err) => {
        sendOffline(req, res, String(err?.message || err), false);
        done();
      });

      req.on('close', () => {
        if (!upstreamReq.destroyed) upstreamReq.destroy();
        done();
      });

      if (method === 'GET' || method === 'HEAD') {
        upstreamReq.end();
      } else {
        req.pipe(upstreamReq);
      }
    });
  };
}
