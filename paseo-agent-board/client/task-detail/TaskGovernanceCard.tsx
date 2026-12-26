import { type PluginScreenProps, useRpc } from "@getpaseo/plugin/client";
import type { RpcInput } from "@getpaseo/plugin";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Text, TextInput, View } from "react-native";
import {
  type BoardTask,
  type TaskGovernanceSummary,
  queryBoardDataRpc,
  type runBoardActionRpc,
} from "../../shared/board";
import {
  BoardButton,
  ChipButton,
  SCOPE_REVISION_STATUS_LABELS,
  getInputStyle,
} from "../ui-primitives";

type ActionPayload = RpcInput<typeof runBoardActionRpc>;

export function TaskGovernanceCard({
  task,
  govSummary,
  isTerminal,
  busy,
  theme,
  onAction,
  onInvalidate,
}: {
  task: BoardTask;
  govSummary: TaskGovernanceSummary | null;
  isTerminal: boolean;
  busy: boolean;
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

  const [overrideByReqId, setOverrideByReqId] = useState<Record<number, boolean>>({});
  const [approvalTextByReqId, setApprovalTextByReqId] = useState<Record<number, string>>({});

  const shouldFetchGovernance = Boolean(
    govSummary?.pendingExpandCount ||
      govSummary?.scopeRevision ||
      govSummary?.excludedScopeCount ||
      isTerminal ||
      task.status === "Failed",
  );
  const governanceQuery = useQuery({
    queryKey: ["agentboard", "governance", task.id],
    queryFn: () => runQuery({ kind: "governance", taskId: task.id }),
    enabled: shouldFetchGovernance,
    refetchInterval: !isTerminal ? 6000 : false,
  });

  const govDetail = governanceQuery.data?.governance ?? null;
  const revisions = govDetail?.scopeRevisions ?? [];
  const pendingRevs = govDetail?.pendingScopeRevisions ?? revisions.filter((r) => r.status === "Pending");
  const historyRevs = revisions.filter((r) => r.status !== "Pending");
  const pendingCount = govSummary?.pendingExpandCount ?? pendingRevs.length;

  if (pendingCount <= 0 && pendingRevs.length === 0 && historyRevs.length === 0) {
    return null;
  }

  return (
    <View
      style={{
        padding: 10,
        borderRadius: 8,
        backgroundColor: colors.surface0,
        borderWidth: 1,
        borderColor: pendingCount > 0 ? "#f59e0b" : colors.border,
        gap: 8,
      }}
    >
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
        <Text style={{ color: pendingCount > 0 ? "#d97706" : colors.foreground, fontSize: 12, fontWeight: "700" }}>
          {pendingCount > 0
            ? `⚠ 待审批扩范围申请 (${pendingCount} · r${task.revision ?? 1})`
            : `🛡 范围变更与豁免记录 (${historyRevs.length} · r${task.revision ?? 1})`}
        </Text>
        <BoardButton label="刷新" size="xs" theme={theme} onPress={() => void governanceQuery.refetch()} />
      </View>
      {pendingRevs.map((req) => {
        const overrideChecked = overrideByReqId[req.id] ?? Boolean(req.isExcludedOverride);
        const approvalDraft = approvalTextByReqId[req.id] ?? "";
        return (
          <View
            key={req.id}
            style={{
              padding: 8,
              borderRadius: 6,
              backgroundColor: colors.surface1,
              borderWidth: 1,
              borderColor: "#f59e0b88",
              gap: 6,
            }}
          >
            <Text style={{ color: colors.foreground, fontSize: 11.5, fontWeight: "600" }}>
              申请 #{req.id} · [{SCOPE_REVISION_STATUS_LABELS[req.status] ?? req.status}]
              {req.isExcludedOverride ? " [黑名单精确豁免]" : ""} · {req.addedPaths.join(", ")}
            </Text>
            {req.reason ? (
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>理由：{req.reason}</Text>
            ) : null}
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
              <ChipButton
                label={overrideChecked ? "☑ 允许黑名单精确豁免" : "☐ 允许黑名单精确豁免"}
                active={overrideChecked}
                theme={theme}
                onPress={() => setOverrideByReqId((prev) => ({ ...prev, [req.id]: !overrideChecked }))}
              />
              <BoardButton
                label="✓ 批准扩范围"
                variant="success"
                size="xs"
                disabled={busy}
                theme={theme}
                onPress={() => {
                  const effectiveText =
                    approvalDraft.trim() || (overrideChecked ? "人工在 Paseo 面板批准黑名单精确豁免" : undefined);
                  onAction(
                    {
                      action: "approve-expand",
                      taskId: task.id,
                      pendingRevisionId: req.id,
                      allowExcludedOverride: overrideChecked,
                      approvalText: effectiveText,
                      expectedRevision: task.revision,
                    },
                    onInvalidate,
                  );
                }}
              />
            </View>
            <TextInput
              value={approvalDraft}
              onChangeText={(txt) => setApprovalTextByReqId((prev) => ({ ...prev, [req.id]: txt }))}
              placeholder="审批意见/豁免依据（开启豁免时必填）..."
              placeholderTextColor={colors.foregroundMuted}
              style={{ ...inputStyle, fontSize: 11 }}
            />
          </View>
        );
      })}
      {historyRevs.slice().reverse().map((rev) => (
        <View
          key={rev.id}
          style={{
            padding: 7,
            borderRadius: 6,
            backgroundColor: colors.surface1,
            borderWidth: 1,
            borderColor: colors.border,
            gap: 2,
          }}
        >
          <Text style={{ color: colors.foreground, fontSize: 11, fontWeight: "600" }}>
            #{rev.id}
            {rev.revision > 0 ? ` · Rev.${rev.revision}` : ""} · [{SCOPE_REVISION_STATUS_LABELS[rev.status] ?? rev.status}]
            {rev.isExcludedOverride ? " [黑名单精确豁免]" : ""} · {rev.addedPaths.join(", ")}
          </Text>
          {rev.approvalText || rev.reason ? (
            <Text style={{ color: colors.foregroundMuted, fontSize: 10.5 }}>
              {rev.approvalText || rev.reason}
            </Text>
          ) : null}
        </View>
      ))}
    </View>
  );
}
