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
});

export type BoardTask = z.infer<typeof boardTaskSchema>;

export const boardSnapshotOutputSchema = z.object({
  online: z.boolean(),
  serverUrl: z.string(),
  error: z.string().nullable(),
  repositoryName: z.string(),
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
  tasks: z.array(boardTaskSchema),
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
      "publish",
      "approve-plan",
      "retry",
      "cancel",
      "archive",
      "toggle-dispatch",
      "update-runtime",
    ]),
    taskId: z.number().optional(),
    dispatchPaused: z.boolean().optional(),
    queuesPaused: z.boolean().optional(),
    maxConcurrency: z.number().optional(),
    maxConcurrentTestRuns: z.number().optional(),
    testMaxCpuCores: z.number().optional(),
  }),
  output: z.object({
    ok: z.boolean(),
    message: z.string(),
  }),
});
