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

/**
 * Transpile local .ts files in-memory to CommonJS so tests run cleanly on any Node 22+ / 24+
 * without writing build artifacts to the repository.
 */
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
const helpers = loadTsModule("client/workflow-helpers.ts");

test("shared/board.ts Zod schemas preserve all Master Spec v3.1 Workflow DSL fields without stripping", () => {
  const rawDef = {
    schemaVersion: 1,
    id: "dual-review-loop",
    name: "双独立评审工作流",
    kind: "Workflow",
    entry: "implement",
    maxTotalSteps: 40,
    contextPrefix: {
      files: ["docs/arch.md", "AGENTS.md"],
      maxBytes: 6144,
      includeMissingHint: true,
    },
    budgets: {
      maxTotalTokens: "{{inputs.tokenBudget}}",
      maxEstimatedCostUsd: 3.5,
      onBudgetExceeded: "stop_summary",
    },
    defaults: {
      adapter: "paseo",
      model: "pro",
      skills: ["tdd"],
      knowledge: {
        enabled: true,
        sourceKind: "lesson",
        category: "architecture",
        scope: "repo",
        mode: "pinned",
        maxItems: 5,
        maxBytes: 2048,
      },
    },
    steps: [
      {
        id: "implement",
        kind: "Agent",
        checkpoint: "Before",
        checkpointLabel: "pre-impl",
        includeDiff: "Round",
        diffMaxBytes: 16384,
        resourceLock: "dotnet-build",
        knowledge: {
          mode: "search",
          category: "testing",
          scope: "global",
          maxBytes: 1024,
        },
        exitConditions: {
          match: "all",
          maxRejections: 2,
          checks: [
            {
              kind: "artifact_exists",
              artifactPath: "summary.md",
              maxBytes: 32768,
            },
            {
              kind: "reviewer_independent",
              stepIds: ["review/r1", "review/r2"],
              requireDistinctReviewers: true,
              requireCandidateMatchMode: "strict",
            },
          ],
        },
      },
      {
        id: "review",
        kind: "Parallel",
        join: "All",
        joinMode: "All",
        parallelBranches: [
          {
            id: "r1",
            title: "安全审查",
            workspace: "ReadOnly",
            session: "Fresh",
            model: "pro",
            skills: ["security"],
            includeDiff: "Round",
            diffMaxBytes: 8192,
          },
          {
            id: "r2",
            title: "性能审查",
            workspace: "ReadOnly",
            model: "flash",
            when: "{{inputs.enablePerf}}",
          },
        ],
        parallel: [
          {
            id: "r1",
            title: "安全审查",
          },
        ],
      },
      {
        id: "route",
        kind: "Decision",
        branches: [
          {
            name: "retry",
            target: "implement",
            role: "Fail",
            startsNewRound: true,
          },
        ],
      },
    ],
  };

  const parsed = shared.workflowDefinitionSchema.parse(rawDef);
  assert.equal(parsed.contextPrefix?.maxBytes, 6144);
  assert.deepEqual(parsed.contextPrefix?.files, ["docs/arch.md", "AGENTS.md"]);
  assert.equal(parsed.budgets?.maxTotalTokens, "{{inputs.tokenBudget}}");
  assert.equal(parsed.budgets?.maxEstimatedCostUsd, 3.5);
  assert.equal(parsed.budgets?.onBudgetExceeded, "stop_summary");
  assert.equal(parsed.defaults?.knowledge?.mode, "pinned");
  assert.equal(parsed.defaults?.knowledge?.category, "architecture");
  assert.equal(parsed.defaults?.knowledge?.scope, "repo");

  const impl = parsed.steps[0];
  assert.equal(impl.checkpoint, "Before");
  assert.equal(impl.checkpointLabel, "pre-impl");
  assert.equal(impl.includeDiff, "Round");
  assert.equal(impl.diffMaxBytes, 16384);
  assert.equal(impl.resourceLock, "dotnet-build");
  assert.equal(impl.knowledge?.mode, "search");
  assert.equal(impl.exitConditions?.checks?.[0]?.maxBytes, 32768);
  assert.deepEqual(impl.exitConditions?.checks?.[1]?.stepIds, ["review/r1", "review/r2"]);
  assert.equal(impl.exitConditions?.checks?.[1]?.requireDistinctReviewers, true);
  assert.equal(impl.exitConditions?.checks?.[1]?.requireCandidateMatchMode, "strict");

  const review = parsed.steps[1];
  assert.equal(review.join, "All");
  assert.equal(review.joinMode, "All");
  assert.equal(review.parallelBranches?.length, 2);
  assert.equal(review.parallel?.length, 1);
  assert.equal(review.parallelBranches?.[0]?.includeDiff, "Round");

  const route = parsed.steps[2];
  assert.equal(route.branches?.[0]?.startsNewRound, true);
});

