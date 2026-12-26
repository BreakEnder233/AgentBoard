import { type PluginScreenProps, useRpc } from "@getpaseo/plugin/client";
import type { RpcInput } from "@getpaseo/plugin";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Text, TextInput, View } from "react-native";
import {
  type BoardTask,
  queryBoardDataRpc,
  type runBoardActionRpc,
} from "../../shared/board";
import { BoardButton, formatShortTime, getInputStyle } from "../ui-primitives";

type ActionPayload = RpcInput<typeof runBoardActionRpc>;

export function TaskCheckpointsCard({
  task,
  compact,
  busy,
  rollbackForbidden,
  theme,
  onAction,
  onInvalidate,
}: {
  task: BoardTask;
  compact: boolean;
  busy: boolean;
  rollbackForbidden: boolean;
  theme: PluginScreenProps["theme"];
  onAction: (
    payload: ActionPayload,
    onDone?: (res?: { ok: boolean; errorCode?: string | null; divergedFiles?: string[]; message?: string }) => void,
  ) => void;
  onInvalidate: () => void;
}) {
  const colors = theme.colors;
  const inputStyle = getInputStyle(theme);
  const runQuery = useRpc(queryBoardDataRpc);

  const [cpLabel, setCpLabel] = useState("");
  const [selectedCpDiffId, setSelectedCpDiffId] = useState<string | null>(null);
  const [divergedRollback, setDivergedRollback] = useState<{
    checkpointId: string;
    message: string;
    divergedFiles: string[];
  } | null>(null);

  useEffect(() => {
    setSelectedCpDiffId(null);
    setDivergedRollback(null);
  }, [task.id]);

  const checkpointsQuery = useQuery({
    queryKey: ["agentboard", "checkpoints", task.id],
    queryFn: () => runQuery({ kind: "checkpoints", taskId: task.id }),
  });

  const checkpointDiffQuery = useQuery({
    queryKey: ["agentboard", "checkpointDiff", task.id, selectedCpDiffId ?? ""],
    queryFn: () =>
      runQuery({
        kind: "checkpoint-diff",
        taskId: task.id,
        fromCheckpointId: selectedCpDiffId ?? undefined,
        maxBytes: 32768,
      }),
    enabled: selectedCpDiffId !== null,
  });

  return (
    <View style={{ padding: 10, borderRadius: 8, backgroundColor: colors.surface0, borderWidth: 1, borderColor: colors.border, gap: 8 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
        <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>
          检查点 (Checkpoints · {(checkpointsQuery.data?.checkpoints ?? []).length})
        </Text>
        <View style={{ flexDirection: "row", gap: 6 }}>
          <BoardButton label="基线累计 Diff" size="xs" theme={theme} onPress={() => setSelectedCpDiffId("")} />
          <BoardButton label="刷新" size="xs" theme={theme} onPress={() => void checkpointsQuery.refetch()} />
        </View>
      </View>

      <View style={{ flexDirection: compact ? "column" : "row", gap: 6 }}>
        <TextInput
          value={cpLabel}
          onChangeText={setCpLabel}
          placeholder="检查点标签（可选，如 before-refactor）"
          placeholderTextColor={colors.foregroundMuted}
          style={{ ...inputStyle, flex: 1 }}
        />
        <BoardButton
          label="+ 保存检查点"
          variant="primary"
          size="xs"
          disabled={busy}
          theme={theme}
          onPress={() =>
            onAction(
              { action: "checkpoint-save", taskId: task.id, checkpointLabel: cpLabel.trim() || undefined },
              () => {
                setCpLabel("");
                void checkpointsQuery.refetch();
              },
            )
          }
        />
      </View>

      {rollbackForbidden ? (
        <Text style={{ color: "#d97706", fontSize: 11 }}>
          🔒 当前为 {task.executionMode === "PlanOnly" ? "PlanOnly 只读方案" : "只读/并行活跃工作流步骤"}，禁止执行检查点回滚。
        </Text>
      ) : null}

      {checkpointsQuery.isLoading ? (
        <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>正在读取检查点列表…</Text>
      ) : checkpointsQuery.data && !checkpointsQuery.data.ok ? (
        <Text style={{ color: "#ef4444", fontSize: 11 }}>{checkpointsQuery.data.error || "读取检查点失败"}</Text>
      ) : (checkpointsQuery.data?.checkpoints ?? []).length === 0 ? (
        <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>暂无检查点记录。</Text>
      ) : (
        <View style={{ gap: 5 }}>
          {(checkpointsQuery.data?.checkpoints ?? []).map((cp) => (
            <View
              key={cp.checkpointId}
              style={{
                padding: 7,
                borderRadius: 6,
                backgroundColor: colors.surface1,
                borderWidth: 1,
                borderColor: selectedCpDiffId === cp.checkpointId ? colors.foreground : colors.border,
                gap: 4,
              }}
            >
              <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
                <Text style={{ color: colors.foreground, fontSize: 11, fontWeight: "700" }}>
                  {cp.checkpointId}
                  {cp.label ? ` · ${cp.label}` : ""}
                </Text>
                <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
                  {cp.changedFileCount} 文件 · {formatShortTime(cp.createdAtUtc)}
                </Text>
              </View>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
                <BoardButton
                  label="查看 Diff"
                  size="xs"
                  theme={theme}
                  onPress={() => setSelectedCpDiffId(cp.checkpointId)}
                />
                <BoardButton
                  label="↺ 回滚到此检查点"
                  variant="warn"
                  size="xs"
                  disabled={busy || rollbackForbidden}
                  theme={theme}
                  onPress={() =>
                    onAction(
                      { action: "checkpoint-rollback", taskId: task.id, checkpointId: cp.checkpointId },
                      (res) => {
                        if (res && !res.ok && res.errorCode === "WORKSPACE_DIVERGED") {
                          setDivergedRollback({
                            checkpointId: cp.checkpointId,
                            message: res.message || "工作区存在分叉改动，请确认后强制回滚。",
                            divergedFiles: res.divergedFiles ?? [],
                          });
                          return;
                        }
                        setDivergedRollback(null);
                        onInvalidate();
                      },
                    )
                  }
                />
              </View>
            </View>
          ))}
        </View>
      )}

      {divergedRollback ? (
        <View
          style={{
            padding: 8,
            borderRadius: 6,
            backgroundColor: "#ef444418",
            borderWidth: 1,
            borderColor: "#ef4444",
            gap: 6,
          }}
        >
          <Text style={{ color: "#ef4444", fontSize: 11.5, fontWeight: "700" }}>
            ⚠ 工作区分叉冲突（409 WORKSPACE_DIVERGED · {divergedRollback.checkpointId}）
          </Text>
          <Text style={{ color: colors.foreground, fontSize: 11 }}>{divergedRollback.message}</Text>
          {divergedRollback.divergedFiles.length > 0 ? (
            <View style={{ gap: 2 }}>
              {divergedRollback.divergedFiles.slice(0, 10).map((f) => (
                <Text key={f} style={{ color: colors.foregroundMuted, fontSize: 10.5 }}>
                  • {f}
                </Text>
              ))}
            </View>
          ) : null}
          <View style={{ flexDirection: "row", justifyContent: "flex-end", gap: 6 }}>
            <BoardButton label="取消" size="xs" theme={theme} onPress={() => setDivergedRollback(null)} />
            <BoardButton
              label="确认强制回滚"
              variant="danger"
              size="xs"
              disabled={busy}
              theme={theme}
              onPress={() =>
                onAction(
                  {
                    action: "checkpoint-rollback",
                    taskId: task.id,
                    checkpointId: divergedRollback.checkpointId,
                    force: true,
                  },
                  () => {
                    setDivergedRollback(null);
                    onInvalidate();
                  },
                )
              }
            />
          </View>
        </View>
      ) : null}

      {selectedCpDiffId !== null ? (
        <View style={{ padding: 8, borderRadius: 6, backgroundColor: colors.surface1, borderWidth: 1, borderColor: colors.border, gap: 4 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <Text style={{ color: colors.foreground, fontSize: 11, fontWeight: "700" }}>
              检查点 Diff ({selectedCpDiffId || "基线累计"})
            </Text>
            <BoardButton label="关闭" size="xs" theme={theme} onPress={() => setSelectedCpDiffId(null)} />
          </View>
          {checkpointDiffQuery.isLoading ? (
            <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>正在计算 Diff…</Text>
          ) : checkpointDiffQuery.data?.checkpointDiff ? (
            <>
              <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
                模式：{checkpointDiffQuery.data.checkpointDiff.mode} · 文件 {checkpointDiffQuery.data.checkpointDiff.files.length} · +
                {checkpointDiffQuery.data.checkpointDiff.totalAddedLines} / -{checkpointDiffQuery.data.checkpointDiff.totalRemovedLines}
                {checkpointDiffQuery.data.checkpointDiff.truncated ? "（已截断）" : ""}
              </Text>
              <Text style={{ color: colors.foreground, fontSize: 10 }} selectable>
                {checkpointDiffQuery.data.checkpointDiff.unifiedDiff || "（无代码差异）"}
              </Text>
            </>
          ) : (
            <Text style={{ color: "#ef4444", fontSize: 11 }}>
              {checkpointDiffQuery.data?.error || "无法计算 Diff"}
            </Text>
          )}
        </View>
      ) : null}
    </View>
  );
}
