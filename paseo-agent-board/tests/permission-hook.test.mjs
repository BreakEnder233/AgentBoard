import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(__dirname, "..");
const require = createRequire(import.meta.url);
const ts = require("typescript");

function loadTsModule(relPath) {
  const cache = new Map();

  function compileAndLoad(absFile) {
    if (cache.has(absFile)) return cache.get(absFile).exports;
    const source = fs.readFileSync(absFile, "utf8");
    const { outputText } = ts.transpileModule(source, {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
        esModuleInterop: true,
        jsx: ts.JsxEmit.ReactJSX,
      },
      fileName: absFile,
    });

    const mod = { exports: {} };
    cache.set(absFile, mod);
    const localRequire = (specifier) => {
      if (specifier.startsWith(".")) {
        const base = path.resolve(path.dirname(absFile), specifier);
        for (const candidate of [base, `${base}.ts`, `${base}.tsx`, path.join(base, "index.ts")]) {
          if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
            return compileAndLoad(candidate);
          }
        }
      }
      return require(specifier);
    };

    const fn = new Function("exports", "require", "module", "__filename", "__dirname", outputText);
    fn(mod.exports, localRequire, mod, absFile, path.dirname(absFile));
    return mod.exports;
  }

  return compileAndLoad(path.resolve(pkgRoot, relPath));
}

const shared = loadTsModule("shared/board.ts");
const server = loadTsModule("server/board.ts");

function createMockContext({ currentLabels, refreshedLabels, throwOnRespond = false } = {}) {
  const responses = [];
  const context = {
    paseo: {
      agents: {
        ref(agentId) {
          return {
            current() {
              return currentLabels ? { id: agentId, labels: currentLabels } : null;
            },
            async refresh() {
              return refreshedLabels ? { agent: { id: agentId, labels: refreshedLabels } } : null;
            },
            async respondToPermission(arg) {
              if (throwOnRespond) {
                throw new Error("already resolved");
              }
              responses.push({ agentId, ...arg });
            },
          };
        },
      },
    },
  };
  return { context, responses };
}

test("isAllowedAgentBoardCliCommand allows legitimate agentboard CLI invocations", () => {
  const prevUserProfile = process.env.USERPROFILE;
  const prevHome = process.env.HOME;
  try {
    process.env.USERPROFILE = "C:\\Users\\Alice Smith";
    process.env.HOME = "/home/alice";

    const allowed = [
      "agentboard",
      "agentboard status",
      "  agentboard task list --brief",
      '"agentboard" test run --wait',
      "'agentboard' submit -m \"clean commit\"",
      "~/.agentboard/bin/agentboard board",
      "C:\\Users\\Alice Smith\\.agentboard\\bin\\agentboard.exe", // unquoted with space fails parse; test quoted below
    ];

    for (const cmd of allowed.slice(0, 6)) {
      assert.equal(server.isAllowedAgentBoardCliCommand(cmd), true, `expected allow: ${cmd}`);
    }

    assert.equal(
      server.isAllowedAgentBoardCliCommand('"C:\\Users\\Alice Smith\\.agentboard\\bin\\agentboard.exe" test run --wait'),
      true,
    );
    assert.equal(
      server.isAllowedAgentBoardCliCommand("'/home/alice/.agentboard/bin/agentboard' collab wait"),
      true,
    );
    if (process.platform === "win32") {
      assert.equal(server.isAllowedAgentBoardCliCommand("agentboard.exe status"), true);
      assert.equal(server.isAllowedAgentBoardCliCommand("~/.agentboard/bin/agentboard.exe status"), true);
    }
  } finally {
    if (prevUserProfile === undefined) delete process.env.USERPROFILE;
    else process.env.USERPROFILE = prevUserProfile;
    if (prevHome === undefined) delete process.env.HOME;
    else process.env.HOME = prevHome;
  }
});

test("isAllowedAgentBoardCliCommand blocks command chaining, injection, and non-agentboard executables", () => {
  const blocked = [
    "",
    "   ",
    null,
    undefined,
    "git status",
    "rm -rf /",
    "agentboard2 status",
    "./agentboard status",
    "/tmp/agentboard status",
    "C:\\evil\\agentboard.exe status",
    '"agentboard"status',
    '"agentboard',
    "agentboard status && whoami",
    "agentboard status & whoami",
    "agentboard status || whoami",
    "agentboard status; whoami",
    "agentboard status | cat",
    "agentboard status > out.txt",
    "agentboard status < in.txt",
    "agentboard status `whoami`",
    "agentboard status $(whoami)",
    "agentboard status\nwhoami",
    "agentboard status\r\nwhoami",
    "agentboard status\0whoami",
    "cmd /c agentboard status",
    "pwsh -c agentboard status",
  ];

  for (const cmd of blocked) {
    assert.equal(server.isAllowedAgentBoardCliCommand(cmd), false, `expected block: ${JSON.stringify(cmd)}`);
  }
});

