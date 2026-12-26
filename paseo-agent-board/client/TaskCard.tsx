import type { PluginScreenProps } from "@getpaseo/plugin/client";
import { Pressable, Text, View } from "react-native";
import type { BoardTag, BoardTask, SubtaskProgress } from "../shared/board";
import {
  BoardButton,
  STATUS_ACCENT,
  StatusBadge,
  TagChip,
  classifyTaskMergeFailure,
  shortHash,
} from "./ui-primitives";
import { formatShortWorkflowRef } from "./workflow-helpers";

export function TaskCard({
  task,
  depth,
  hasChildren,
  isExpanded,
  tags,
  unreadCount,
  isStale,
  workflowRunStatus,
  isTestingNow,
  subtaskProgress,
  canStartNow,
  highlighted,
  theme,
  busy,
  onPress,
  onToggleExpand,
  onAction,
}: {
  task: BoardTask;
  depth: number;
  hasChildren: boolean;
  isExpanded: boolean;
  tags: BoardTag[];
  unreadCount: number;
  isStale: boolean;
  workflowRunStatus?: string;
  isTestingNow?: boolean;
  subtaskProgress?: SubtaskProgress;
  canStartNow: boolean;
  highlighted?: boolean;
  theme: PluginScreenProps["theme"];
  busy: boolean;
  onPress: () => void;
  onToggleExpand: () => void;
  onAction: (action: "publish" | "approve-plan" | "retry" | "start-now" | "force-wake" | "complete" | "archive") => void;
}) {
  const colors = theme.colors;
  const isManualTask = task.executionMode === "Manual";
  const isHumanAction = task.status === "Waiting" && task.waitKind === "HumanAction";
  const isWorkflowTask = task.executionMode === "Workflow" || Boolean(task.workflowId || task.workflowRunId);
  const isWorkflowApproval = task.status === "Waiting" && task.waitKind === "WorkflowApproval";
  const isUserPaused = task.status === "Waiting" && task.waitKind === "UserPaused";
  const accent = isWorkflowApproval || isHumanAction
    ? (STATUS_ACCENT.PlanReady ?? "#f59e0b")
    : isUserPaused
      ? "#8b5cf6"
      : (STATUS_ACCENT[task.status] ?? colors.border);
  const isWorkflowVerifyPhase = isWorkflowTask && (workflowRunStatus === "WaitingVerify" || Boolean(isTestingNow));
  const isWorkflowServerPhase =
    isWorkflowTask &&
    (isWorkflowApproval ||
      isWorkflowVerifyPhase ||
      workflowRunStatus === "WaitingApproval" ||
      (task.status === "Running" && !task.sessionId));
  const effectiveStale = isWorkflowServerPhase || isUserPaused || isManualTask ? false : isStale;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={{
        marginLeft: Math.min(depth, 4) * 14,
        padding: 10,
        borderRadius: 8,
        backgroundColor: highlighted ? "#22c55e18" : colors.surface0,
        borderWidth: highlighted ? 1.5 : 1,
        borderColor: highlighted ? "#22c55e" : colors.border,
        borderLeftWidth: 3,
        borderLeftColor: highlighted ? "#22c55e" : accent,
        gap: 6,
      }}
    >
      {/* 标题行 */}
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 6 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6, flex: 1 }}>
          {hasChildren ? (
            <Pressable
              accessibilityRole="button"
              onPress={(e) => {
                e.stopPropagation?.();
                onToggleExpand();
              }}
              style={{
                width: 22,
                height: 22,
                borderRadius: 4,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: colors.surface1,
                borderWidth: 1,
                borderColor: colors.border,
              }}
            >
              <Text style={{ color: colors.foreground, fontSize: 11, fontWeight: "700" }}>
                {isExpanded ? "▾" : "▸"}
              </Text>
            </Pressable>
          ) : null}
          <Text style={{ color: colors.foreground, fontSize: 13, fontWeight: "600", flex: 1 }} numberOfLines={2}>
            #{task.id} {task.title}
          </Text>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
          <View style={{ paddingHorizontal: 5, paddingVertical: 1, borderRadius: 4, backgroundColor: colors.surface1, borderWidth: 1, borderColor: colors.border }}>
            <Text style={{ color: colors.foregroundMuted, fontSize: 10, fontWeight: "600" }}>
              r{task.revision ?? 1}
            </Text>
          </View>
          <StatusBadge status={task.status} waitKind={task.waitKind} theme={theme} />
        </View>
      </View>

      {/* 标签 & 告警徽标 */}
      {tags.length > 0 || unreadCount > 0 || effectiveStale || isWorkflowTask || isUserPaused || isManualTask || isHumanAction ? (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 5, alignItems: "center" }}>
          {tags.map((tag) => (
            <TagChip key={tag.id} tag={tag} />
          ))}
          {isManualTask ? (
            <View style={{ paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, backgroundColor: "#f59e0b22" }}>
              <Text style={{ color: "#d97706", fontSize: 10, fontWeight: "600" }}>👤 人工参与</Text>
            </View>
          ) : null}
          {isHumanAction ? (
            <View style={{ paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, backgroundColor: "#f59e0b22" }}>
              <Text style={{ color: "#d97706", fontSize: 10, fontWeight: "600" }}>
                ✋ 待人工处理{task.waitReason ? ` · ${task.waitReason.slice(0, 18)}` : ""}
              </Text>
            </View>
          ) : null}
          {isUserPaused ? (
            <View style={{ paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, backgroundColor: "#8b5cf622" }}>
              <Text style={{ color: "#8b5cf6", fontSize: 10, fontWeight: "600" }}>
                💤 已休眠{task.waitReason ? ` · ${task.waitReason.slice(0, 18)}` : " · 待恢复续跑"}
              </Text>
            </View>
          ) : null}
          {isWorkflowTask ? (
            <View style={{ paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, backgroundColor: "#6366f122" }}>
              <Text style={{ color: "#6366f1", fontSize: 10, fontWeight: "600" }}>
                WF:{formatShortWorkflowRef(task.workflowId) || "Workflow"}
              </Text>
            </View>
          ) : null}
          {isWorkflowVerifyPhase ? (
            <View style={{ paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, backgroundColor: "#3b82f622" }}>
              <Text style={{ color: "#3b82f6", fontSize: 10, fontWeight: "600" }}>Verify步骤</Text>
            </View>
          ) : !isWorkflowApproval && isWorkflowTask && task.workflowRunId && task.status === "Running" && !task.sessionId ? (
            <View style={{ paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, backgroundColor: "#64748b22" }}>
              <Text style={{ color: colors.foregroundMuted, fontSize: 10, fontWeight: "600" }}>流程调度中</Text>
            </View>
          ) : null}
          {unreadCount > 0 ? (
            <View style={{ paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, backgroundColor: "#3b82f622" }}>
              <Text style={{ color: "#3b82f6", fontSize: 10, fontWeight: "600" }}>💬 未读 {unreadCount}</Text>
            </View>
          ) : null}
          {effectiveStale ? (
            <View style={{ paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, backgroundColor: "#ef444422" }}>
              <Text style={{ color: "#ef4444", fontSize: 10, fontWeight: "600" }}>⚠ 会话疑似失联</Text>
            </View>
          ) : null}
        </View>
      ) : null}

      {/* 子单进度条 */}
      {subtaskProgress && subtaskProgress.effectiveTotalCount > 0 ? (
        <View style={{ gap: 3 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
              子单进度：{subtaskProgress.completedCount}/{subtaskProgress.effectiveTotalCount}（{subtaskProgress.completionPercent}%）
            </Text>
            {subtaskProgress.failedCount > 0 ? (
              <Text style={{ color: "#ef4444", fontSize: 10 }}>失败 {subtaskProgress.failedCount}</Text>
            ) : null}
          </View>
          <View style={{ height: 5, borderRadius: 3, backgroundColor: colors.surface1, overflow: "hidden" }}>
            <View
              style={{
                width: `${Math.min(100, Math.max(0, subtaskProgress.completionPercent))}%`,
                height: "100%",
                backgroundColor: subtaskProgress.failedCount > 0 ? "#ef4444" : "#22c55e",
              }}
            />
          </View>
        </View>
      ) : null}

      {/* 元数据行 */}
      <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
        {task.adapterName}/{task.model} · P{task.priority}
        {task.mergedCommitHash ? ` · ${shortHash(task.mergedCommitHash)}` : task.branchName ? ` · ${task.branchName}` : ""}
        {task.dependencyIds.length > 0 ? ` · 依赖 ${task.dependencyIds.map((d) => `#${d}`).join(",")}` : ""}
      </Text>

      {task.lastError ? (() => {
        const failureInfo = classifyTaskMergeFailure(task.lastError);
        return (
          <Text style={{ color: failureInfo?.isTransientNetwork ? "#d97706" : "#ef4444", fontSize: 11 }} numberOfLines={2}>
            {failureInfo?.isTransientNetwork ? `🌐 ${failureInfo.label}（代码无异常）：` : failureInfo ? `[${failureInfo.label}] ` : "错误："}
            {task.lastError}
          </Text>
        );
      })() : null}

      {/* 快捷操作按钮 */}
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 2 }}>
        {canStartNow ? (
          <BoardButton label="▶ 立即执行" variant="primary" size="xs" disabled={busy} theme={theme} onPress={() => onAction("start-now")} />
        ) : null}
        {task.status === "Draft" ? (
          <BoardButton label="发布" variant="primary" size="xs" disabled={busy} theme={theme} onPress={() => onAction("publish")} />
        ) : null}
        {task.status === "PlanReady" ? (
          <BoardButton label="✓ 批准开工" variant="success" size="xs" disabled={busy} theme={theme} onPress={() => onAction("approve-plan")} />
        ) : null}
        {isHumanAction ? (
          <BoardButton label="✓ 确认完成" variant="success" size="xs" disabled={busy} theme={theme} onPress={() => onAction("complete")} />
        ) : null}
        {task.status === "Waiting" &&
        task.waitKind !== "WorkflowApproval" &&
        task.waitKind !== "UserPaused" &&
        task.waitKind !== "HumanAction" ? (
          <BoardButton label="⚡ 强制唤醒" variant="warn" size="xs" disabled={busy} theme={theme} onPress={() => onAction("force-wake")} />
        ) : null}
        {task.status === "Failed" || task.status === "Cancelled" ? (
          <BoardButton label="↻ 重新激活" variant="primary" size="xs" disabled={busy} theme={theme} onPress={() => onAction("retry")} />
        ) : null}
        {task.isArchived ? (
          <BoardButton label="📤 取消归档" size="xs" disabled={busy} theme={theme} onPress={() => onAction("archive")} />
        ) : task.status === "Done" || task.status === "Cancelled" ? (
          <BoardButton label="📦 归档" size="xs" disabled={busy} theme={theme} onPress={() => onAction("archive")} />
        ) : null}
      </View>
    </Pressable>
  );
}
