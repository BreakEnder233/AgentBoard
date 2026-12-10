import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const LIB_DIR = path.dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = path.resolve(LIB_DIR, '..');
const PACKAGE_JSON_PATH = path.join(PLUGIN_ROOT, 'package.json');

/**
 * 读取插件 package.json 中的版本号及磁盘源码摘要，用于识别内存中运行的代码是否与磁盘一致。
 * @returns {{ pluginVersion: string, codeHash: string | null, buildTime: string | null }}
 */
function readDiskPluginSnapshot() {
  let pluginVersion = '0.0.0';
  try {
    const pkg = JSON.parse(fs.readFileSync(PACKAGE_JSON_PATH, 'utf8'));
    if (typeof pkg?.version === 'string' && pkg.version.trim()) {
      pluginVersion = pkg.version.trim();
    }
  } catch {
    // 忽略读取异常，保持默认版本号
  }

  try {
    const hash = crypto.createHash('sha256');
    let latestMtimeMs = 0;

    const files = [PACKAGE_JSON_PATH];
    const libEntries = fs.readdirSync(LIB_DIR, { withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.endsWith('.js'))
      .map((entry) => path.join(LIB_DIR, entry.name))
      .sort();
    files.push(...libEntries);

    for (const filePath of files) {
      const stat = fs.statSync(filePath);
      if (stat.mtimeMs > latestMtimeMs) {
        latestMtimeMs = stat.mtimeMs;
      }
      hash.update(path.basename(filePath));
      hash.update('\0');
      hash.update(fs.readFileSync(filePath));
      hash.update('\0');
    }

    return {
      pluginVersion,
      codeHash: hash.digest('hex').slice(0, 8),
      buildTime: latestMtimeMs > 0 ? new Date(latestMtimeMs).toISOString() : null,
    };
  } catch {
    return {
      pluginVersion,
      codeHash: null,
      buildTime: null,
    };
  }
}

const LOADED_AT_ISO = new Date().toISOString();
const LOADED_SNAPSHOT = readDiskPluginSnapshot();

/**
 * 返回插件加载进 DSH 进程内存时固化的版本与指纹信息。
 */
export function getLoadedPluginInfo() {
  return {
    pluginVersion: LOADED_SNAPSHOT.pluginVersion,
    codeHash: LOADED_SNAPSHOT.codeHash,
    buildTime: LOADED_SNAPSHOT.buildTime,
    loadedAt: LOADED_AT_ISO,
  };
}

/**
 * 返回当前插件版本、加载时间，以及磁盘文件是否已更新但尚未重启 DSH。
 */
export function getLivePluginInfo() {
  const current = readDiskPluginSnapshot();
  const pendingRestart = Boolean(
    LOADED_SNAPSHOT.codeHash
    && current.codeHash
    && current.codeHash !== LOADED_SNAPSHOT.codeHash,
  );
  return {
    ...getLoadedPluginInfo(),
    diskCodeHash: current.codeHash,
    diskVersion: current.pluginVersion,
    pendingRestart,
  };
}

/**
 * 生成适合状态摘要展示的简短版本标签。
 * @param {ReturnType<typeof getLivePluginInfo>} [info]
 */
export function formatPluginTag(info = getLivePluginInfo()) {
  const parts = [`v${info.pluginVersion || '0.0.0'}`];
  if (info.codeHash) {
    parts.push(`#${info.codeHash}`);
  }
  if (info.pendingRestart) {
    parts.push('代码已更新待重启 DSH');
  }
  return parts.join(' ');
}