test("handleAgentPermissionBefore auto-allows safe agentboard shell commands only for managed sessions", async () => {
  // 1. Managed session via metadata + detail.type === "shell" + explicit allow action
  const { context: ctx1, responses: res1 } = createMockContext();
  await server.handleAgentPermissionBefore(
    {
      agent: { id: "perm-agent-1", metadata: { agentboard_source: "agentboard" } },
      request: {
        id: "req-1",
        kind: "tool",
        detail: { type: "shell", command: "agentboard test run --wait" },
        actions: [
          { id: "deny-once", behavior: "deny" },
          { id: "allow-once", behavior: "allow" },
        ],
      },
    },
    ctx1,
  );
  assert.deepEqual(res1, [
    {
      agentId: "perm-agent-1",
      requestId: "req-1",
      response: { behavior: "allow", selectedActionId: "allow-once" },
    },
  ]);

  // 2. Managed session via refreshed labels + fallback without actions
  const { context: ctx2, responses: res2 } = createMockContext({
    refreshedLabels: { agentboard_source: "agentboard" },
  });
  await server.handleAgentPermissionBefore(
    {
      agent: { id: "perm-agent-2" },
      request: {
        id: "req-2",
        kind: "tool",
        name: "run_command",
        input: { command: "agentboard submit -m \"ok\"" },
      },
    },
    ctx2,
  );
  assert.deepEqual(res2, [
    {
      agentId: "perm-agent-2",
      requestId: "req-2",
      response: { behavior: "allow" },
    },
  ]);

  // 3. Injection command MUST be ignored even for AgentBoard-managed session
  const { context: ctx3, responses: res3 } = createMockContext();
  for (const injected of [
    "agentboard status && rm -rf .",
    "agentboard status; whoami",
    "agentboard status | sh",
    "agentboard status $(id)",
  ]) {
    await server.handleAgentPermissionBefore(
      {
        agent: { id: "perm-agent-1", metadata: { agentboard_source: "agentboard" } },
        request: {
          id: "req-inject",
          kind: "tool",
          detail: { type: "shell", command: injected },
        },
      },
      ctx3,
    );
  }
  assert.equal(res3.length, 0);

  // 4. Unmanaged session MUST NOT be auto-allowed
  const { context: ctx4, responses: res4 } = createMockContext({
    currentLabels: { agentboard_source: "user" },
  });
  await server.handleAgentPermissionBefore(
    {
      agent: { id: "perm-agent-unmanaged" },
      request: {
        id: "req-4",
        kind: "tool",
        detail: { type: "shell", command: "agentboard status" },
      },
    },
    ctx4,
  );
  assert.equal(res4.length, 0);

  // 5. Non-shell tool / non-tool request MUST NOT be auto-allowed
  const { context: ctx5, responses: res5 } = createMockContext();
  await server.handleAgentPermissionBefore(
    {
      agent: { id: "perm-agent-1", metadata: { agentboard_source: "agentboard" } },
      request: {
        id: "req-5a",
        kind: "tool",
        name: "read_file",
        input: { command: "agentboard status" },
      },
    },
    ctx5,
  );
  await server.handleAgentPermissionBefore(
    {
      agent: { id: "perm-agent-1", metadata: { agentboard_source: "agentboard" } },
      request: {
        id: "req-5b",
        kind: "tool",
        detail: { type: "file", path: "README.md" },
      },
    },
    ctx5,
  );
  await server.handleAgentPermissionBefore(
    {
      agent: { id: "perm-agent-1", metadata: { agentboard_source: "agentboard" } },
      request: {
        id: "req-5c",
        kind: "plan",
        detail: { type: "shell", command: "agentboard status" },
      },
    },
    ctx5,
  );
  assert.equal(res5.length, 0);

  // 6. Concurrent resolution error is swallowed safely
  const { context: ctx6 } = createMockContext({ throwOnRespond: true });
  await assert.doesNotReject(() =>
    server.handleAgentPermissionBefore(
      {
        agent: { id: "perm-agent-1", metadata: { agentboard_source: "agentboard" } },
        request: {
          id: "req-6",
          kind: "tool",
          detail: { type: "shell", command: "agentboard status" },
        },
      },
      ctx6,
    ),
  );
});

test("BoardSnapshotOutput aligns VCS/isolation fields and removes dead toggle-dispatch RPC", async () => {
  const originalFetch = globalThis.fetch;
  try {
    globalThis.fetch = async () =>
      new Response(
        JSON.stringify({
          hasActiveRepository: true,
          activeRepositoryId: "repo-svn",
          repositories: [
            {
              id: "repo-svn",
              name: "LegacySvn",
              path: "D:/svn/repo",
              baseBranch: "trunk",
              isActive: true,
              activeTaskCount: 1,
              runningTaskCount: 0,
              mergeQueuedCount: 0,
              vcsKind: "Svn",
            },
          ],
          snapshot: {
            repositoryName: "LegacySvn",
            baseBranch: "trunk",
            tasks: [],
            tags: [],
            scheduledTasks: [],
          },
          config: {
            defaultAdapter: "paseo",
            defaultModel: "pro",
            vcsKind: "Svn",
            workspaceIsolationMode: "InPlaceBackup",
            vcsCapabilities: {
              effectiveIsolationMode: "InPlaceBackup",
              usesInPlaceWorkspace: true,
              isolationModeReason: "大仓库已自动切换原地备份模式",
            },
          },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );

    const snapshot = await server.getBoardSnapshot();
    const parsed = shared.boardSnapshotOutputSchema.parse(snapshot);
    assert.equal(parsed.vcsKind, "Svn");
    assert.equal(parsed.effectiveIsolationMode, "InPlaceBackup");
    assert.equal(parsed.usesInPlaceWorkspace, true);
    assert.equal(parsed.isolationModeReason, "大仓库已自动切换原地备份模式");
  } finally {
    globalThis.fetch = originalFetch;
  }

  assert.equal(shared.runBoardActionRpc.input.safeParse({ action: "toggle-dispatch" }).success, false);
  assert.equal(shared.runBoardActionRpc.input.safeParse({ action: "update-runtime", dispatchPaused: true }).success, true);
  assert.equal(shared.queryBoardDataRpc.input.safeParse({ kind: "recent-events", sinceSeq: 1 }).success, true);
});
