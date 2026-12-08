import crypto from 'node:crypto';

const MAX_JSON_BODY_BYTES = 4 * 1024 * 1024;

/**
 * 使用常量时间比较校验 Bearer 令牌。
 * @param {import('node:http').IncomingMessage} req
 * @param {string} expectedToken
 * @returns {boolean}
 */
export function isAuthorizedBearer(req, expectedToken) {
  if (!expectedToken) return true;
  const header = req?.headers?.authorization;
  if (typeof header !== 'string') return false;
  const prefix = 'Bearer ';
  if (!header.startsWith(prefix)) return false;
  const actual = Buffer.from(header.slice(prefix.length).trim(), 'utf8');
  const expected = Buffer.from(expectedToken, 'utf8');
  if (actual.length !== expected.length) return false;
  return crypto.timingSafeEqual(actual, expected);
}

/**
 * 读取 HTTP 请求体并解析为 JSON 对象。
 * @param {import('node:http').IncomingMessage} req
 * @returns {Promise<any>}
 */
export async function readJsonBody(req) {
  const chunks = [];
  let totalBytes = 0;

  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += buf.length;
    if (totalBytes > MAX_JSON_BODY_BYTES) {
      const err = new Error('请求体过大');
      err.statusCode = 413;
      throw err;
    }
    chunks.push(buf);
  }

  if (chunks.length === 0) return {};
  const text = Buffer.concat(chunks).toString('utf8').trim();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    const err = new Error('请求体不是有效的 JSON');
    err.statusCode = 400;
    throw err;
  }
}

/**
 * 写入 JSON HTTP 响应。
 * @param {import('node:http').ServerResponse} res
 * @param {number} statusCode
 * @param {unknown} payload
 */
export function sendJson(res, statusCode, payload) {
  const body = Buffer.from(JSON.stringify(payload), 'utf8');
  res.writeHead(statusCode, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': String(body.length),
    'cache-control': 'no-store',
  });
  res.end(body);
}

/**
 * 解析请求路径与查询参数。
 * @param {import('node:http').IncomingMessage} req
 * @returns {URL}
 */
export function parseRequestUrl(req) {
  return new URL(req.url || '/', 'http://127.0.0.1');
}

/**
 * 获取 DSH webServer 的本机 Origin。
 * @param {any} webServer
 * @returns {string}
 */
export function resolveWebServerOrigin(webServer) {
  if (typeof webServer?.getOrigin === 'function') {
    const origin = webServer.getOrigin();
    if (typeof origin === 'string' && origin.trim()) {
      return origin.replace(/\/+$/, '');
    }
  }
  const protocol = webServer?.protocol || 'http:';
  const host = webServer?.host || '127.0.0.1';
  const port = webServer?.port || 3080;
  return `${protocol}//${host}:${port}`.replace(/\/+$/, '');
}
