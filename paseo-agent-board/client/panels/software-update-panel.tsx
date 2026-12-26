import { type PluginScreenProps, useRpc } from "@getpaseo/plugin/client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { Text, View } from "react-native";
import {
  type UpdateOperationState,
  type UpdateStatus,
  queryBoardDataRpc,
  runBoardActionRpc,
} from "../../shared/board";
import { BoardButton, ChipButton, PanelContainer } from "../ui-primitives";

/* ===================== 7.5 软件更新卡片与面板 ===================== */
const ACTIVE_UPDATE_STATES = new Set<UpdateOperationState>([
  "Checking",
  "Downloading",
  "Verifying",
  "Extracting",
  "Pulling",
  "Draining",
  "Switching",
]);

const CANCELLABLE_UPDATE_STATES = new Set<UpdateOperationState>([
  "Downloading",
  "Verifying",
  "Extracting",
  "Pulling",
  "Draining",
]);

export function formatUpdateVersion(v?: string | null): string {
  const s = (v ?? "").trim();
  if (!s) return "dev";
  if (/^v\d/i.test(s)) return s;
  if (/^\d/.test(s)) return `v${s}`;
  return s;
}

function formatUpdateBytes(bytes?: number | null): string {
  if (bytes === null || bytes === undefined || !Number.isFinite(bytes) || bytes < 0) return "-";
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  if (mb < 1024) return `${mb.toFixed(1)} MB`;
  return `${(mb / 1024).toFixed(2)} GB`;
}

