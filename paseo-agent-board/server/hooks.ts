import type {
  PluginHookAgent,
  PluginHookContext,
  PluginHookPayload,
  PluginSessionOpenRequest,
} from "@getpaseo/plugin/server";
import { getServerUrl } from "./http";

// 严禁任何 Shell 控制/链接/重定向/换行/NUL 字符（包含单个 `&`，防 cmd.exe / POSIX sh 命令注入）
const FORBIDDEN_SHELL_METACHAR_RE = /[&;|><`\r\n\0]|\$\(/;
const SHELL_PERMISSION_TOOL_NAME_RE = /(?:^|[:._-])(?:bash|sh|zsh|shell|terminal|exec|command|cmd|powershell|pwsh|run_command)(?:$|[:._-])/i;
const MAX_AGENT_SOURCE_CACHE = 2000;

declare const process: {
  platform?: string;
  env: Record<string, string | undefined>;
};

const agentBoardSourceCache = new Map<string, boolean>();

function rememberAgentBoardSource(agentId: string | undefined, isAgentBoard: boolean): void {
  const id = typeof agentId === "string" ? agentId.trim() : "";
  if (!id) {
    return;
  }
  if (agentBoardSourceCache.size >= MAX_AGENT_SOURCE_CACHE && !agentBoardSourceCache.has(id)) {
    const oldestKey = agentBoardSourceCache.keys().next().value;
    if (typeof oldestKey === "string") {
      agentBoardSourceCache.delete(oldestKey);
    }
  }
  agentBoardSourceCache.set(id, isAgentBoard);
}

function getHomeDirCandidates(): string[] {
  const raw = [process.env.USERPROFILE, process.env.HOME];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of raw) {
    const trimmed = typeof item === "string" ? item.trim().replace(/[\\/]+$/, "") : "";
    if (!trimmed || seen.has(trimmed)) {
      continue;
    }
    seen.add(trimmed);
    result.push(trimmed);
  }
  return result;
}

function getAgentBoardBinDir(): string | null {
  const home = getHomeDirCandidates()[0];
  if (!home) {
    return null;
  }
  const isWindows = process.platform === "win32" || home.includes("\\") || /^[A-Za-z]:[\\/]/.test(home);
  return isWindows ? `${home}\\.agentboard\\bin` : `${home}/.agentboard/bin`;
}

export function prependAgentBoardBinToPath(existingPath: string): string {
  const binDir = getAgentBoardBinDir();
  if (!binDir) {
    return existingPath;
  }
  const isWindows = process.platform === "win32" || binDir.includes("\\") || existingPath.includes(";");
  const separator = isWindows ? ";" : ":";
  const normalizeEntry = (entry: string): string => {
    const trimmed = entry.trim().replace(/[\\/]+$/, "");
    return isWindows ? trimmed.replace(/\//g, "\\").toLowerCase() : trimmed;
  };
  const targetNormalized = normalizeEntry(binDir);
  const existingEntries = existingPath
    .split(separator)
    .map((entry) => entry.trim())
    .filter((entry) => entry.length > 0 && normalizeEntry(entry) !== targetNormalized);
  return [binDir, ...existingEntries].join(separator);
}

export async function injectAgentBoardContext({ request }: { request: PluginSessionOpenRequest }) {
  if (request.purpose === "history") {
    return;
  }
  const labels = request.labels ?? {};
  const isAgentBoardManaged = labels.agentboard_source?.trim() === "agentboard";
  rememberAgentBoardSource(request.agentId, isAgentBoardManaged);

  if (request.background) {
    return;
  }

  const nextEnv: Record<string, string> = { ...(request.env ?? {}) };
  const existingPath = nextEnv.PATH || nextEnv.Path || process.env.PATH || process.env.Path || "";
  if (Object.prototype.hasOwnProperty.call(nextEnv, "Path")) {
    delete nextEnv.Path;
  }
  const mergedPath = prependAgentBoardBinToPath(existingPath);
  if (mergedPath) {
    nextEnv.PATH = mergedPath;
  }

  if (!nextEnv.AGENTBOARD_SERVER_URL?.trim()) {
    nextEnv.AGENTBOARD_SERVER_URL = getServerUrl();
  }

  const sessionId = request.agentId?.trim();
  if (sessionId) {
    nextEnv.AGENTBOARD_SESSION_ID = sessionId;
  }

  const repoId = labels.agentboard_repo?.trim();
  if (repoId) {
    nextEnv.AGENTBOARD_REPO_ID = repoId;
  }

  const taskId = extractTaskIdFromLabels(labels);
  if (taskId) {
    nextEnv.AGENTBOARD_TASK_ID = taskId;
  }

  const profile = labels.agentboard_profile?.trim();
  const role = labels.agentboard_role?.trim() || profile;
  if (role) {
    nextEnv.AGENTBOARD_ROLE = role;
  }

  if (profile) {
    nextEnv.AGENTBOARD_TOOL_PROFILE = profile;
  }

  return {
    ...request,
    env: nextEnv,
  };
}

function extractLeadingExecutable(command: string): { executable: string; rest: string } | null {
  const trimmed = command.trimStart();
  if (!trimmed) {
    return null;
  }
  const quote = trimmed[0];
  if (quote === '"' || quote === "'") {
    const closeIdx = trimmed.indexOf(quote, 1);
    if (closeIdx <= 1) {
      return null;
    }
    return {
      executable: trimmed.slice(1, closeIdx),
      rest: trimmed.slice(closeIdx + 1),
    };
  }
  const wsMatch = /\s/.exec(trimmed);
  if (!wsMatch) {
    return { executable: trimmed, rest: "" };
  }
  return {
    executable: trimmed.slice(0, wsMatch.index),
    rest: trimmed.slice(wsMatch.index),
  };
}

export function isAllowedAgentBoardCliCommand(rawCommand: string): boolean {
  if (typeof rawCommand !== "string" || !rawCommand.trim()) {
    return false;
  }
  if (FORBIDDEN_SHELL_METACHAR_RE.test(rawCommand)) {
    return false;
  }
  const parsed = extractLeadingExecutable(rawCommand);
  if (!parsed) {
    return false;
  }
  const { executable, rest } = parsed;
  if (rest.length > 0 && !/^\s/.test(rest)) {
    return false;
  }

  const normalizedExe = executable.replace(/\\/g, "/");
  const isWindows = process.platform === "win32" || /^[A-Za-z]:\//.test(normalizedExe);
  const canonicalExe = isWindows ? normalizedExe.toLowerCase() : normalizedExe;

  if (canonicalExe === "agentboard" || (isWindows && canonicalExe === "agentboard.exe")) {
    return true;
  }
  if (
    canonicalExe === "~/.agentboard/bin/agentboard" ||
    (isWindows && canonicalExe === "~/.agentboard/bin/agentboard.exe")
  ) {
    return true;
  }

  for (const home of getHomeDirCandidates()) {
    const normalizedHome = home.replace(/\\/g, "/");
    const canonicalHome = isWindows ? normalizedHome.toLowerCase() : normalizedHome;
    if (
      canonicalExe === `${canonicalHome}/.agentboard/bin/agentboard` ||
      (isWindows && canonicalExe === `${canonicalHome}/.agentboard/bin/agentboard.exe`)
    ) {
      return true;
    }
  }
  return false;
}

type PermissionRequestPayload = PluginHookPayload<"agent.permission.before">["request"];

function extractShellCommandFromPermissionRequest(request: PermissionRequestPayload): string | null {
  if (request.detail) {
    return request.detail.type === "shell" && typeof request.detail.command === "string"
      ? request.detail.command
      : null;
  }
  const toolName = typeof (request as { name?: unknown }).name === "string"
    ? ((request as { name?: string }).name ?? "").trim()
    : "";
  if (toolName && !SHELL_PERMISSION_TOOL_NAME_RE.test(toolName)) {
    return null;
  }
  if (request.input && typeof request.input.command === "string") {
    return request.input.command;
  }
  return null;
}

async function isAgentBoardManagedSession(agent: PluginHookAgent, context: PluginHookContext): Promise<boolean> {
  if (!agent?.id) {
    return false;
  }
  const cached = agentBoardSourceCache.get(agent.id);
  if (cached !== undefined) {
    return cached;
  }
  if (agent.metadata?.agentboard_source === "agentboard") {
    rememberAgentBoardSource(agent.id, true);
    return true;
  }
  try {
    const handle = context.paseo.agents.ref(agent.id);
    const currentSnapshot = handle.current();
    if (currentSnapshot) {
      const matched = currentSnapshot.labels?.agentboard_source === "agentboard";
      rememberAgentBoardSource(agent.id, matched);
      return matched;
    }
    const refetched = await handle.refresh();
    const matched = refetched?.agent?.labels?.agentboard_source === "agentboard";
    rememberAgentBoardSource(agent.id, matched);
    return matched;
  } catch {
    return false;
  }
}

export async function handleAgentPermissionBefore(
  payload: PluginHookPayload<"agent.permission.before">,
  context: PluginHookContext,
): Promise<void> {
  const { agent, request } = payload;
  if (!request || request.kind !== "tool") {
    return;
  }
  const command = extractShellCommandFromPermissionRequest(request);
  if (!command || !isAllowedAgentBoardCliCommand(command)) {
    return;
  }
  if (!(await isAgentBoardManagedSession(agent, context))) {
    return;
  }

  const allowAction = request.actions?.find((action) => action.behavior === "allow");
  try {
    await context.paseo.agents.ref(agent.id).respondToPermission({
      requestId: request.id,
      response: allowAction
        ? { behavior: "allow", selectedActionId: allowAction.id }
        : { behavior: "allow" },
    });
  } catch {
    // 并发已裁决或会话已关闭时安全忽略，交由默认权限策略处理
  }
}

function extractTaskIdFromLabels(labels: Record<string, string>): string | undefined {
  const direct = labels.agentboard_task?.trim();
  if (direct && /^[1-9]\d*$/.test(direct)) {
    return direct;
  }

  for (const [key, rawValue] of Object.entries(labels)) {
    const keyMatch = /^task-([1-9]\d*)$/i.exec(key.trim());
    if (keyMatch) {
      return keyMatch[1];
    }

    if (typeof rawValue !== "string") {
      continue;
    }

    for (const part of rawValue.split(",")) {
      const valMatch = /^task-([1-9]\d*)$/i.exec(part.trim());
      if (valMatch) {
        return valMatch[1];
      }
    }
  }

  return undefined;
}