test("shared/board.ts validates WorkflowRoundAnalytics, WorkflowAnalyticsResult and Checkpoint schemas", () => {
  const analyticsPayload = {
    workflowIdFilter: "builtin:autonomous-opt-loop",
    totalRuns: 1,
    completedRuns: 1,
    failedRuns: 0,
    escalatedRuns: 0,
    cancelledRuns: 0,
    activeRuns: 0,
    completionRate: 1,
    escalationRate: 0,
    averageDurationSeconds: 42.5,
    totalInputTokens: 12000,
    totalOutputTokens: 3000,
    totalCachedTokens: 9000,
    totalEstimatedCostUsd: 0.045,
    steps: [],
    modelUsage: [
      {
        adapterName: "paseo",
        model: "pro",
        stepExecutionCount: 4,
        inputTokens: 12000,
        outputTokens: 3000,
        cachedTokens: 9000,
        estimatedCostUsd: 0.045,
      },
    ],
    rounds: [
      {
        roundIndex: 1,
        stepExecutionCount: 2,
        durationSeconds: 18.2,
        inputTokens: 5000,
        outputTokens: 1200,
        cachedTokens: 3000,
        estimatedCostUsd: 0.02,
        cacheHitRate: 0.6,
        metrics: { benchmarkScore: 80 },
        metricDeltas: {},
        metricGainPerMillionTokens: {},
        startCheckpointId: "cp-1",
        endCheckpointId: "cp-2",
      },
      {
        roundIndex: 2,
        stepExecutionCount: 2,
        durationSeconds: 24.3,
        inputTokens: 7000,
        outputTokens: 1800,
        cachedTokens: 6000,
        estimatedCostUsd: 0.025,
        cacheHitRate: 0.8571,
        metrics: { benchmarkScore: 92 },
        metricDeltas: { benchmarkScore: 12 },
        metricGainPerMillionTokens: { benchmarkScore: 1363.6364 },
        startCheckpointId: "cp-2",
        endCheckpointId: "cp-3",
      },
    ],
  };

  const parsedAnalytics = shared.workflowAnalyticsResultSchema.parse(analyticsPayload);
  assert.equal(parsedAnalytics.rounds?.length, 2);
  assert.equal(parsedAnalytics.rounds?.[1]?.metricDeltas.benchmarkScore, 12);
  assert.equal(parsedAnalytics.rounds?.[1]?.startCheckpointId, "cp-2");

  const rpcInput = shared.queryBoardDataRpc.input.parse({
    kind: "workflow-analytics",
    runId: "wft_123",
    includeRounds: true,
  });
  assert.equal(rpcInput.runId, "wft_123");
  assert.equal(rpcInput.includeRounds, true);

  const cpAction = shared.runBoardActionRpc.input.parse({
    action: "checkpoint-rollback",
    taskId: 58,
    checkpointId: "cp-2",
  });
  assert.equal(cpAction.checkpointId, "cp-2");
});

