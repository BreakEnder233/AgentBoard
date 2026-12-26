import { type PluginScreenProps, useRpc } from "@getpaseo/plugin/client";
import type { RpcInput } from "@getpaseo/plugin";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { Text, View } from "react-native";
import { queryBoardDataRpc, runBoardActionRpc } from "../../shared/board";
import { BoardButton, PanelContainer } from "../ui-primitives";
import { formatUpdateVersion } from "./software-update-panel";

type ActionPayload = RpcInput<typeof runBoardActionRpc>;

/* ===================== 7.6 系统控制面板（重启 / 关闭） ===================== */
export function SystemControlPanel({
  theme,
  onClose,
}: {
  theme: PluginScreenProps["theme"];
  onClose: () => void;
}) {
  const colors = theme.colors;
  const queryClient = useQueryClient();
  const queryRpc = useRpc(queryBoardDataRpc);
  const actionRpc = useRpc(runBoardActionRpc);

  const [confirming, setConfirming] = useState<"restart" | "shutdown" | null>(null);
  const [waitingRestart, setWaitingRestart] = useState(false);
  const [stoppedNotice, setStoppedNotice] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const initialBootIdRef = useRef<string | null>(null);

  const statusQuery = useQuery({
    queryKey: ["agent-board", "system-status"],
    queryFn: () => queryRpc({ kind: "system_status" }),
    refetchInterval: waitingRestart ? 800 : false,
    retry: false,
  });

  const status = statusQuery.data?.ok ? (statusQuery.data.systemStatus ?? null) : null;

  useEffect(() => {
    const fetched = statusQuery.data?.ok ? statusQuery.data.systemStatus : null;
    if (!fetched) return;
    if (waitingRestart && initialBootIdRef.current && fetched.bootId && fetched.bootId !== initialBootIdRef.current) {
      setWaitingRestart(false);
      initialBootIdRef.current = null;
      setNotice({ ok: true, text: `AgentBoard 已重启完成（PID ${fetched.pid}）。` });
      void queryClient.invalidateQueries({ queryKey: ["agent-board"] });
    }
  }, [statusQuery.data, waitingRestart, queryClient]);

  const controlMutation = useMutation({
    mutationFn: (payload: ActionPayload) => actionRpc(payload),
    onSuccess: (res, vars) => {
      setConfirming(null);
      setNotice({ ok: res.ok, text: res.message });
      if (!res.ok) return;
      if (vars.action === "system_restart") {
        setStoppedNotice(false);
        setWaitingRestart(true);
      } else if (vars.action === "system_shutdown") {
        setWaitingRestart(false);
        setStoppedNotice(true);
        void queryClient.invalidateQueries({ queryKey: ["agent-board"] });
      }
    },
    onError: (err) => {
      setConfirming(null);
      setNotice({ ok: false, text: err instanceof Error ? err.message : "系统控制请求失败" });
    },
  });

  const busy = controlMutation.isPending || waitingRestart || Boolean(status?.isUpdating);

  return (
    <PanelContainer title="系统控制" subtitle="查看服务运行状态，重启或关闭本地 AgentBoard 服务" theme={theme} onClose={onClose}>
      <View style={{ gap: 8 }}>
        {status ? (
          <View
            style={{
              padding: 10,
              borderRadius: 8,
              borderWidth: 1,
              borderColor: colors.border,
              backgroundColor: colors.surface1,
              gap: 4,
            }}
          >
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
              <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>
                {formatUpdateVersion(status.version)} · {status.isDaemon ? "后台守护" : "前台运行"} · {status.installMode === "ReleaseBundle" ? "发行包" : "源码模式"}
              </Text>
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>PID {status.pid}</Text>
            </View>
            <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
              监听：{status.serverUrl} · 已加载仓库：{status.loadedRepositoryCount} 个
            </Text>
            <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
              活跃负载：{status.runningTaskCount} 进行中工单 · {status.activeMergeCount} 在途合并 · {status.activeTestCount} 在途测试
            </Text>
          </View>
        ) : statusQuery.isFetching ? (
          <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>正在读取系统状态...</Text>
        ) : (
          <Text style={{ color: "#ef4444", fontSize: 11 }}>
            {statusQuery.data?.error || "当前无法连接到 AgentBoard 服务。"}
          </Text>
        )}

        {status?.isUpdating ? (
          <Text style={{ color: "#f59e0b", fontSize: 11 }}>
            ⚠ 正在执行软件更新，已暂时禁用重启与关闭操作。
          </Text>
        ) : null}

        {waitingRestart ? (
          <View style={{ padding: 8, borderRadius: 6, backgroundColor: "#06b6d418", borderWidth: 1, borderColor: "#06b6d455" }}>
            <Text style={{ color: "#06b6d4", fontSize: 11, fontWeight: "600" }}>
              ⟳ 正在重启 AgentBoard 服务，等待新实例上线并自动重连...
            </Text>
          </View>
        ) : null}

        {stoppedNotice ? (
          <View style={{ padding: 8, borderRadius: 6, backgroundColor: "#f59e0b18", borderWidth: 1, borderColor: "#f59e0b55", gap: 4 }}>
            <Text style={{ color: "#f59e0b", fontSize: 11, fontWeight: "600" }}>
              AgentBoard 服务已发送关闭指令。重新启动服务后可点击「刷新状态」恢复。
            </Text>
          </View>
        ) : null}

        {notice ? (
          <Text style={{ color: notice.ok ? "#22c55e" : "#ef4444", fontSize: 11 }}>{notice.text}</Text>
        ) : null}

        {confirming ? (
          <View
            style={{
              padding: 10,
              borderRadius: 8,
              borderWidth: 1,
              borderColor: confirming === "shutdown" ? "#ef444466" : "#f59e0b66",
              backgroundColor: confirming === "shutdown" ? "#ef444412" : "#f59e0b12",
              gap: 8,
            }}
          >
            <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "600" }}>
              {confirming === "restart"
                ? "确认重启 AgentBoard 后台服务？服务将在数秒内重新上线。"
                : "确认关闭 AgentBoard 后台服务？关闭后看板将离线直到再次启动。"}
            </Text>
            <View style={{ flexDirection: "row", gap: 6 }}>
              <BoardButton
                label={confirming === "restart" ? "确认重启" : "确认关闭"}
                variant={confirming === "shutdown" ? "danger" : "primary"}
                size="xs"
                disabled={busy}
                theme={theme}
                onPress={() => {
                  if (confirming === "restart" && status) {
                    initialBootIdRef.current = status.bootId;
                  }
                  controlMutation.mutate({
                    action: confirming === "restart" ? "system_restart" : "system_shutdown",
                  });
                }}
              />
              <BoardButton label="取消" size="xs" theme={theme} onPress={() => setConfirming(null)} />
            </View>
          </View>
        ) : (
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            <BoardButton
              label="重启 AgentBoard"
              variant="primary"
              size="xs"
              disabled={busy || !status}
              theme={theme}
              onPress={() => {
                setNotice(null);
                setConfirming("restart");
              }}
            />
            <BoardButton
              label="关闭 AgentBoard"
              variant="danger"
              size="xs"
              disabled={busy || !status}
              theme={theme}
              onPress={() => {
                setNotice(null);
                setConfirming("shutdown");
              }}
            />
            <BoardButton
              label={statusQuery.isFetching ? "刷新中..." : "刷新状态"}
              size="xs"
              disabled={statusQuery.isFetching || waitingRestart}
              theme={theme}
              onPress={() => {
                setStoppedNotice(false);
                void statusQuery.refetch();
                void queryClient.invalidateQueries({ queryKey: ["agent-board"] });
              }}
            />
          </View>
        )}
      </View>
    </PanelContainer>
  );
}
