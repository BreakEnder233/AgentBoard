import { type PluginScreenProps, useRpc } from "@getpaseo/plugin/client";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { queryBoardDataRpc } from "../shared/board";
import {
  BoardButton,
  ChipButton,
  STATUS_ACCENT,
  STATUS_LABELS,
  StatusBadge,
  formatDurationSeconds,
} from "./ui-primitives";

type RangePreset = "24h" | "7d" | "30d" | "all";

function computeRangeFromUtc(preset: RangePreset): string | undefined {
  if (preset === "all") return undefined;
  const now = Date.now();
  const hours = preset === "24h" ? 24 : preset === "7d" ? 24 * 7 : 24 * 30;
  return new Date(now - hours * 3600 * 1000).toISOString();
}

export function TimelineView({
  theme,
  compact,
  onSelectTask,
}: {
  theme: PluginScreenProps["theme"];
  compact: boolean;
  onSelectTask: (taskId: number) => void;
}) {
  const colors = theme.colors;
  const runQuery = useRpc(queryBoardDataRpc);
  const [range, setRange] = useState<RangePreset>("24h");
  const [includeArchived, setIncludeArchived] = useState(true);

  const fromUtc = useMemo(() => computeRangeFromUtc(range), [range]);

  const timelineQuery = useQuery({
    queryKey: ["agentboard", "timeline", range, includeArchived],
    queryFn: () => runQuery({ kind: "timeline", fromUtc, includeArchived }),
    refetchInterval: 10000,
  });

  const report = timelineQuery.data?.timeline ?? null;

  return (
    <View style={{ gap: 12 }}>
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 8,
        }}
      >
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
          {(
            [
              { key: "24h", label: "近 24 小时" },
              { key: "7d", label: "近 7 天" },
              { key: "30d", label: "近 30 天" },
              { key: "all", label: "全部" },
            ] as const
          ).map((item) => (
            <ChipButton
              key={item.key}
              label={item.label}
              active={range === item.key}
              theme={theme}
              onPress={() => setRange(item.key)}
            />
          ))}
        </View>
        <View style={{ flexDirection: "row", gap: 6, alignItems: "center" }}>
          <ChipButton
            label={includeArchived ? "☑ 包含已归档" : "☐ 仅活跃工单"}
            active={includeArchived}
            theme={theme}
            onPress={() => setIncludeArchived((v) => !v)}
          />
          <BoardButton label="刷新" size="xs" theme={theme} onPress={() => void timelineQuery.refetch()} />
        </View>
      </View>

      {timelineQuery.isLoading && !report ? (
        <Text style={{ color: colors.foregroundMuted, fontSize: 13 }}>正在加载时间线统计...</Text>
      ) : !report ? (
        <Text style={{ color: "#ef4444", fontSize: 13 }}>
          {timelineQuery.data?.error || "暂无时间线数据"}
        </Text>
      ) : (
        <>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            <MiniStat label="时间窗内工单" value={String(report.tasks.length)} theme={theme} />
            <MiniStat
              label="峰值并发 / 上限"
              value={`${report.peakActiveConcurrency} / ${report.maxConcurrency}`}
              theme={theme}
            />
            <MiniStat
              label="平均并发"
              value={report.averageActiveConcurrency.toFixed(2)}
              theme={theme}
            />
            {report.excludedArchivedTaskCount > 0 ? (
              <MiniStat label="已排除归档" value={String(report.excludedArchivedTaskCount)} theme={theme} />
            ) : null}
          </View>

          {report.stageSummaries.length > 0 ? (
            <View
              style={{
                padding: 10,
                borderRadius: 8,
                backgroundColor: colors.surface1,
                borderWidth: 1,
                borderColor: colors.border,
                gap: 6,
              }}
            >
              <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>各阶段平均耗时</Text>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                {report.stageSummaries.map((s) => (
                  <View
                    key={s.status}
                    style={{
                      paddingHorizontal: 10,
                      paddingVertical: 6,
                      borderRadius: 6,
                      backgroundColor: colors.surface0,
                      borderWidth: 1,
                      borderColor: colors.border,
                      minWidth: compact ? 130 : 150,
                    }}
                  >
                    <Text style={{ color: STATUS_ACCENT[s.status] ?? colors.foreground, fontSize: 11, fontWeight: "600" }}>
                      {STATUS_LABELS[s.status] ?? s.status}（{s.spanCount} 次）
                    </Text>
                    <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                      均 {formatDurationSeconds(s.averageSeconds)} · 最长 {formatDurationSeconds(s.maxSeconds)}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          ) : null}

          <View style={{ gap: 8 }}>
            {report.tasks.length === 0 ? (
              <Text style={{ color: colors.foregroundMuted, fontSize: 12 }}>该时间段内暂无工单记录。</Text>
            ) : (
              report.tasks.slice(0, 60).map((t) => {
                const startMs = new Date(report.windowStartUtc).getTime();
                const endMs = new Date(report.windowEndUtc).getTime();
                const totalWindowMs = Math.max(1, endMs - startMs);
                return (
                  <Pressable
                    key={t.taskId}
                    accessibilityRole="button"
                    onPress={() => onSelectTask(t.taskId)}
                    style={{
                      padding: 10,
                      borderRadius: 8,
                      backgroundColor: colors.surface1,
                      borderWidth: 1,
                      borderColor: colors.border,
                      gap: 6,
                    }}
                  >
                    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                      <Text style={{ color: colors.foreground, fontSize: 13, fontWeight: "600", flex: 1 }} numberOfLines={1}>
                        #{t.taskId} {t.title}
                      </Text>
                      <StatusBadge status={t.currentStatus} theme={theme} />
                    </View>
                    <View
                      style={{
                        height: 10,
                        borderRadius: 5,
                        backgroundColor: colors.surface0,
                        overflow: "hidden",
                        position: "relative",
                      }}
                    >
                      {t.spans.map((sp, idx) => {
                        const sMs = Math.max(startMs, new Date(sp.startedAtUtc).getTime());
                        const eMs = Math.min(endMs, sp.endedAtUtc ? new Date(sp.endedAtUtc).getTime() : endMs);
                        if (eMs <= sMs) return null;
                        const leftPct = ((sMs - startMs) / totalWindowMs) * 100;
                        const widthPct = Math.max(1.5, ((eMs - sMs) / totalWindowMs) * 100);
                        return (
                          <View
                            key={`${sp.status}-${idx}`}
                            style={{
                              position: "absolute",
                              left: `${leftPct}%`,
                              width: `${Math.min(100 - leftPct, widthPct)}%`,
                              top: 0,
                              bottom: 0,
                              backgroundColor: STATUS_ACCENT[sp.status] ?? colors.foregroundMuted,
                            }}
                          />
                        );
                      })}
                    </View>
                  </Pressable>
                );
              })
            )}
          </View>
        </>
      )}
    </View>
  );
}

function MiniStat({
  label,
  value,
  theme,
}: {
  label: string;
  value: string;
  theme: PluginScreenProps["theme"];
}) {
  return (
    <View
      style={{
        minWidth: 120,
        paddingHorizontal: 10,
        paddingVertical: 7,
        borderRadius: 8,
        backgroundColor: theme.colors.surface1,
        borderWidth: 1,
        borderColor: theme.colors.border,
        gap: 2,
      }}
    >
      <Text style={{ color: theme.colors.foregroundMuted, fontSize: 11 }}>{label}</Text>
      <Text style={{ color: theme.colors.foreground, fontSize: 14, fontWeight: "700" }}>{value}</Text>
    </View>
  );
}