test("server/board.ts parses new workflow definition, preview, analytics and proxies queryBoardData", async () => {
  const def = server.parseWorkflowDefinition({
    id: "opt-loop",
    budgets: { maxTotalTokens: 50000, maxEstimatedCostUsd: "2.5", onBudgetExceeded: "stop" },
    contextPrefix: { files: ["README.md"], maxBytes: 4096 },
    steps: [
      {
        id: "review",
        kind: "Parallel",
        joinMode: "FailFast",
        checkpoint: "Before",
        checkpointLabel: "pre-review",
        resourceLock: "gpu-0",
        parallelBranches: [{ id: "b1", title: "Branch 1", model: "pro" }],
      },
    ],
  });
  assert.equal(def?.budgets?.maxTotalTokens, 50000);
  assert.equal(def?.budgets?.maxEstimatedCostUsd, "2.5");
  assert.equal(def?.steps?.[0]?.joinMode, "FailFast");
  assert.equal(def?.steps?.[0]?.parallelBranches?.[0]?.id, "b1");

  const preview = server.parseWorkflowGraphPreview({
    workflowId: "repo:opt-loop",
    name: "Opt Loop",
    kind: "Workflow",
    entryStepId: "review",
    maxTotalSteps: 20,
    hasCommandVerify: false,
    budgets: { maxTotalTokens: 50000, onBudgetExceeded: "stop" },
    contextPrefix: { files: ["README.md"], maxBytes: 4096 },
    nodes: [
      {
        id: "review",
        label: "Parallel Review",
        kind: "Parallel",
        joinMode: "FailFast",
        parallelBranchIds: ["review/b1", "review/b2"],
        checkpoint: "Before",
        includeDiff: "Round",
        resourceLock: "gpu-0",
      },
    ],
    edges: [{ fromStepId: "decision", toStepId: "review", kind: "DecisionBranch", startsNewRound: true }],
    loopBoundaries: [],
  });
  assert.equal(preview?.nodes[0]?.joinMode, "FailFast");
  assert.deepEqual(preview?.nodes[0]?.parallelBranchIds, ["review/b1", "review/b2"]);
  assert.equal(preview?.edges?.[0]?.startsNewRound, true);
  assert.equal(preview?.budgets?.maxTotalTokens, 50000);

  const originalFetch = globalThis.fetch;
  let capturedUrl = "";
  globalThis.fetch = async (url) => {
    capturedUrl = String(url);
    return {
      ok: true,
      status: 200,
      json: async () => ({
        workflowIdFilter: null,
        totalRuns: 1,
        completedRuns: 1,
        failedRuns: 0,
        escalatedRuns: 0,
        cancelledRuns: 0,
        activeRuns: 0,
        completionRate: 1,
        escalationRate: 0,
        averageDurationSeconds: 10,
        totalInputTokens: 1000,
        totalOutputTokens: 200,
        totalCachedTokens: 800,
        totalEstimatedCostUsd: 0.01,
        steps: [],
        modelUsage: [],
        rounds: [
          {
            roundIndex: 1,
            stepExecutionCount: 2,
            durationSeconds: 10,
            inputTokens: 1000,
            outputTokens: 200,
            cachedTokens: 800,
            estimatedCostUsd: 0.01,
            cacheHitRate: 0.8,
            metrics: { score: 10 },
            metricDeltas: {},
            metricGainPerMillionTokens: { score: null },
            startCheckpointId: "cp-a",
            endCheckpointId: "cp-b",
          },
        ],
      }),
    };
  };
  try {
    const res = await server.queryBoardData({
      kind: "workflow-analytics",
      runId: "wft_abc",
      includeRounds: true,
    });
    assert.equal(res.ok, true);
    assert.match(capturedUrl, /\/api\/workflows\/analytics\?/);
    assert.match(capturedUrl, /runId=wft_abc/);
    assert.match(capturedUrl, /includeRounds=true/);
    assert.equal(res.workflowAnalytics?.rounds?.length, 1);
    assert.equal(res.workflowAnalytics?.rounds?.[0]?.cacheHitRate, 0.8);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("client/workflow-helpers.ts resolves parallel nodes, branch states and round analytics formatters", () => {
  const graph = {
    workflowId: "builtin:dual-review-loop",
    name: "Dual Review",
    kind: "Workflow",
    entryStepId: "review",
    maxTotalSteps: 20,
    hasCommandVerify: false,
    budgets: { maxTotalTokens: 100000, maxEstimatedCostUsd: 2.5, onBudgetExceeded: "stop" },
    nodes: [
      {
        id: "review",
        label: "双独立评审",
        kind: "Parallel",
        joinMode: "All",
        parallelBranchIds: ["review/r1", "review/r2"],
        checkpoint: "Before",
        includeDiff: "Round",
        resourceLock: "repo-ro",
      },
    ],
    edges: [],
    loopBoundaries: [],
  };
  const definition = {
    id: "dual-review-loop",
    steps: [
      {
        id: "review",
        kind: "Parallel",
        joinMode: "All",
        checkpointLabel: "pre-rev",
        knowledge: { mode: "pinned", category: "security", scope: "repo" },
        parallelBranches: [
          { id: "r1", title: "独立评审 A", model: "pro", skills: ["sec"] },
          { id: "r2", title: "独立评审 B", model: "flash", when: "true" },
        ],
      },
    ],
  };

  const meta = helpers.resolveStepDisplayMeta(graph.nodes[0], definition, undefined, graph);
  assert.equal(meta.joinMode, "All");
  assert.equal(meta.checkpoint, "Before");
  assert.equal(meta.checkpointLabel, "pre-rev");
  assert.equal(meta.includeDiff, "Round");
  assert.equal(meta.resourceLock, "repo-ro");
  assert.match(meta.knowledgeSummary, /pinned/);
  assert.equal(meta.parallelBranches.length, 2);
  assert.equal(meta.parallelBranches[0].modelBadge?.label, "pro");
  assert.equal(meta.parallelBranches[1].workspace, "read_only");

  const executions = [
    {
      executionId: "ex-parent",
      sequence: 1,
      stepId: "review",
      stepKind: "Parallel",
      globalAttempt: 1,
      loopIteration: 0,
      status: "Running",
      startedAtUtc: "2026-12-22T00:00:00Z",
    },
    {
      executionId: "ex-b1",
      sequence: 2,
      stepId: "review/r1",
      stepKind: "Agent",
      parentExecutionId: "ex-parent",
      parallelBranchId: "review/r1",
      globalAttempt: 1,
      loopIteration: 0,
      status: "Completed",
      verdict: "pass",
      startedAtUtc: "2026-12-22T00:00:01Z",
      endedAtUtc: "2026-12-22T00:00:10Z",
    },
    {
      executionId: "ex-b2",
      sequence: 3,
      stepId: "review/r2",
      stepKind: "Agent",
      parentExecutionId: "ex-parent",
      parallelBranchId: "review/r2",
      globalAttempt: 1,
      loopIteration: 0,
      status: "Running",
      startedAtUtc: "2026-12-22T00:00:01Z",
    },
  ];

  const progressNodes = helpers.buildStepProgressNodes(graph, executions, "review");
  assert.equal(progressNodes.length, 1);
  assert.equal(progressNodes[0].branchExecs?.length, 2);

  const branchStates = helpers.resolveParallelBranchStates(progressNodes[0], executions);
  assert.equal(branchStates.length, 2);
  assert.equal(branchStates[0].branchId, "r1");
  assert.equal(branchStates[0].status, "Completed");
  assert.equal(branchStates[1].branchId, "r2");
  assert.equal(branchStates[1].status, "Running");

  assert.equal(helpers.formatCacheHitRate(0.8567), "85.7%");
  assert.equal(helpers.formatCacheHitRate(null), "-");
  assert.equal(helpers.formatSignedMetricDelta(12.5), "+12.5");
  assert.equal(helpers.formatMetricGainPerMillion(400), "+400.00/1M");
  assert.match(helpers.formatBudgetsSummary(graph.budgets), /Token≤100\.0k/);
});


test("paseo-agent-board supports task revision, recent-events, expectedRevision and 409 conflict metadata", async () => {
  const parsedEvent = shared.boardActivityEventSchema.parse({
    seq: 42,
    repoId: "repo-1",
    taskId: 63,
    revision: 7,
    actorKind: "agent",
    eventKind: "plan_submitted",
    targetType: "plan",
    targetId: "plan.md",
    summary: "工单 #63 已提交方案",
    atUtc: "2026-12-25T10:00:00Z",
  });
  assert.equal(parsedEvent.seq, 42);
  assert.equal(parsedEvent.revision, 7);

  const originalFetch = globalThis.fetch;
  const capturedRequests = [];
  globalThis.fetch = async (url, init = {}) => {
    capturedRequests.push({ url: String(url), method: init.method || "GET", body: init.body });
    if (String(url).includes("/api/events/recent")) {
      return new Response(
        JSON.stringify({
          latestSeq: 42,
          resyncRequired: false,
          events: [parsedEvent],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    }
    if (String(url).includes("/approve-plan")) {
      return new Response(
        JSON.stringify({
          code: "STALE_REVISION",
          error: "工单修订号已过期",
          expectedRevision: 3,
          currentRevision: 5,
        }),
        { status: 409, headers: { "Content-Type": "application/json" } },
      );
    }
    if (String(url).includes("/checkpoints/rollback")) {
      return new Response(
        JSON.stringify({
          code: "WORKSPACE_DIVERGED",
          error: "工作区存在人工分叉修改",
          details: { divergedFiles: ["Src/A.cs", "Src/B.cs"] },
        }),
        { status: 409, headers: { "Content-Type": "application/json" } },
      );
    }
    return new Response("{}", { status: 200, headers: { "Content-Type": "application/json" } });
  };

  try {
    const recent = await server.queryBoardData({ kind: "recent-events", sinceSeq: 40, limit: 10 });
    assert.equal(recent.ok, true);
    assert.equal(recent.latestActivitySeq, 42);
    assert.equal(recent.activityEvents?.length, 1);

    const staleRes = await server.runBoardAction({
      action: "approve-plan",
      taskId: 63,
      expectedRevision: 3,
    });
    assert.equal(staleRes.ok, false);
    assert.equal(staleRes.errorCode, "STALE_REVISION");
    assert.equal(staleRes.expectedRevision, 3);
    assert.equal(staleRes.currentRevision, 5);
    const approveBody = JSON.parse(String(capturedRequests.find((r) => r.url.includes("/approve-plan"))?.body));
    assert.equal(approveBody.expectedRevision, 3);

    const divergedRes = await server.runBoardAction({
      action: "checkpoint-rollback",
      taskId: 63,
      checkpointId: "cp-1",
    });
    assert.equal(divergedRes.ok, false);
    assert.equal(divergedRes.errorCode, "WORKSPACE_DIVERGED");
    assert.deepEqual(divergedRes.divergedFiles, ["Src/A.cs", "Src/B.cs"]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("paseo-agent-board supports mid-flight steering query, steer-task action and revision guard", async () => {
  const parsedList = shared.taskSteeringListSchema.parse({
    taskId: 65,
    adapterName: "paseo",
    supportsLiveSteering: true,
    steeringDegradationReason: null,
    pendingCount: 1,
    totalCount: 2,
    notes: [
      {
        id: 1,
        taskId: 65,
        workflowRunId: "wft_65",
        author: "human",
        content: "保持向后兼容",
        deliveryMode: "NextStepBoundary",
        baseRevision: 4,
        deliveryChannel: "step_boundary",
        createdAtUtc: "2026-12-25T10:00:00Z",
        consumedAtUtc: "2026-12-25T10:02:00Z",
        consumedByStepExecutionId: "exec_1",
      },
      {
        id: 2,
        taskId: 65,
        workflowRunId: "wft_65",
        author: "human",
        content: "补充边界测试",
        deliveryMode: "LiveIfSupported",
        baseRevision: 5,
        deliveryChannel: "degraded_to_step_boundary",
        createdAtUtc: "2026-12-25T10:05:00Z",
        consumedAtUtc: null,
        consumedByStepExecutionId: null,
      },
    ],
  });
  assert.equal(parsedList.pendingCount, 1);
  assert.equal(parsedList.notes.length, 2);

  const originalFetch = globalThis.fetch;
  const captured = [];
  globalThis.fetch = async (url, init = {}) => {
    captured.push({ url: String(url), method: init.method || "GET", body: init.body });
    if (String(url).includes("/api/tasks/65/steering")) {
      return new Response(JSON.stringify(parsedList), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }
    if (String(url).includes("/api/tasks/65/steer")) {
      const parsedBody = JSON.parse(String(init.body || "{}"));
      if (parsedBody.expectedRevision === 2) {
        return new Response(
          JSON.stringify({
            code: "STALE_REVISION",
            error: "修订号冲突",
            expectedRevision: 2,
            currentRevision: 5,
          }),
          { status: 409, headers: { "Content-Type": "application/json" } },
        );
      }
      return new Response(
        JSON.stringify({
          note: parsedList.notes[1],
          revisionBefore: 4,
          revisionAfter: 5,
          liveDelivered: false,
          degradedToQueue: true,
        }),
        { status: 201, headers: { "Content-Type": "application/json" } },
      );
    }
    return new Response("{}", { status: 200, headers: { "Content-Type": "application/json" } });
  };

  try {
    const queryRes = await server.queryBoardData({ kind: "steering", taskId: 65 });
    assert.equal(queryRes.ok, true);
    assert.equal(queryRes.steering?.pendingCount, 1);
    assert.equal(queryRes.steering?.supportsLiveSteering, true);
    assert.equal(queryRes.steering?.notes.length, 2);

    const okSteer = await server.runBoardAction({
      action: "steer-task",
      taskId: 65,
      messageContent: "补充边界测试",
      steerLive: true,
      expectedRevision: 4,
    });
    assert.equal(okSteer.ok, true);
    const steerPayload = JSON.parse(String(captured.find((r) => r.url.endsWith("/steer"))?.body));
    assert.equal(steerPayload.content, "补充边界测试");
    assert.equal(steerPayload.live, true);
    assert.equal(steerPayload.expectedRevision, 4);

    const staleSteer = await server.runBoardAction({
      action: "steer-task",
      taskId: 65,
      messageContent: "过期提交",
      expectedRevision: 2,
    });
    assert.equal(staleSteer.ok, false);
    assert.equal(staleSteer.errorCode, "STALE_REVISION");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("paseo-agent-board supports agentboard.extensions/1 discovery, plan, run and verify RPCs", async () => {
  const planInput = shared.runBoardActionRpc.input.parse({
    action: "extension-plan",
    extensionRef: "builtin:repo-health-audit",
    extensionCommand: "audit",
    extensionInput: { focus: "all", maxItems: 20 },
  });
  assert.equal(planInput.extensionRef, "builtin:repo-health-audit");

  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (input, init) => {
    const url = String(input);
    if (url.includes("/api/extensions/plan")) {
      return new Response(
        JSON.stringify({
          protocol: "agentboard.extensions/1",
          planId: "a".repeat(64),
          signature: "a".repeat(64),
          repoId: "repo-1",
          extensionRef: "builtin:repo-health-audit",
          extensionId: "repo-health-audit",
          extensionVersion: "1.0.0",
          extensionKind: "read_only_analyzer",
          manifestSha256: "b".repeat(64),
          command: "audit",
          permissions: ["tasks.read"],
          normalizedInput: { focus: "all", maxItems: 20 },
          previewSummary: "预检通过",
          createdAtUtc: "2026-12-25T10:00:00Z",
          expiresAtUtc: "2026-12-25T10:15:00Z",
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    }
    if (url.includes("/api/extensions/run")) {
      return new Response(
        JSON.stringify({
          protocol: "agentboard.extensions/1",
          jobId: "extjob_1",
          planId: "a".repeat(64),
          planSignature: "a".repeat(64),
          idempotencyKey: "k-1",
          repoId: "repo-1",
          extensionRef: "builtin:repo-health-audit",
          extensionId: "repo-health-audit",
          command: "audit",
          status: "succeeded",
          statusHistory: ["checking", "queued", "running", "publishing", "succeeded"],
          terminal: true,
          passed: true,
          stateChanged: true,
          replayed: false,
          verified: true,
          summary: "审计完成",
          artifacts: [{ path: "/tmp/out.json", relativePath: "extensions/jobs/extjob_1/out.json", size: 128, sha256: "c".repeat(64) }],
          createdAtUtc: "2026-12-25T10:00:01Z",
          completedAtUtc: "2026-12-25T10:00:02Z",
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    }
    if (url.includes("/api/extensions/verify")) {
      return new Response(
        JSON.stringify({
          protocol: "agentboard.extensions/1",
          jobId: "extjob_1",
          idempotencyKey: "k-1",
          extensionRef: "builtin:repo-health-audit",
          command: "audit",
          status: "succeeded",
          verified: true,
          summary: "核验通过",
          artifacts: [],
          verifiedAtUtc: "2026-12-25T10:00:03Z",
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    }
    if (url.includes("/api/extensions")) {
      return new Response(
        JSON.stringify({
          protocol: "agentboard.extensions/1",
          count: 1,
          extensions: [
            {
              ref: "builtin:repo-health-audit",
              id: "repo-health-audit",
              layer: "builtin",
              version: "1.0.0",
              name: "仓库健康度只读审计",
              kind: "read_only_analyzer",
              permissions: ["tasks.read"],
              manifestSha256: "b".repeat(64),
              commands: [
                {
                  name: "audit",
                  inputSchema: { type: "object", additionalProperties: false, properties: {} },
                },
              ],
            },
          ],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    }
    return new Response("{}", { status: 200, headers: { "Content-Type": "application/json" } });
  };

  try {
    const extRes = await server.queryBoardData({ kind: "extensions" });
    assert.equal(extRes.ok, true);
    assert.equal(extRes.extensions?.length, 1);

    const planRes = await server.runBoardAction({
      action: "extension-plan",
      extensionRef: "builtin:repo-health-audit",
      extensionCommand: "audit",
      extensionInput: { focus: "all" },
    });
    assert.equal(planRes.ok, true);
    assert.equal(planRes.extensionPlan?.planId, "a".repeat(64));

    const runRes = await server.runBoardAction({
      action: "extension-run",
      extensionPlanId: "a".repeat(64),
      extensionKey: "k-1",
    });
    assert.equal(runRes.ok, true);
    assert.equal(runRes.extensionJob?.status, "succeeded");

    const verifyRes = await server.runBoardAction({
      action: "extension-verify",
      extensionJobId: "extjob_1",
    });
    assert.equal(verifyRes.ok, true);
    assert.equal(verifyRes.extensionVerify?.verified, true);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("paseo-agent-board aligns Superseded, IsExcludedOverride and TransientNetworkFailed schemas and labels", async () => {
  assert.equal(helpers.SCOPE_REVISION_STATUS_LABELS.Superseded, "已失效/终态关闭");
  assert.equal(helpers.MERGE_FAILURE_KIND_LABELS.TransientNetworkFailed, "纯网络抖动故障");

  const netFailure = helpers.classifyTaskMergeFailure(
    "推送 origin/main 遇瞬时网络故障（已重试 3 次仍失败，代码变更本身无问题，待网络恢复后重试合入即可）",
  );
  assert.equal(netFailure?.kind, "TransientNetworkFailed");
  assert.equal(netFailure?.isTransientNetwork, true);

  const conflictFailure = helpers.classifyTaskMergeFailure("上游主干推进导致变基冲突（REBASE_CONFLICT）");
  assert.equal(conflictFailure?.kind, "RebaseConflict");
  assert.equal(conflictFailure?.isTransientNetwork, false);

  const parsedGov = server.parseTaskGovernanceDetail({
    taskId: 72,
    taskRevision: 4,
    cumulativeAllowedScopes: ["Src/**"],
    excludedScopes: ["Src/Core/Secret.cs"],
    scopeRevisions: [
      {
        id: 1,
        taskId: 72,
        revision: 2,
        addedPaths: ["Src/Core/Secret.cs"],
        cumulativePaths: ["Src/**", "Src/Core/Secret.cs"],
        status: "Approved",
        isExcludedOverride: true,
        approvalText: "父单精确放行单文件",
        createdAtUtc: "2026-12-26T00:00:00Z",
      },
      {
        id: 2,
        taskId: 72,
        revision: 0,
        addedPaths: ["Docs/**"],
        cumulativePaths: ["Src/**", "Src/Core/Secret.cs"],
        status: "Superseded",
        isExcludedOverride: false,
        approvalText: "工单已进入终态，待审批范围申请自动置为 Superseded。",
        createdAtUtc: "2026-12-26T00:05:00Z",
      },
    ],
  });

  assert.equal(parsedGov?.scopeRevisions.length, 2);
  assert.equal(parsedGov?.scopeRevisions[0].isExcludedOverride, true);
  assert.equal(parsedGov?.scopeRevisions[1].status, "Superseded");
  assert.equal(parsedGov?.pendingScopeRevisions?.length, 0);

  const actionInput = shared.runBoardActionRpc.input.parse({
    action: "approve-expand",
    taskId: 72,
    pendingRevisionId: 3,
    allowExcludedOverride: true,
    approvalText: "人工豁免确认",
    expectedRevision: 4,
  });
  assert.equal(actionInput.allowExcludedOverride, true);
});

test("paseo-agent-board aligns Manual, HumanAction, Escalated, EXECUTION_MODES, WAIT_KINDS and CreateNewSession fallback", async () => {
  assert.deepEqual(shared.EXECUTION_MODES, [
    "AutoImplement",
    "PlanOnly",
    "Workflow",
    "Manual",
    "ExternalSession",
  ]);
  assert.deepEqual(shared.WAIT_KINDS, [
    "None",
    "Collaboration",
    "WorkflowApproval",
    "UserPaused",
    "HumanAction",
  ]);

  const manualCreate = shared.createTaskInputSchema.parse({
    title: "人工审核上线清单",
    description: "核对配置并确认",
    executionMode: "Manual",
    priority: 60,
    autoMerge: false,
    adapterName: "paseo",
    model: "pro",
    publishImmediately: true,
  });
  assert.equal(manualCreate.executionMode, "Manual");

  const escalatedStyle = helpers.getStepStatusStyle("Escalated");
  assert.equal(escalatedStyle.icon, "✕");
  assert.equal(escalatedStyle.label, "升级中断");
  assert.equal(escalatedStyle.color, "#ef4444");

  const parsedBoardTask = shared.boardTaskSchema.parse({
    id: 99,
    parentTaskId: null,
    scheduledTaskId: null,
    title: "人工介入工单",
    description: "等待人工确认",
    status: "Waiting",
    executionMode: "Manual",
    waitKind: "HumanAction",
    dispatchMode: "CreateNewSession",
    priority: 50,
    autoMerge: false,
    requireWalkthrough: false,
    adapterName: "paseo",
    model: "pro",
    verifyPreset: "",
    sessionId: null,
    managedSessionId: "stale-managed-id",
    sessionTitle: null,
    branchName: null,
    worktreePath: null,
    planSummary: null,
    planDocPath: null,
    walkthroughDocPath: null,
    completionSummary: null,
    mergedCommitHash: null,
    deliveredBranchHash: null,
    lastError: null,
    retryCount: 0,
    dependencyIds: [],
    tagIds: [],
    isArchived: false,
    archivedAtUtc: null,
    createdAtUtc: "2026-12-26T00:00:00Z",
    updatedAtUtc: "2026-12-26T00:00:00Z",
    completedAtUtc: null,
  });
  assert.equal("managedSessionId" in parsedBoardTask, false);

  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () =>
    new Response(
      JSON.stringify({
        detail: {
          task: {
            id: 100,
            title: "缺少 dispatchMode 的旧任务",
            status: "Waiting",
            executionMode: "Manual",
            waitKind: "HumanAction",
            managedSessionId: "legacy-session-id",
          },
        },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );

  try {
    const detail = await server.getTaskDetail({ taskId: 100 });
    assert.equal(detail.ok, true);
    assert.equal(detail.task?.executionMode, "Manual");
    assert.equal(detail.task?.waitKind, "HumanAction");
    assert.equal(detail.task?.dispatchMode, "CreateNewSession");
    assert.equal("managedSessionId" in (detail.task ?? {}), false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("server/board.ts barrel preserves all exports and runBoardAction handles explicit task lifecycle cases + rejects unknown action", async () => {
  const expectedExports = [
    "prependAgentBoardBinToPath",
    "injectAgentBoardContext",
    "isAllowedAgentBoardCliCommand",
    "handleAgentPermissionBefore",
    "parseWorkflowDefinition",
    "parseWorkflowGraphPreview",
    "parseTaskGovernanceDetail",
    "parseWorkflowAnalyticsResult",
    "getBoardSnapshot",
    "getTaskDetail",
    "queryBoardData",
    "runBoardAction",
  ];
  for (const name of expectedExports) {
    assert.equal(typeof server[name], "function", `missing server/board.ts export: ${name}`);
  }

  const originalFetch = globalThis.fetch;
  const captured = [];
  globalThis.fetch = async (url, init = {}) => {
    captured.push({ url: String(url), method: init.method || "GET", body: init.body });
    return new Response("{}", { status: 200, headers: { "Content-Type": "application/json" } });
  };

  try {
    for (const action of ["publish", "start-now", "switch-new-session"]) {
      const missingId = await server.runBoardAction({ action });
      assert.equal(missingId.ok, false);
      assert.match(missingId.message, /taskId/);

      const okRes = await server.runBoardAction({ action, taskId: 94 });
      assert.equal(okRes.ok, true);
    }

    assert.equal(captured.length, 3);
    assert.match(captured[0].url, /\/api\/tasks\/94\/publish$/);
    assert.match(captured[1].url, /\/api\/tasks\/94\/start-now$/);
    assert.match(captured[2].url, /\/api\/tasks\/94\/switch-new-session$/);

    // Runtime defensive guard: unknown action MUST NOT concatenate into /api/tasks/:id/:action
    const unknownRes = await server.runBoardAction({ action: "evil/../path", taskId: 94 });
    assert.equal(unknownRes.ok, false);
    assert.match(unknownRes.message, /不支持的操作类型/);
    assert.equal(captured.length, 3);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
