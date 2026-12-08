import { defineRpc } from "@getpaseo/plugin";
import { z } from "zod";

export const boardTaskSchema = z.object({
  id: z.number(),
  parentTaskId: z.number().nullable(),
  title: z.string(),
  status: z.string(),
  executionMode: z.string(),
  priority: z.number(),
  adapterName: z.string(),
  model: z.string(),
  sessionId: z.string().nullable(),
  branchName: z.string().nullable(),
  lastError: z.string().nullable(),
  dependencyIds: z.array(z.number()),
});

export type BoardTask = z.infer<typeof boardTaskSchema>;

export const performancePresetSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  dispatchPaused: z.boolean().nullable(),
  maxCpuPerformancePercent: z.number().nullable(),
  testMaxCpuCores: z.number().nullable(),
  maxConcurrency: z.number().nullable(),
  maxConcurrentTestRuns: z.number().nullable(),
});

export type PerformancePreset = z.infer<typeof performancePresetSchema>;

export const performanceScheduleRuleSchema = z.object({
  id: z.string(),
  name: z.string(),
  enabled: z.boolean(),
  presetId: z.string(),
  daysOfWeek: z.array(z.number()),
  timeOfDay: z.string(),
  notifyOnTrigger: z.boolean(),
  lastTriggeredAtUtc: z.string().nullable(),
});

export type PerformanceScheduleRule = z.infer<typeof performanceScheduleRuleSchema>;

export const performancePlanEventSchema = z.object({
  eventId: z.string(),
  triggeredAtUtc: z.string(),
  triggerSource: z.string(),
  presetId: z.string(),
  presetName: z.string(),
  succeeded: z.boolean(),
  summary: z.string(),
  errorMessage: z.string().nullable(),
});

export type PerformancePlanEvent = z.infer<typeof performancePlanEventSchema>;

export const performanceNextTriggerSchema = z.object({
  ruleId: z.string(),
  ruleName: z.string(),
  presetId: z.string(),
  presetName: z.string(),
  displayText: z.string(),
});

export const performancePlanSnapshotSchema = z.object({
  enabled: z.boolean(),
  currentMaxCpuPerformancePercent: z.number().nullable(),
  cpuControlSupported: z.boolean(),
  systemNotificationSupported: z.boolean(),
  activePresetId: z.string().nullable(),
  activePresetName: z.string().nullable(),
  nextTrigger: performanceNextTriggerSchema.nullable(),
  presets: z.array(performancePresetSchema),
  rules: z.array(performanceScheduleRuleSchema),
  recentEvents: z.array(performancePlanEventSchema),
});

export type PerformancePlanSnapshot = z.infer<typeof performancePlanSnapshotSchema>;

export const boardAdapterSchema = z.object({
  name: z.string(),
  isAvailable: z.boolean(),
});

export type BoardAdapter = z.infer<typeof boardAdapterSchema>;

export const boardModelOptionSchema = z.object({
  modelId: z.string(),
  displayName: z.string(),
});

export type BoardModelOption = z.infer<typeof boardModelOptionSchema>;

export const createTaskInputSchema = z.object({
  title: z.string(),
  description: z.string(),
  executionMode: z.enum(["AutoImplement", "PlanOnly"]),
  priority: z.number(),
  autoMerge: z.boolean(),
  adapterName: z.string(),
  model: z.string(),
  verifyPreset: z.string().optional(),
  parentTaskId: z.number().nullable().optional(),
  dependencyIds: z.array(z.number()).optional(),
  publishImmediately: z.boolean(),
});

export type CreateTaskInput = z.infer<typeof createTaskInputSchema>;

export const boardRepositorySummarySchema = z.object({
  id: z.string(),
  name: z.string(),
  path: z.string(),
  baseBranch: z.string(),
  isActive: z.boolean(),
  activeTaskCount: z.number(),
  runningTaskCount: z.number(),
});

export type BoardRepositorySummary = z.infer<typeof boardRepositorySummarySchema>;

export const boardSnapshotOutputSchema = z.object({
  online: z.boolean(),
  hasActiveRepository: z.boolean(),
  activeRepositoryId: z.string().nullable(),
  repositories: z.array(boardRepositorySummarySchema),
  serverUrl: z.string(),
  error: z.string().nullable(),
  repositoryName: z.string(),
  baseBranch: z.string(),
  activeSlotCount: z.number(),
  maxConcurrency: z.number(),
  maxConcurrentTestRuns: z.number(),
  testMaxCpuCores: z.number(),
  totalLogicalProcessors: z.number(),
  dispatchPaused: z.boolean(),
  queuesPaused: z.boolean(),
  activeTotalTaskCount: z.number(),
  archivedTaskCount: z.number(),
  activeMergeTaskId: z.number().nullable(),
  mergeQueuedCount: z.number(),
  activeTestTaskId: z.number().nullable(),
  activeTestCount: z.number(),
  testQueuedCount: z.number(),
  defaultAdapter: z.string(),
  defaultModel: z.string(),
  autoMergeByDefault: z.boolean(),
  verifyPresets: z.array(z.string()),
  adapters: z.array(boardAdapterSchema),
  modelsByAdapter: z.record(z.string(), z.array(boardModelOptionSchema)),
  tasks: z.array(boardTaskSchema),
  performancePlan: performancePlanSnapshotSchema.nullable(),
});

export type BoardSnapshotOutput = z.infer<typeof boardSnapshotOutputSchema>;

export const getBoardSnapshotRpc = defineRpc({
  name: "board.snapshot",
  input: z.object({}),
  output: boardSnapshotOutputSchema,
});

export const runBoardActionRpc = defineRpc({
  name: "board.action",
  input: z.object({
    action: z.enum([
      "create-task",
      "archive-batch",
      "publish",
      "approve-plan",
      "retry",
      "start-now",
      "cancel",
      "archive",
      "toggle-dispatch",
      "update-runtime",
      "fast-forward-main",
      "perf-set-enabled",
      "perf-apply-preset",
      "perf-save-preset",
      "perf-delete-preset",
      "perf-save-rule",
      "perf-delete-rule",
      "perf-toggle-rule",
      "perf-apply-template",
      "switch-repo",
    ]),
    repoId: z.string().optional(),
    taskId: z.number().optional(),
    taskIds: z.array(z.number()).optional(),
    archived: z.boolean().optional(),
    createTask: createTaskInputSchema.optional(),
    dispatchPaused: z.boolean().optional(),
    queuesPaused: z.boolean().optional(),
    maxConcurrency: z.number().optional(),
    maxConcurrentTestRuns: z.number().optional(),
    testMaxCpuCores: z.number().optional(),
    cleanUntracked: z.boolean().optional(),
    enabled: z.boolean().optional(),
    presetId: z.string().optional(),
    ruleId: z.string().optional(),
    notify: z.boolean().optional(),
    replaceExisting: z.boolean().optional(),
    preset: performancePresetSchema.partial().optional(),
    rule: performanceScheduleRuleSchema.partial().optional(),
  }),
  output: z.object({
    ok: z.boolean(),
    message: z.string(),
  }),
});