export function SoftwareUpdateCard({ theme }: { theme: PluginScreenProps["theme"] }) {
  const colors = theme.colors;
  const queryClient = useQueryClient();
  const runQuery = useRpc(queryBoardDataRpc);
  const executeAction = useRpc(runBoardActionRpc);

  const [localStatus, setLocalStatus] = useState<UpdateStatus | null>(null);
  const [forceDuringMerge, setForceDuringMerge] = useState(false);
  const [applyInProgress, setApplyInProgress] = useState(false);
  const [waitingRestart, setWaitingRestart] = useState(false);
  const [notice, setNotice] = useState<{ text: string; isError: boolean } | null>(null);
  const initialBootIdRef = useRef<string | null>(null);
  const applyStartedAtRef = useRef<number | null>(null);

  const isStatusActive = localStatus ? ACTIVE_UPDATE_STATES.has(localStatus.state) : false;

  // 严格只读拉取本地更新状态（绝不自动触发外网检查）
  const statusQuery = useQuery({
    queryKey: ["agentboard", "updateStatus"],
    queryFn: () => runQuery({ kind: "update_status" }),
    refetchInterval: isStatusActive || applyInProgress || waitingRestart ? 1000 : false,
  });

  useEffect(() => {
    if (statusQuery.isError && applyInProgress) {
      setWaitingRestart(true);
    }
  }, [statusQuery.isError, applyInProgress]);

  useEffect(() => {
    const fetched = statusQuery.data?.updateStatus ?? null;
    if (!fetched) return;

    if ((applyInProgress || waitingRestart) && initialBootIdRef.current && fetched.bootId && fetched.bootId !== initialBootIdRef.current) {
      const startedAtMs = applyStartedAtRef.current;
      const rawResult = fetched.lastResult ?? null;
      const isFreshResult = (() => {
        if (!rawResult) return false;
        if (startedAtMs !== null && rawResult.finishedAtUtc) {
          const finishedMs = Date.parse(rawResult.finishedAtUtc);
          if (Number.isFinite(finishedMs) && finishedMs < startedAtMs - 5000) {
            return false;
          }
        }
        return true;
      })();
      const freshResult = isFreshResult ? rawResult : null;

      setLocalStatus(freshResult ? fetched : { ...fetched, lastResult: null });
      setApplyInProgress(false);
      setWaitingRestart(false);
      initialBootIdRef.current = null;
      applyStartedAtRef.current = null;
      void queryClient.invalidateQueries({ queryKey: ["agentboard", "snapshot"] });
      if (freshResult && (freshResult.rolledBack || !freshResult.succeeded)) {
        setNotice({
          text:
            freshResult.message
            || (freshResult.rolledBack
              ? `更新失败并已自动回滚至 ${formatUpdateVersion(freshResult.fromVersion)}`
              : `更新未成功（${formatUpdateVersion(freshResult.fromVersion)} → ${formatUpdateVersion(freshResult.toVersion)}）`),
          isError: true,
        });
      } else {
        setNotice({
          text: `已热更新至 ${formatUpdateVersion(freshResult?.toVersion ?? fetched.currentVersion)}`,
          isError: false,
        });
      }
      return;
    }

    setLocalStatus(fetched);

    if (fetched.state === "Switching") {
      if (!initialBootIdRef.current) initialBootIdRef.current = fetched.bootId;
      if (applyStartedAtRef.current === null) applyStartedAtRef.current = Date.now();
      setApplyInProgress(true);
      setWaitingRestart(true);
    } else if (ACTIVE_UPDATE_STATES.has(fetched.state) && fetched.state !== "Checking") {
      if (!initialBootIdRef.current) initialBootIdRef.current = fetched.bootId;
      if (applyStartedAtRef.current === null) applyStartedAtRef.current = Date.now();
      setApplyInProgress(true);
    } else if ((applyInProgress || waitingRestart) && !ACTIVE_UPDATE_STATES.has(fetched.state) && fetched.bootId === initialBootIdRef.current) {
      setApplyInProgress(false);
      setWaitingRestart(false);
      initialBootIdRef.current = null;
      applyStartedAtRef.current = null;
      if (fetched.state === "Failed" && fetched.errorMessage) {
        setNotice({ text: `更新失败：${fetched.errorMessage}`, isError: true });
      }
    }
  }, [statusQuery.data, applyInProgress, waitingRestart, queryClient]);

  const updateMutation = useMutation({
    mutationFn: executeAction,
    onSuccess: (res, variables) => {
      if (res.updateStatus) {
        setLocalStatus(res.updateStatus);
      }
      if (variables.action === "update_apply" && res.ok) {
        if (!initialBootIdRef.current && res.updateStatus?.bootId) {
          initialBootIdRef.current = res.updateStatus.bootId;
        }
        if (applyStartedAtRef.current === null) {
          applyStartedAtRef.current = Date.now();
        }
        setApplyInProgress(true);
        if (res.updateStatus?.state === "Switching") {
          setWaitingRestart(true);
        }
      } else if (variables.action === "update_cancel" && res.ok) {
        if (!res.updateStatus || !ACTIVE_UPDATE_STATES.has(res.updateStatus.state)) {
          setApplyInProgress(false);
          setWaitingRestart(false);
          initialBootIdRef.current = null;
          applyStartedAtRef.current = null;
        }
      }
      if (res.message) {
        setNotice({ text: res.message, isError: !res.ok });
      }
      void queryClient.invalidateQueries({ queryKey: ["agentboard", "updateStatus"] });
    },
    onError: (err, variables) => {
      if (variables.action === "update_apply") {
        setApplyInProgress(false);
        setWaitingRestart(false);
        initialBootIdRef.current = null;
        applyStartedAtRef.current = null;
      }
      setNotice({ text: err instanceof Error ? err.message : "更新操作失败", isError: true });
    },
  });

  const status = localStatus ?? statusQuery.data?.updateStatus ?? null;
  const active = Boolean(status && ACTIVE_UPDATE_STATES.has(status.state));
  const isBusy = updateMutation.isPending || active || applyInProgress || waitingRestart;
  const canCancel = Boolean(status && !waitingRestart && CANCELLABLE_UPDATE_STATES.has(status.state));
  const check = status?.lastCheck ?? null;
  const pct =
    status?.progressPercent !== null && status?.progressPercent !== undefined && Number.isFinite(status.progressPercent)
      ? Math.max(0, Math.min(100, status.progressPercent))
      : null;

  return (
    <View style={{ padding: 10, borderRadius: 8, backgroundColor: colors.surface0, borderWidth: 1, borderColor: colors.border, gap: 8 }}>
      <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
        <View style={{ gap: 2 }}>
          <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>
            软件更新 {status ? `· ${formatUpdateVersion(status.currentVersion)}` : ""}
          </Text>
          {status ? (
            <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
              {status.installMode === "ReleaseBundle" ? "预编译自包含包" : "Git 源码模式"}
              {status.currentCommit ? ` · ${status.currentCommit.slice(0, 8)}` : ""}
              {status.installMode === "GitSource" && status.gitBranch
                ? ` · ${status.gitBranch}${status.gitUpstream ? ` → ${status.gitUpstream}` : ""}`
                : ""}
            </Text>
          ) : null}
        </View>
        <BoardButton
          label={updateMutation.isPending && updateMutation.variables?.action === "update_check" ? "检查中..." : "检查更新"}
          size="xs"
          disabled={isBusy}
          theme={theme}
          onPress={() => {
            setNotice(null);
            updateMutation.mutate({ action: "update_check" });
          }}
        />
      </View>

      {status && status.installMode === "ReleaseBundle" ? (
        <Text style={{ color: colors.foregroundMuted, fontSize: 10 }} numberOfLines={2}>
          更新源：{status.effectiveFeedUrl || status.defaultFeedUrl || "默认 GitHub Releases"}
        </Text>
      ) : null}

      {status?.lastResult ? (
        <View
          style={{
            padding: 8,
            borderRadius: 6,
            backgroundColor: status.lastResult.rolledBack || !status.lastResult.succeeded ? "#ef444418" : "#22c55e18",
            borderWidth: 1,
            borderColor: status.lastResult.rolledBack || !status.lastResult.succeeded ? "#ef444466" : "#22c55e66",
            gap: 4,
          }}
        >
          <Text
            style={{
              color: status.lastResult.rolledBack || !status.lastResult.succeeded ? "#ef4444" : "#22c55e",
              fontSize: 11,
              fontWeight: "600",
            }}
          >
            {status.lastResult.rolledBack
              ? `上次更新失败并已回滚至 ${formatUpdateVersion(status.lastResult.fromVersion)}`
              : status.lastResult.succeeded
                ? `已更新：${formatUpdateVersion(status.lastResult.fromVersion)} → ${formatUpdateVersion(status.lastResult.toVersion)}`
                : "上次更新未完成"}
          </Text>
          {status.lastResult.message ? (
            <Text style={{ color: colors.foreground, fontSize: 11 }}>{status.lastResult.message}</Text>
          ) : null}
          <View style={{ flexDirection: "row", justifyContent: "flex-end" }}>
            <BoardButton
              label="知道了"
              size="xs"
              disabled={updateMutation.isPending}
              theme={theme}
              onPress={() => updateMutation.mutate({ action: "update_dismiss_result" })}
            />
          </View>
        </View>
      ) : null}

      {notice ? (
        <Text style={{ color: notice.isError ? "#ef4444" : "#22c55e", fontSize: 11 }}>{notice.text}</Text>
      ) : null}

      {status?.state === "Failed" && status.errorMessage ? (
        <Text style={{ color: "#ef4444", fontSize: 11 }}>更新失败：{status.errorMessage}</Text>
      ) : null}

      {active || waitingRestart ? (
        <View style={{ padding: 8, borderRadius: 6, backgroundColor: colors.surface1, borderWidth: 1, borderColor: colors.border, gap: 5 }}>
          <Text style={{ color: colors.foreground, fontSize: 11, fontWeight: "600" }}>
            {waitingRestart || status?.state === "Switching"
              ? "新版服务正在重启，预计 2~10 秒自动重连..."
              : status?.stageMessage || "正在更新..."}
          </Text>
          <View style={{ height: 6, borderRadius: 3, backgroundColor: colors.surface0, overflow: "hidden" }}>
            <View
              style={{
                width: `${pct !== null ? Math.max(4, pct) : 100}%`,
                height: "100%",
                backgroundColor: waitingRestart || status?.state === "Switching" ? "#06b6d4" : "#3b82f6",
              }}
            />
          </View>
          {status?.state === "Downloading" ? (
            <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
              {formatUpdateBytes(status.downloadedBytes)}
              {status.totalBytes ? ` / ${formatUpdateBytes(status.totalBytes)}` : ""}
              {pct !== null ? ` (${Math.round(pct)}%)` : ""}
            </Text>
          ) : null}
          {canCancel ? (
            <View style={{ flexDirection: "row", justifyContent: "flex-end" }}>
              <BoardButton
                label="取消更新"
                size="xs"
                disabled={updateMutation.isPending}
                theme={theme}
                onPress={() => updateMutation.mutate({ action: "update_cancel" })}
              />
            </View>
          ) : null}
        </View>
      ) : null}

      {check && !waitingRestart && status?.state !== "Switching" ? (
        check.hasUpdate ? (
          <View style={{ padding: 8, borderRadius: 6, backgroundColor: colors.surface1, borderWidth: 1, borderColor: colors.border, gap: 6 }}>
            <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "600" }}>
              发现新版本：{formatUpdateVersion(check.currentVersion)} → {formatUpdateVersion(check.latestVersion)}
              {check.assetSizeBytes ? ` (${formatUpdateBytes(check.assetSizeBytes)})` : ""}
            </Text>
            {check.releaseNotes ? (
              <Text style={{ color: colors.foregroundMuted, fontSize: 11, lineHeight: 16 }} numberOfLines={8}>
                {check.releaseNotes}
              </Text>
            ) : null}
            {status && (status.activeMergeCount > 0 || status.activeTestCount > 0) ? (
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                当前有 {status.activeMergeCount} 个在途合并、{status.activeTestCount} 个在途测试，默认等待排空后切换。
              </Text>
            ) : null}
            {!check.canApply ? (
              <Text style={{ color: "#f59e0b", fontSize: 11 }}>
                ⚠ 暂不可自动更新：{check.blockedReason || "工作区状态不满足更新条件"}
              </Text>
            ) : (
              <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                <ChipButton
                  label={forceDuringMerge ? "☑ 强制立即切换" : "☐ 等待在途队列排空"}
                  active={forceDuringMerge}
                  theme={theme}
                  onPress={() => setForceDuringMerge((v) => !v)}
                />
                <BoardButton
                  label="一键下载并热更新"
                  variant="primary"
                  size="xs"
                  disabled={isBusy}
                  theme={theme}
                  onPress={() => {
                    if (status) initialBootIdRef.current = status.bootId;
                    applyStartedAtRef.current = Date.now();
                    setNotice(null);
                    updateMutation.mutate({ action: "update_apply", forceDuringMerge });
                  }}
                />
              </View>
            )}
          </View>
        ) : (
          <Text style={{ color: "#22c55e", fontSize: 11 }}>
            ✓ 当前已是最新版本（{formatUpdateVersion(check.currentVersion)}）
          </Text>
        )
      ) : !active && !waitingRestart ? (
        <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
          点击「检查更新」手动查询最新版本（不在后台静默请求外网）。
        </Text>
      ) : null}
    </View>
  );
}

export function SoftwareUpdatePanel({
  theme,
  onClose,
}: {
  theme: PluginScreenProps["theme"];
  onClose: () => void;
}) {
  return (
    <PanelContainer title="软件更新" subtitle="手动检查版本并一键热更新 AgentBoard 服务" theme={theme} onClose={onClose}>
      <SoftwareUpdateCard theme={theme} />
    </PanelContainer>
  );
}
