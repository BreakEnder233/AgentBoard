import type { RpcInput } from "@getpaseo/plugin";
import type {
  ExtensionJob,
  ExtensionPlan,
  ExtensionVerifyResult,
  runBoardActionRpc,
} from "../shared/board";
import { encodeTaskFilePath, fetchWithTimeout, getServerUrl } from "./http";
import {
  asBoolean,
  asNullableNumber,
  asNullableString,
  asRecord,
  asString,
  parseHibernateReport,
  parseResumeReport,
  parseUpdateStatus,
} from "./parsers";

export async function runBoardAction(input: RpcInput<typeof runBoardActionRpc>) {
  const serverUrl = getServerUrl();
  try {
    let url = "";
    let method = "POST";
    let body: string | undefined;
    let timeoutMs = 8000;
    let defaultOkMessage = "操作已执行。";

    switch (input.action) {
      case "switch-repo": {
        const repoId = input.repoId?.trim() ?? "";
        if (!repoId) return { ok: false, message: "缺少目标仓库 ID。" };
        url = `${serverUrl}/api/repos/${encodeURIComponent(repoId)}/activate`;
        method = "POST";
        defaultOkMessage = "已切换当前仓库。";
        break;
      }

      case "add-repo": {
        url = `${serverUrl}/api/repos`;
        method = "POST";
        body = JSON.stringify(input.repoPayload ?? {});
        timeoutMs = 15000;
        defaultOkMessage = "已添加仓库。";
        break;
      }

      case "update-repo": {
        const repoId = input.repoId?.trim() ?? "";
        if (!repoId) return { ok: false, message: "缺少目标仓库 ID。" };
        url = `${serverUrl}/api/repos/${encodeURIComponent(repoId)}`;
        method = "PUT";
        body = JSON.stringify(input.repoPayload ?? {});
        defaultOkMessage = "已更新仓库配置。";
        break;
      }

      case "remove-repo": {
        const repoId = input.repoId?.trim() ?? "";
        if (!repoId) return { ok: false, message: "缺少目标仓库 ID。" };
        url = `${serverUrl}/api/repos/${encodeURIComponent(repoId)}${input.force ? "?force=true" : ""}`;
        method = "DELETE";
        defaultOkMessage = "已移除仓库。";
        break;
      }

      case "update-user-config": {
        url = `${serverUrl}/api/user-config`;
        method = "PUT";
        body = JSON.stringify(input.userConfig ?? {});
        defaultOkMessage = "已保存逐用户默认配置。";
        break;
      }

      case "update_check": {
        url = `${serverUrl}/api/update/check`;
        method = "POST";
        body = "{}";
        timeoutMs = 30000;
        defaultOkMessage = "已完成更新检查。";
        break;
      }

      case "update_apply": {
        url = `${serverUrl}/api/update/apply`;
        method = "POST";
        body = JSON.stringify({ forceDuringMerge: Boolean(input.forceDuringMerge) });
        timeoutMs = 30000;
        defaultOkMessage = "已启动一键热更新。";
        break;
      }

      case "update_cancel": {
        url = `${serverUrl}/api/update/cancel`;
        method = "POST";
        body = "{}";
        defaultOkMessage = "已取消更新。";
        break;
      }

      case "update_dismiss_result": {
        url = `${serverUrl}/api/update/dismiss-result`;
        method = "POST";
        body = "{}";
        defaultOkMessage = "已关闭更新结果提示。";
        break;
      }

      case "system_restart": {
        url = `${serverUrl}/api/system/restart`;
        method = "POST";
        body = "{}";
        defaultOkMessage = "已触发重启，AgentBoard 服务将在数秒内重新上线。";
        break;
      }

      case "system_shutdown": {
        url = `${serverUrl}/api/system/stop`;
        method = "POST";
        body = "{}";
        defaultOkMessage = "已发送关闭指令，AgentBoard 服务即将停止。";
        break;
      }

      case "hibernate": {
        const drainSeconds = Math.max(0, Math.min(300, Math.round(input.drainMergeTimeoutSeconds ?? 15)));
        url = `${serverUrl}/api/system/hibernate`;
        method = "POST";
        body = JSON.stringify({
          scope: input.scope ?? "all",
          repoId: input.repoId,
          reason: input.reason ?? "用户通过 Paseo 看板触发一键休眠",
          triggeredBy: "paseo_ui",
          drainMergeTimeoutSeconds: drainSeconds,
        });
        timeoutMs = Math.max(45000, (drainSeconds + 25) * 1000);
        defaultOkMessage = "已执行全局一键休眠。";
        break;
      }

      case "resume": {
        url = `${serverUrl}/api/system/resume`;
        method = "POST";
        body = JSON.stringify({
          scope: input.scope ?? "all",
          repoId: input.repoId,
          reason: input.reason ?? "用户通过 Paseo 看板触发一键恢复",
          triggeredBy: "paseo_ui",
        });
        timeoutMs = 45000;
        defaultOkMessage = "已恢复全部已休眠会话。";
        break;
      }

      case "create-task": {
        const req = input.createTask;
        const title = req?.title.trim() ?? "";
        if (!req || title.length === 0) return { ok: false, message: "请输入工单标题。" };
        const model = req.model.trim();
        if (model.length === 0) return { ok: false, message: "请输入或选择有效的模型 ID。" };
        url = `${serverUrl}/api/tasks`;
        method = "POST";
        const payload: Record<string, unknown> = {
          title,
          description: req.description.trim(),
          executionMode: req.executionMode,
          priority: Math.round(req.priority),
          autoMerge: req.autoMerge,
          adapterName: req.adapterName.trim(),
          model,
          publishImmediately: req.publishImmediately,
          dependencyIds: req.dependencyIds ?? [],
          tagIds: req.tagIds ?? [],
          requireWalkthrough: Boolean(req.requireWalkthrough),
        };
        if (req.verifyPreset && req.verifyPreset.trim().length > 0) {
          payload.verifyPreset = req.verifyPreset.trim();
        }
        if (typeof req.parentTaskId === "number" && req.parentTaskId > 0) {
          payload.parentTaskId = Math.round(req.parentTaskId);
        }
        if (req.workflowId && req.workflowId.trim().length > 0) {
          payload.workflowId = req.workflowId.trim();
        }
        if (req.workflowInputs && Object.keys(req.workflowInputs).length > 0) {
          payload.workflowInputs = req.workflowInputs;
        }
        body = JSON.stringify(payload);
        defaultOkMessage = "已创建工单。";
        break;
      }

      case "update-task": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        const req = input.updateTask;
        if (!req) return { ok: false, message: "缺少更新内容。" };
        url = `${serverUrl}/api/tasks/${input.taskId}`;
        method = "PUT";
        const payload: Record<string, unknown> = {};
        if (req.title !== undefined) payload.title = req.title.trim();
        if (req.description !== undefined) payload.description = req.description.trim();
        if (req.executionMode !== undefined) payload.executionMode = req.executionMode;
        if (req.workflowId !== undefined) payload.workflowId = req.workflowId ? req.workflowId.trim() : null;
        if (req.clearWorkflowId) payload.clearWorkflowId = true;
        if (req.workflowInputs !== undefined) payload.workflowInputs = req.workflowInputs;
        if (req.clearWorkflowInputs) payload.clearWorkflowInputs = true;
        if (req.priority !== undefined) payload.priority = Math.round(req.priority);
        if (req.autoMerge !== undefined) payload.autoMerge = req.autoMerge;
        if (req.adapterName !== undefined) payload.adapterName = req.adapterName.trim();
        if (req.model !== undefined) payload.model = req.model.trim();
        if (req.verifyPreset !== undefined) payload.verifyPreset = req.verifyPreset.trim();
        if (req.parentTaskId !== undefined) {
          if (req.parentTaskId === null) {
            payload.clearParentTaskId = true;
          } else {
            payload.parentTaskId = Math.round(req.parentTaskId);
          }
        }
        if (req.dependencyIds !== undefined) payload.dependencyIds = req.dependencyIds;
        if (req.tagIds !== undefined) payload.tagIds = req.tagIds;
        if (req.requireWalkthrough !== undefined) payload.requireWalkthrough = req.requireWalkthrough;
        if (typeof input.expectedRevision === "number" && input.expectedRevision > 0) {
          payload.expectedRevision = Math.round(input.expectedRevision);
        }
        body = JSON.stringify(payload);
        defaultOkMessage = `已更新工单 #${input.taskId}。`;
        break;
      }

      case "attach-session": {
        const sid = input.sessionId?.trim() ?? "";
        if (!sid) return { ok: false, message: "请输入现有会话 ID。" };
        url = `${serverUrl}/api/tasks/attach-session`;
        method = "POST";
        body = JSON.stringify({
          sessionId: sid,
          title: input.title?.trim() || undefined,
          description: input.description?.trim() || undefined,
          autoCompleteOnIdlePush: input.autoCompleteOnIdlePush ?? true,
        });
        defaultOkMessage = "已绑定现有会话为追踪工单。";
        break;
      }

      case "archive-batch": {
        const taskIds = (input.taskIds ?? []).filter((id) => Number.isFinite(id) && id > 0);
        if (taskIds.length === 0) return { ok: false, message: "没有可归档的工单。" };
        url = `${serverUrl}/api/tasks/archive-batch`;
        method = "POST";
        body = JSON.stringify({ taskIds, archived: input.archived ?? true });
        timeoutMs = 15000;
        defaultOkMessage = `已归档 ${taskIds.length} 条工单。`;
        break;
      }

      case "archive": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/archive`;
        method = "POST";
        body = JSON.stringify({
          archived: input.archived ?? true,
          includeSubtasks: Boolean(input.includeSubtasks),
        });
        timeoutMs = 15000;
        defaultOkMessage = input.archived === false ? `已恢复工单 #${input.taskId}。` : `已归档工单 #${input.taskId}。`;
        break;
      }

      case "approve-plan": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/approve-plan`;
        method = "POST";
        const approveBody: Record<string, unknown> = { launchNewSession: input.launchNewSession ?? true };
        if (typeof input.expectedRevision === "number" && input.expectedRevision > 0) {
          approveBody.expectedRevision = Math.round(input.expectedRevision);
        }
        if (input.expectedPlanSha256?.trim()) {
          approveBody.expectedPlanSha256 = input.expectedPlanSha256.trim();
        }
        body = JSON.stringify(approveBody);
        defaultOkMessage = `已批准工单 #${input.taskId} 方案并开工。`;
        break;
      }

      case "approve-expand": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/governance/expand-scope`;
        method = "POST";
        const expandBody: Record<string, unknown> = {
          ...(input.pendingRevisionId ? { pendingRevisionId: input.pendingRevisionId } : {}),
          ...(input.paths ? { paths: input.paths } : {}),
          ...(input.reason?.trim() ? { reason: input.reason.trim() } : {}),
          ...(input.approvalText?.trim() ? { approvalText: input.approvalText.trim() } : {}),
          ...(typeof input.allowExcludedOverride === "boolean"
            ? { allowExcludedOverride: input.allowExcludedOverride }
            : {}),
          ...(typeof input.expectedRevision === "number" ? { expectedRevision: Math.round(input.expectedRevision) } : {}),
        };
        body = JSON.stringify(expandBody);
        defaultOkMessage = `已批准工单 #${input.taskId} 扩范围申请${input.allowExcludedOverride ? "（含黑名单精确豁免）" : ""}。`;
        break;
      }

      case "submit-merge": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/submit-merge`;
        method = "POST";
        const submitPayload: Record<string, unknown> = {
          completionSummary: input.summary?.trim() || "手动送入交付队列",
        };
        if (typeof input.acknowledgeMessages === "boolean") {
          submitPayload.acknowledgeMessages = input.acknowledgeMessages;
        }
        if (typeof input.skipTestCheck === "boolean") {
          submitPayload.skipTestCheck = input.skipTestCheck;
        }
        if (input.selfReviewSummary?.trim()) {
          submitPayload.selfReviewSummary = input.selfReviewSummary.trim();
        }
        if (Array.isArray(input.reviewFindings)) {
          submitPayload.reviewFindings = input.reviewFindings;
        }
        body = JSON.stringify(submitPayload);
        defaultOkMessage = `工单 #${input.taskId} 已送入交付队列。`;
        break;
      }

      case "complete": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/complete`;
        method = "POST";
        body = JSON.stringify({ completionSummary: input.summary?.trim() || "手动标记完成" });
        defaultOkMessage = `工单 #${input.taskId} 已标记完成。`;
        break;
      }

      case "cancel": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/cancel`;
        method = "POST";
        body = JSON.stringify({
          cascadePolicy: input.cascadePolicy || "KeepDependentsBlocked",
          cleanupWorktree: Boolean(input.cleanupWorktree),
          reason: input.reason?.trim() || undefined,
        });
        defaultOkMessage = `已撤销工单 #${input.taskId}。`;
        break;
      }

      case "retry": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/retry`;
        method = "POST";
        body = JSON.stringify(input.retryMode ? { retryMode: input.retryMode } : {});
        defaultOkMessage = `工单 #${input.taskId} 已重新激活。`;
        break;
      }

      case "workflow-approval": {
        const runId = input.runId?.trim() ?? "";
        if (!runId) return { ok: false, message: "缺少工作流运行编号 runId。" };
        const approvalNonce = input.approvalNonce?.trim() ?? "";
        if (!approvalNonce) return { ok: false, message: "缺少审批凭证 approvalNonce。" };
        url = `${serverUrl}/api/workflows/runs/${encodeURIComponent(runId)}/approval`;
        method = "POST";
        const wfApprovalBody: Record<string, unknown> = {
          approved: Boolean(input.approved),
          approvalNonce,
          note: input.note?.trim() || undefined,
        };
        const expectedTaskRev = input.expectedTaskRevision ?? input.expectedRevision;
        if (typeof expectedTaskRev === "number" && expectedTaskRev > 0) {
          wfApprovalBody.expectedTaskRevision = Math.round(expectedTaskRev);
        }
        body = JSON.stringify(wfApprovalBody);
        defaultOkMessage = input.approved ? "已批准工作流人工审批。" : "已驳回当前工作流步骤。";
        break;
      }

      case "workflow-start-local": {
        const wfId = input.workflowId?.trim() ?? "";
        if (!wfId) return { ok: false, message: "缺少工作流模板 ID。" };
        url = `${serverUrl}/api/workflows/runs`;
        method = "POST";
        body = JSON.stringify({
          workflowId: wfId,
          inputs: input.workflowInputs && Object.keys(input.workflowInputs).length > 0 ? input.workflowInputs : undefined,
          adapterName: input.adapterName?.trim() || undefined,
          model: input.modelId?.trim() || undefined,
        });
        defaultOkMessage = `已启动轻量工作流 (${wfId})。`;
        break;
      }

      case "workflow-cancel-local": {
        const runId = input.runId?.trim() ?? "";
        if (!runId) return { ok: false, message: "缺少工作流运行编号 runId。" };
        url = `${serverUrl}/api/workflows/runs/${encodeURIComponent(runId)}/cancel`;
        method = "POST";
        body = JSON.stringify({ reason: input.reason?.trim() || "用户在 Paseo 面板取消轻量工作流" });
        defaultOkMessage = `已取消轻量工作流 ${runId}。`;
        break;
      }

      case "checkpoint-save": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/checkpoints`;
        method = "POST";
        body = JSON.stringify({ label: input.checkpointLabel?.trim() || undefined });
        timeoutMs = 15000;
        defaultOkMessage = `已为工单 #${input.taskId} 保存检查点。`;
        break;
      }

      case "checkpoint-rollback": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        const cpId = input.checkpointId?.trim() ?? "";
        if (!cpId) return { ok: false, message: "缺少检查点编号 checkpointId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/checkpoints/rollback`;
        method = "POST";
        body = JSON.stringify({
          checkpointId: cpId,
          ...(input.force ? { force: true } : {}),
        });
        timeoutMs = 15000;
        defaultOkMessage = `已将工单 #${input.taskId} 回滚至检查点 ${cpId}。`;
        break;
      }

      case "requeue": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/requeue`;
        method = "POST";
        body = JSON.stringify({ reason: input.reason?.trim() || "手动重置回排队" });
        defaultOkMessage = `工单 #${input.taskId} 已重置回排队。`;
        break;
      }

      case "force-wake": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/force-wake`;
        method = "POST";
        body = JSON.stringify({ reason: input.reason?.trim() || "用户手动强制唤醒" });
        defaultOkMessage = `已强制唤醒工单 #${input.taskId}。`;
        break;
      }

      case "send-message": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        const content = input.messageContent?.trim() ?? "";
        if (!content) return { ok: false, message: "请输入消息内容。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/messages`;
        method = "POST";
        body = JSON.stringify({
          senderRole: "User",
          kind: input.messageKind || "Instruction",
          content,
          attachmentIds: [],
        });
        defaultOkMessage = "消息已发送。";
        break;
      }

      case "steer-task": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        const content = input.messageContent?.trim() ?? "";
        if (!content) return { ok: false, message: "请输入补充指令内容。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/steer`;
        method = "POST";
        body = JSON.stringify({
          content,
          author: input.steerAuthor || "human",
          live: Boolean(input.steerLive),
          deliveryMode: input.steerDeliveryMode || (input.steerLive ? "LiveIfSupported" : "NextStepBoundary"),
          expectedRevision: input.expectedRevision,
        });
        defaultOkMessage = input.steerLive
          ? "已提交补充指令（若当前 Harness 不支持即时追发将自动安全降级入队）。"
          : "补充指令已排队，将在下一步骤边界生效。";
        break;
      }

      case "ack-messages": {
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/messages/ack`;
        method = "POST";
        body = "{}";
        defaultOkMessage = "已确认全部未读消息。";
        break;
      }

      case "write-task-file": {
        if (!input.taskId || !input.relativePath?.trim()) {
          return { ok: false, message: "缺少工单编号或文件路径。" };
        }
        const encoded = encodeTaskFilePath(input.relativePath.trim());
        url = `${serverUrl}/api/tasks/${input.taskId}/files/${encoded}`;
        method = "PUT";
        body = JSON.stringify({
          content: input.fileContent ?? "",
          markAsPlan: Boolean(input.markAsPlan),
          markAsWalkthrough: Boolean(input.markAsWalkthrough),
        });
        defaultOkMessage = `已保存文档 ${input.relativePath.trim()}。`;
        break;
      }

      case "update-runtime": {
        url = `${serverUrl}/api/runtime`;
        method = "PUT";
        const payload: Record<string, unknown> = {};
        if (typeof input.dispatchPaused === "boolean") payload.dispatchPaused = input.dispatchPaused;
        if (typeof input.queuesPaused === "boolean") payload.queuesPaused = input.queuesPaused;
        if (typeof input.maxConcurrency === "number") payload.maxConcurrency = input.maxConcurrency;
        if (typeof input.maxConcurrentTestRuns === "number") payload.maxConcurrentTestRuns = input.maxConcurrentTestRuns;
        if (typeof input.testMaxCpuCores === "number") payload.testMaxCpuCores = input.testMaxCpuCores;
        if (typeof input.clearMergeLock === "boolean") payload.clearMergeLock = input.clearMergeLock;
        body = JSON.stringify(payload);
        defaultOkMessage = input.clearMergeLock ? "已解除合并独占锁。" : "运行配置已更新。";
        break;
      }

      case "fast-forward-main":
        url = `${serverUrl}/api/maintenance/fast-forward-main`;
        method = "POST";
        body = JSON.stringify({ cleanUntracked: Boolean(input.cleanUntracked) });
        timeoutMs = 30000;
        defaultOkMessage = "已将本地 main 快进至远端。";
        break;

      case "probe-adapter": {
        const name = input.adapterName?.trim() ?? "";
        if (!name) return { ok: false, message: "缺少运行环境名称。" };
        url = `${serverUrl}/api/adapters/${encodeURIComponent(name)}/probe`;
        method = "POST";
        timeoutMs = 15000;
        defaultOkMessage = `已检测 ${name} 连接状态。`;
        break;
      }

      case "refresh-adapter-models": {
        const name = input.adapterName?.trim() ?? "";
        if (!name) return { ok: false, message: "缺少运行环境名称。" };
        url = `${serverUrl}/api/adapters/${encodeURIComponent(name)}/models/refresh`;
        method = "POST";
        timeoutMs = 15000;
        defaultOkMessage = `已刷新 ${name} 模型列表。`;
        break;
      }

      case "perf-set-enabled":
        url = `${serverUrl}/api/performance-plans/enabled`;
        method = "PUT";
        body = JSON.stringify({ enabled: Boolean(input.enabled) });
        defaultOkMessage = input.enabled ? "已启用自动性能计划。" : "已停用自动性能计划。";
        break;

      case "perf-apply-preset":
        if (!input.presetId) return { ok: false, message: "缺少预设 ID。" };
        url = `${serverUrl}/api/performance-plans/presets/${encodeURIComponent(input.presetId)}/apply`;
        method = "POST";
        body = JSON.stringify({ notify: Boolean(input.notify) });
        timeoutMs = 45000;
        defaultOkMessage = "已应用性能预设。";
        break;

      case "perf-save-preset":
        url = `${serverUrl}/api/performance-plans/presets`;
        method = "POST";
        body = JSON.stringify(input.preset ?? {});
        defaultOkMessage = "已保存性能预设。";
        break;

      case "perf-delete-preset":
        if (!input.presetId) return { ok: false, message: "缺少预设 ID。" };
        url = `${serverUrl}/api/performance-plans/presets/${encodeURIComponent(input.presetId)}`;
        method = "DELETE";
        defaultOkMessage = "已删除性能预设。";
        break;

      case "perf-save-rule":
        url = `${serverUrl}/api/performance-plans/rules`;
        method = "POST";
        body = JSON.stringify(input.rule ?? {});
        defaultOkMessage = "已保存定时计划规则。";
        break;

      case "perf-delete-rule":
        if (!input.ruleId) return { ok: false, message: "缺少规则 ID。" };
        url = `${serverUrl}/api/performance-plans/rules/${encodeURIComponent(input.ruleId)}`;
        method = "DELETE";
        defaultOkMessage = "已删除定时计划规则。";
        break;

      case "perf-toggle-rule":
        if (!input.ruleId) return { ok: false, message: "缺少规则 ID。" };
        url = `${serverUrl}/api/performance-plans/rules/${encodeURIComponent(input.ruleId)}/toggle`;
        method = "POST";
        body = JSON.stringify({ enabled: Boolean(input.enabled) });
        defaultOkMessage = input.enabled ? "已启用定时规则。" : "已停用定时规则。";
        break;

      case "perf-apply-template":
        url = `${serverUrl}/api/performance-plans/apply-template`;
        method = "POST";
        body = JSON.stringify({ replaceExisting: Boolean(input.replaceExisting) });
        defaultOkMessage = "已载入推荐作息预设与定时规则。";
        break;

      case "create-schedule":
        url = `${serverUrl}/api/schedules`;
        method = "POST";
        body = JSON.stringify(input.schedule ?? {});
        defaultOkMessage = "已创建定时任务。";
        break;

      case "update-schedule":
        if (!input.scheduleId) return { ok: false, message: "缺少定时任务 ID。" };
        url = `${serverUrl}/api/schedules/${input.scheduleId}`;
        method = "PUT";
        body = JSON.stringify(input.schedule ?? {});
        defaultOkMessage = "已更新定时任务。";
        break;

      case "delete-schedule":
        if (!input.scheduleId) return { ok: false, message: "缺少定时任务 ID。" };
        url = `${serverUrl}/api/schedules/${input.scheduleId}`;
        method = "DELETE";
        defaultOkMessage = "已删除定时任务。";
        break;

      case "toggle-schedule":
        if (!input.scheduleId) return { ok: false, message: "缺少定时任务 ID。" };
        url = `${serverUrl}/api/schedules/${input.scheduleId}/toggle`;
        method = "POST";
        body = JSON.stringify({ enabled: Boolean(input.enabled) });
        defaultOkMessage = input.enabled ? "已启用定时任务。" : "已停用定时任务。";
        break;

      case "trigger-schedule":
        if (!input.scheduleId) return { ok: false, message: "缺少定时任务 ID。" };
        url = `${serverUrl}/api/schedules/${input.scheduleId}/trigger`;
        method = "POST";
        timeoutMs = 20000;
        defaultOkMessage = "已手动触发定时任务。";
        break;

      case "clear-schedule-warning":
        if (!input.scheduleId) return { ok: false, message: "缺少定时任务 ID。" };
        url = `${serverUrl}/api/schedules/${input.scheduleId}/clear-warning`;
        method = "POST";
        defaultOkMessage = "已清除重入告警。";
        break;

      case "create-tag":
        url = `${serverUrl}/api/tags`;
        method = "POST";
        body = JSON.stringify(input.tag ?? {});
        defaultOkMessage = "已创建标签。";
        break;

      case "update-tag":
        if (!input.tagId) return { ok: false, message: "缺少标签 ID。" };
        url = `${serverUrl}/api/tags/${input.tagId}`;
        method = "PUT";
        body = JSON.stringify(input.tag ?? {});
        defaultOkMessage = "已更新标签。";
        break;

      case "delete-tag":
        if (!input.tagId) return { ok: false, message: "缺少标签 ID。" };
        url = `${serverUrl}/api/tags/${input.tagId}?policy=${encodeURIComponent(input.deletePolicy || "PromoteChildren")}`;
        method = "DELETE";
        defaultOkMessage = "已删除标签。";
        break;

      case "seed-default-tags":
        url = `${serverUrl}/api/tags/seed-defaults`;
        method = "POST";
        defaultOkMessage = "已导入默认标签。";
        break;

      case "save-model":
        url = `${serverUrl}/api/models`;
        method = "POST";
        body = JSON.stringify({
          adapterName: input.adapterName?.trim() || "paseo",
          modelId: input.modelId?.trim() || "",
          displayName: input.displayName?.trim() || "",
          description: input.description?.trim() || "",
        });
        defaultOkMessage = "已保存模型配置。";
        break;

      case "delete-model":
        if (!input.adapterName || !input.modelId) return { ok: false, message: "缺少环境或模型 ID。" };
        url = `${serverUrl}/api/models/${encodeURIComponent(input.adapterName)}/${encodeURIComponent(input.modelId)}`;
        method = "DELETE";
        defaultOkMessage = "已删除自定义模型。";
        break;

      case "cleanup-worktrees":
        url = `${serverUrl}/api/maintenance/worktrees/cleanup`;
        method = "POST";
        body = JSON.stringify({
          worktreePaths: input.worktreePaths ?? [],
          deleteBranches: Boolean(input.deleteBranches),
        });
        timeoutMs = 20000;
        defaultOkMessage = "已清理残留工作树。";
        break;

      case "extension-plan":
        url = `${serverUrl}/api/extensions/plan`;
        method = "POST";
        body = JSON.stringify({
          extensionRef: input.extensionRef ?? "",
          command: input.extensionCommand ?? "",
          input: input.extensionInput ?? {},
          taskId: input.taskId,
          ifRevision: input.expectedRevision,
        });
        defaultOkMessage = "扩展预检计划已签发。";
        break;

      case "extension-run":
        url = `${serverUrl}/api/extensions/run`;
        method = "POST";
        body = JSON.stringify({
          planId: input.extensionPlanId ?? "",
          key: input.extensionKey ?? "",
        });
        timeoutMs = 60000;
        defaultOkMessage = "扩展计划已执行完成。";
        break;

      case "extension-verify":
        url = `${serverUrl}/api/extensions/verify`;
        method = "POST";
        body = JSON.stringify({
          jobId: input.extensionJobId,
          key: input.extensionKey,
        });
        defaultOkMessage = "产物独立回读核验已完成。";
        break;

      case "publish":
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/publish`;
        body = JSON.stringify({});
        defaultOkMessage = `工单 #${input.taskId} 已发布。`;
        break;

      case "start-now":
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/start-now`;
        body = JSON.stringify({});
        defaultOkMessage = `工单 #${input.taskId} 已手动开始执行。`;
        break;

      case "switch-new-session":
        if (!input.taskId) return { ok: false, message: "缺少工单编号 taskId。" };
        url = `${serverUrl}/api/tasks/${input.taskId}/switch-new-session`;
        body = JSON.stringify({});
        defaultOkMessage = `工单 #${input.taskId} 已切换至新会话。`;
        break;

      default: {
        const _exhaustive: never = input.action;
        return { ok: false, message: `不支持的操作类型：${String(_exhaustive)}` };
      }
    }

    const response = await fetchWithTimeout(
      url,
      {
        method,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body,
      },
      timeoutMs,
    );

    const text = await response.text();
    let parsed: Record<string, unknown> | null = null;
    if (text) {
      try {
        parsed = JSON.parse(text) as Record<string, unknown>;
      } catch {
        parsed = null;
      }
    }

    if (!response.ok) {
      const errMsg = parsed && typeof parsed.error === "string" ? parsed.error : text.slice(0, 200);
      const details = asRecord(parsed?.details);
      const errorCode = asNullableString(parsed?.code);
      const expectedRevision = asNullableNumber(parsed?.expectedRevision) ?? asNullableNumber(details?.expectedRevision);
      const currentRevision = asNullableNumber(parsed?.currentRevision) ?? asNullableNumber(details?.currentRevision);
      const rawDiverged = Array.isArray(parsed?.divergedFiles)
        ? parsed?.divergedFiles
        : Array.isArray(details?.divergedFiles)
          ? details?.divergedFiles
          : undefined;
      return {
        ok: false,
        message: `操作失败（HTTP ${response.status}）：${errMsg}`,
        errorCode,
        expectedRevision,
        currentRevision,
        divergedFiles: rawDiverged ? rawDiverged.map(String) : undefined,
      };
    }

    if (
      input.action === "update_check" ||
      input.action === "update_apply" ||
      input.action === "update_cancel" ||
      input.action === "update_dismiss_result"
    ) {
      const updateStatus = parseUpdateStatus(parsed);
      let msg = defaultOkMessage;
      if (input.action === "update_check" && updateStatus) {
        if (updateStatus.state === "Failed" && updateStatus.errorMessage) {
          return { ok: false, message: `检查更新失败：${updateStatus.errorMessage}`, updateStatus };
        }
        if (updateStatus.lastCheck) {
          msg = updateStatus.lastCheck.hasUpdate
            ? `发现新版本 ${updateStatus.lastCheck.latestVersion}`
            : "当前已是最新版本。";
        }
      } else if (input.action === "update_apply" && updateStatus) {
        if (updateStatus.state === "Failed" && updateStatus.errorMessage) {
          return { ok: false, message: `更新失败：${updateStatus.errorMessage}`, updateStatus };
        }
        msg = updateStatus.stageMessage || "已启动一键热更新。";
      }
      return { ok: true, message: msg, updateStatus };
    }

    if (input.action === "hibernate") {
      const hibernateReport = parseHibernateReport(parsed);
      if (hibernateReport) {
        const manualCount = hibernateReport.manualStopRequired.length;
        const mergeCount = hibernateReport.pendingMerges.length;
        const warnParts: string[] = [];
        if (manualCount > 0) warnParts.push(`${manualCount} 个会话需手动停止`);
        if (mergeCount > 0) warnParts.push(`${mergeCount} 个在途合并尚未结束`);
        const suffix = hibernateReport.safeToShutdown
          ? "当前可安全关机。"
          : `暂不可直接关机（${warnParts.join("、") || "请刷新确认"}）。`;
        return {
          ok: true,
          message: `💤 已休眠 ${hibernateReport.pausedRepoCount} 个仓库，挂起 ${hibernateReport.suspendedTaskCount} 个会话。${suffix}`,
          hibernateReport,
        };
      }
    }

    if (input.action === "resume") {
      const resumeReport = parseResumeReport(parsed);
      if (resumeReport) {
        const parts: string[] = [];
        if (resumeReport.resumedInPlaceCount > 0) parts.push(`原地续跑 ${resumeReport.resumedInPlaceCount}`);
        if (resumeReport.resumedFreshSessionCount > 0) parts.push(`新会话续跑 ${resumeReport.resumedFreshSessionCount}`);
        if (resumeReport.deferredByConcurrencyCount > 0) parts.push(`并发延后 ${resumeReport.deferredByConcurrencyCount}`);
        const detail = parts.length > 0 ? `（${parts.join("、")}）` : "";
        const errSuffix = resumeReport.errors.length > 0 ? `，另有 ${resumeReport.errors.length} 项异常` : "";
        return {
          ok: resumeReport.errors.length === 0,
          message: `▶ 已恢复 ${resumeReport.resumedRepoCount} 个仓库${detail}${errSuffix}。`,
          resumeReport,
        };
      }
    }

    if (parsed && (parsed.blockedByUnreadMessages === true || parsed.blockedByMissingTestVerification === true)) {
      const blockedMsg = typeof parsed.message === "string" && parsed.message.trim().length > 0
        ? parsed.message
        : "提交被门禁拦截，请先确认未读紧急指令或完成托管测试验证。";
      return { ok: false, message: blockedMsg };
    }

    if (input.action === "extension-plan" && parsed) {
      const extensionPlan = parsed as unknown as ExtensionPlan;
      return {
        ok: true,
        message: extensionPlan.previewSummary || defaultOkMessage,
        extensionPlan,
      };
    }

    if (input.action === "extension-run" && parsed) {
      const extensionJob = parsed as unknown as ExtensionJob;
      return {
        ok: true,
        message: extensionJob.summary || defaultOkMessage,
        extensionJob,
      };
    }

    if (input.action === "extension-verify" && parsed) {
      const extensionVerify = parsed as unknown as ExtensionVerifyResult;
      return {
        ok: true,
        message: extensionVerify.summary || defaultOkMessage,
        extensionVerify,
      };
    }

    if (parsed && typeof parsed.message === "string" && parsed.message.trim().length > 0) {
      return { ok: true, message: parsed.message };
    }
    if (input.action === "checkpoint-save" && parsed && typeof parsed.checkpointId === "string") {
      return { ok: true, message: `已保存检查点 ${parsed.checkpointId}。` };
    }
    if (input.action === "checkpoint-rollback" && parsed && typeof parsed.checkpointId === "string") {
      const restored = Array.isArray(parsed.restoredFiles) ? parsed.restoredFiles.length : 0;
      const deleted = Array.isArray(parsed.deletedFiles) ? parsed.deletedFiles.length : 0;
      return { ok: true, message: `已回滚至检查点 ${parsed.checkpointId}（恢复 ${restored}、删除 ${deleted} 个文件）。` };
    }
    if (input.action === "create-task" && parsed && typeof parsed.id === "number" && parsed.id > 0) {
      return { ok: true, message: `已创建工单 #${parsed.id}。` };
    }
    if (input.action === "attach-session" && parsed && typeof parsed.id === "number" && parsed.id > 0) {
      return { ok: true, message: `已绑定会话为工单 #${parsed.id}。` };
    }
    if (input.action === "archive-batch" && parsed && typeof parsed.archivedTaskCount === "number") {
      return { ok: true, message: `已归档 ${parsed.archivedTaskCount} 条工单。` };
    }
    if (input.action === "cleanup-worktrees" && parsed && typeof parsed.cleaned === "number") {
      return { ok: true, message: `已清理 ${parsed.cleaned} 个残留工作树。` };
    }
    if (parsed && parsed.record && typeof parsed.record === "object") {
      const rec = parsed.record as Record<string, unknown>;
      const presetName = asString(rec.presetName);
      const summary = asString(rec.summary);
      const err = asNullableString(rec.errorMessage);
      if (presetName) {
        return {
          ok: asBoolean(rec.succeeded, true),
          message: err ? `预设「${presetName}」部分失败：${err}` : `已应用预设「${presetName}」：${summary}`,
        };
      }
    }

    return { ok: true, message: defaultOkMessage };
  } catch (err) {
    const message = err instanceof Error ? err.message : "请求失败";
    return { ok: false, message };
  }
}
