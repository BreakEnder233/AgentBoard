import type { PluginScreenProps } from "@getpaseo/plugin/client";
import type { RpcInput } from "@getpaseo/plugin";
import { Text, View } from "react-native";
import { type BoardSnapshotOutput, runBoardActionRpc } from "../../shared/board";
import { BoardButton, PanelContainer } from "../ui-primitives";

type ActionPayload = RpcInput<typeof runBoardActionRpc>;

/* ===================== 1. 资源槽位与运行环境面板 ===================== */
export function ResourceAdaptersPanel({
  snapshot,
  theme,
  busy,
  onAction,
  onClose,
}: {
  snapshot: BoardSnapshotOutput;
  theme: PluginScreenProps["theme"];
  busy: boolean;
  onAction: (payload: ActionPayload) => void;
  onClose: () => void;
}) {
  const colors = theme.colors;
  const maxCpu = Math.max(1, snapshot.totalLogicalProcessors || 16);

  return (
    <PanelContainer
      title="资源槽位与运行环境"
      subtitle={`槽位 ${snapshot.activeSlotCount}/${snapshot.maxConcurrency} · 逻辑核 ${maxCpu}`}
      theme={theme}
      onClose={onClose}
    >
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        <StepperBox
          label="执行并发上限"
          valueText={`${snapshot.activeSlotCount} / ${snapshot.maxConcurrency}`}
          canDec={snapshot.maxConcurrency > 1}
          canInc={snapshot.maxConcurrency < 32}
          busy={busy}
          theme={theme}
          onDec={() => onAction({ action: "update-runtime", maxConcurrency: Math.max(1, snapshot.maxConcurrency - 1) })}
          onInc={() => onAction({ action: "update-runtime", maxConcurrency: Math.min(32, snapshot.maxConcurrency + 1) })}
        />
        <StepperBox
          label="测试并发上限"
          valueText={`${snapshot.maxConcurrentTestRuns}`}
          canDec={snapshot.maxConcurrentTestRuns > 1}
          canInc={snapshot.maxConcurrentTestRuns < 16}
          busy={busy}
          theme={theme}
          onDec={() =>
            onAction({ action: "update-runtime", maxConcurrentTestRuns: Math.max(1, snapshot.maxConcurrentTestRuns - 1) })
          }
          onInc={() =>
            onAction({ action: "update-runtime", maxConcurrentTestRuns: Math.min(16, snapshot.maxConcurrentTestRuns + 1) })
          }
        />
        <StepperBox
          label={`测试最大核数（共 ${maxCpu} 核）`}
          valueText={snapshot.testMaxCpuCores <= 0 ? "自动" : `${snapshot.testMaxCpuCores} 核`}
          canDec={snapshot.testMaxCpuCores > 0}
          canInc={snapshot.testMaxCpuCores < maxCpu}
          busy={busy}
          theme={theme}
          onDec={() => onAction({ action: "update-runtime", testMaxCpuCores: Math.max(0, snapshot.testMaxCpuCores - 1) })}
          onInc={() =>
            onAction({ action: "update-runtime", testMaxCpuCores: Math.min(maxCpu, snapshot.testMaxCpuCores + 1) })
          }
        />
      </View>

      <View style={{ gap: 6 }}>
        <Text style={{ color: colors.foregroundMuted, fontSize: 11, fontWeight: "700" }}>运行环境适配器</Text>
        {snapshot.adapters.map((ad) => (
          <View
            key={ad.name}
            style={{
              padding: 8,
              borderRadius: 6,
              backgroundColor: colors.surface0,
              borderWidth: 1,
              borderColor: colors.border,
              flexDirection: "row",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 8,
            }}
          >
            <View style={{ flex: 1, minWidth: 160, gap: 2 }}>
              <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "600" }}>
                {ad.isAvailable ? "● " : "○ "}
                {ad.displayName || ad.name}
                {ad.name === snapshot.defaultAdapter ? "（默认）" : ""}
              </Text>
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                {ad.statusSummary || (ad.isAvailable ? "可用" : "不可用")}
              </Text>
            </View>
            <View style={{ flexDirection: "row", gap: 6 }}>
              {ad.supportsLiveProbe ? (
                <BoardButton
                  label="检测连接"
                  size="xs"
                  disabled={busy}
                  theme={theme}
                  onPress={() => onAction({ action: "probe-adapter", adapterName: ad.name })}
                />
              ) : null}
              {ad.supportsDynamicModelSync ? (
                <BoardButton
                  label="刷新模型"
                  size="xs"
                  disabled={busy}
                  theme={theme}
                  onPress={() => onAction({ action: "refresh-adapter-models", adapterName: ad.name })}
                />
              ) : null}
            </View>
          </View>
        ))}
      </View>
    </PanelContainer>
  );
}

function StepperBox({
  label,
  valueText,
  canDec,
  canInc,
  busy,
  theme,
  onDec,
  onInc,
}: {
  label: string;
  valueText: string;
  canDec: boolean;
  canInc: boolean;
  busy: boolean;
  theme: PluginScreenProps["theme"];
  onDec: () => void;
  onInc: () => void;
}) {
  const colors = theme.colors;
  return (
    <View
      style={{
        minWidth: 145,
        paddingHorizontal: 10,
        paddingVertical: 8,
        borderRadius: 8,
        backgroundColor: colors.surface0,
        borderWidth: 1,
        borderColor: colors.border,
        gap: 4,
      }}
    >
      <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>{label}</Text>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
        <BoardButton label="-" size="xs" disabled={busy || !canDec} theme={theme} onPress={onDec} />
        <Text style={{ color: colors.foreground, fontSize: 13, fontWeight: "700" }}>{valueText}</Text>
        <BoardButton label="+" size="xs" disabled={busy || !canInc} theme={theme} onPress={onInc} />
      </View>
    </View>
  );
}
