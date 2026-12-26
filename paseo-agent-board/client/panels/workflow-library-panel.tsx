import { type PluginScreenProps, useRpc } from "@getpaseo/plugin/client";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { type WorkflowDefinition, queryBoardDataRpc } from "../../shared/board";
import { BoardButton, ChipButton, PanelContainer, getInputStyle } from "../ui-primitives";
import { openExternal } from "../web";
import { WorkflowRoundAnalyticsView, WorkflowTopologyGraphView } from "../workflow-views";

/* ===================== 10. 只读流程库浏览与步骤图预览面板 ===================== */
export function WorkflowLibraryPanel({
  theme,
  serverUrl,
  onStartSessionLocal,
  onClose,
}: {
  theme: PluginScreenProps["theme"];
  serverUrl?: string;
  onStartSessionLocal?: (workflowId: string) => void;
  onClose: () => void;
}) {
  const colors = theme.colors;
  const inputStyle = getInputStyle(theme);
  const runQuery = useRpc(queryBoardDataRpc);

  const [layerFilter, setLayerFilter] = useState<string>("");
  const [kindFilter, setKindFilter] = useState<string>("");
  const [search, setSearch] = useState("");
  const [selectedRef, setSelectedRef] = useState<string | null>(null);
  const [inspectorTab, setInspectorTab] = useState<"graph" | "mermaid" | "yaml" | "analytics">("graph");

  const systemStatusQuery = useQuery({
    queryKey: ["agentboard", "systemStatusForStudioUrl"],
    queryFn: () => runQuery({ kind: "system_status" }),
    enabled: !serverUrl,
  });
  const baseServerUrl = (serverUrl || systemStatusQuery.data?.systemStatus?.serverUrl || "http://127.0.0.1:18490").replace(/\/+$/, "");
  const buildStudioUrl = (wfRef?: string | null) =>
    wfRef
      ? `${baseServerUrl}/#view=workflows&ref=${encodeURIComponent(wfRef)}`
      : `${baseServerUrl}/#view=workflows`;

  const listQuery = useQuery({
    queryKey: ["agentboard", "workflowLibrary", "all"],
    queryFn: () => runQuery({ kind: "workflows", includeShadowed: false }),
  });

  const allWorkflows = listQuery.data?.workflows ?? [];
  const filteredWorkflows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allWorkflows.filter((w) => {
      if (layerFilter && w.layer.toLowerCase() !== layerFilter.toLowerCase()) return false;
      if (kindFilter && w.kind.toLowerCase() !== kindFilter.toLowerCase()) return false;
      if (!q) return true;
      return (
        w.canonicalRef.toLowerCase().includes(q) ||
        w.bareId.toLowerCase().includes(q) ||
        w.name.toLowerCase().includes(q) ||
        w.description.toLowerCase().includes(q)
      );
    });
  }, [allWorkflows, layerFilter, kindFilter, search]);

  const effectiveRef =
    selectedRef && filteredWorkflows.some((w) => w.canonicalRef === selectedRef)
      ? selectedRef
      : (filteredWorkflows[0]?.canonicalRef ?? null);
  const selectedSummary = filteredWorkflows.find((w) => w.canonicalRef === effectiveRef) ?? null;

  const itemQuery = useQuery({
    queryKey: ["agentboard", "workflowItem", effectiveRef ?? ""],
    queryFn: () => runQuery({ kind: "workflow-item", workflowId: effectiveRef! }),
    enabled: Boolean(effectiveRef),
  });

  const previewQuery = useQuery({
    queryKey: ["agentboard", "workflowPreview", effectiveRef ?? ""],
    queryFn: () => runQuery({ kind: "workflow-preview", workflowId: effectiveRef! }),
    enabled: Boolean(effectiveRef),
  });

  const libraryAnalyticsQuery = useQuery({
    queryKey: ["agentboard", "workflowLibraryAnalytics", effectiveRef ?? ""],
    queryFn: () =>
      runQuery({
        kind: "workflow-analytics",
        workflowId: effectiveRef!,
        carrier: "all",
        includeRounds: true,
        limit: 30,
      }),
    enabled: Boolean(effectiveRef && inspectorTab === "analytics"),
  });

  const item = itemQuery.data?.workflowItem ?? null;
  const preview = previewQuery.data?.workflowPreview ?? null;
  const graph = preview?.graph ?? item?.preview ?? null;

  const subflowRefs = useMemo(() => {
    const refs = new Set<string>();
    for (const d of graph?.subflowDomains ?? []) {
      if (d.subflowRef) refs.add(d.subflowRef);
    }
    return [...refs].sort();
  }, [graph?.subflowDomains]);

  const subflowDefsQuery = useQuery({
    queryKey: ["agentboard", "workflowSubflowDefs", subflowRefs.join(",")],
    queryFn: async () => {
      const entries = await Promise.all(
        subflowRefs.map(async (ref) => {
          const res = await runQuery({ kind: "workflow-item", workflowId: ref });
          return [ref, res.workflowItem?.definition ?? null] as const;
        }),
      );
      const map: Record<string, WorkflowDefinition | null> = {};
      for (const [ref, def] of entries) {
        map[ref] = def;
      }
      return map;
    },
    enabled: subflowRefs.length > 0,
  });

  return (
    <PanelContainer
      title="工作流模板库 (只读预览)"
      subtitle={`共 ${allWorkflows.length} 个模板（repo > global > builtin）`}
      theme={theme}
      onClose={onClose}
      headerRight={
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
          <BoardButton
            label="在 Web Studio 中可视化编辑"
            variant="primary"
            size="xs"
            theme={theme}
            onPress={() => void openExternal(buildStudioUrl(effectiveRef))}
          />
          <BoardButton label="刷新" size="xs" theme={theme} onPress={() => void listQuery.refetch()} />
        </View>
      }
    >
      <View style={{ gap: 6 }}>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="搜索模板 ID、名称或描述..."
          placeholderTextColor={colors.foregroundMuted}
          style={inputStyle}
        />
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
          {(
            [
              { key: "", label: "全部层级" },
              { key: "Builtin", label: "内置" },
              { key: "Global", label: "全局" },
              { key: "Repo", label: "仓库" },
            ] as const
          ).map((opt) => (
            <ChipButton
              key={opt.key || "all-layer"}
              label={opt.label}
              active={layerFilter === opt.key}
              theme={theme}
              onPress={() => setLayerFilter(opt.key)}
            />
          ))}
          {(
            [
              { key: "", label: "全部类型" },
              { key: "Workflow", label: "主流程" },
              { key: "Subflow", label: "子流程" },
            ] as const
          ).map((opt) => (
            <ChipButton
              key={opt.key || "all-kind"}
              label={opt.label}
              active={kindFilter === opt.key}
              theme={theme}
              onPress={() => setKindFilter(opt.key)}
            />
          ))}
        </View>
      </View>

      {filteredWorkflows.length === 0 ? (
        <Text style={{ color: colors.foregroundMuted, fontSize: 12 }}>
          {listQuery.isLoading ? "正在加载工作流模板库…" : "没有匹配的工作流模板。"}
        </Text>
      ) : (
        <View style={{ gap: 6 }}>
          {filteredWorkflows.map((w) => {
            const active = w.canonicalRef === effectiveRef;
            return (
              <Pressable
                key={w.canonicalRef}
                accessibilityRole="button"
                onPress={() => setSelectedRef(w.canonicalRef)}
                style={{
                  padding: 8,
                  borderRadius: 6,
                  backgroundColor: colors.surface0,
                  borderWidth: active ? 1.5 : 1,
                  borderColor: active ? colors.foreground : colors.border,
                  gap: 2,
                }}
              >
                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                  <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700", flex: 1 }}>
                    {w.name || w.bareId}
                  </Text>
                  <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
                    {w.layer} · {w.kind === "Subflow" ? "子流程" : "主流程"}
                    {w.hasCommandVerify ? " · command" : ""}
                  </Text>
                </View>
                <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>{w.canonicalRef}</Text>
                {w.description ? (
                  <Text style={{ color: colors.foregroundMuted, fontSize: 11 }} numberOfLines={2}>
                    {w.description}
                  </Text>
                ) : null}
              </Pressable>
            );
          })}
        </View>
      )}

      {effectiveRef && selectedSummary ? (
        <View style={{ padding: 10, borderRadius: 8, backgroundColor: colors.surface0, borderWidth: 1, borderColor: colors.border, gap: 8 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.foreground, fontSize: 13, fontWeight: "700" }}>
                {selectedSummary.name || selectedSummary.bareId} ({selectedSummary.canonicalRef})
              </Text>
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                层级：{selectedSummary.layer} · {selectedSummary.isReadOnly ? "只读内置" : "自定义"}
                {selectedSummary.hasCommandVerify ? " · 含 verify(command)" : ""}
                {item?.hasComments ? " · 含 YAML 注释" : ""}
              </Text>
            </View>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
              <BoardButton
                label="在 Web Studio 中可视化编辑"
                size="xs"
                theme={theme}
                onPress={() => void openExternal(buildStudioUrl(effectiveRef))}
              />
              {onStartSessionLocal && selectedSummary.kind !== "Subflow" && !selectedSummary.hasCommandVerify ? (
                <BoardButton
                  label="▶ 轻量运行"
                  variant="primary"
                  size="xs"
                  theme={theme}
                  onPress={() => onStartSessionLocal(selectedSummary.canonicalRef)}
                />
              ) : null}
            </View>
          </View>

          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
            <ChipButton label="展平步骤图" active={inspectorTab === "graph"} theme={theme} onPress={() => setInspectorTab("graph")} />
            <ChipButton label="Mermaid 源码" active={inspectorTab === "mermaid"} theme={theme} onPress={() => setInspectorTab("mermaid")} />
            <ChipButton label="YAML 定义" active={inspectorTab === "yaml"} theme={theme} onPress={() => setInspectorTab("yaml")} />
            <ChipButton label="分轮/运行统计" active={inspectorTab === "analytics"} theme={theme} onPress={() => setInspectorTab("analytics")} />
          </View>

          {preview?.diagnostics?.length ? (
            <View style={{ gap: 3, padding: 6, borderRadius: 6, backgroundColor: "#f59e0b18", borderWidth: 1, borderColor: "#f59e0b66" }}>
              {preview.diagnostics.map((d, idx) => (
                <Text key={`${d.code}-${idx}`} style={{ color: d.isWarning ? "#d97706" : "#ef4444", fontSize: 11 }}>
                  [{d.code}] {d.message}
                </Text>
              ))}
            </View>
          ) : null}

          {inspectorTab === "graph" ? (
            previewQuery.isLoading && !graph ? (
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>正在生成展平步骤图…</Text>
            ) : graph ? (
              <WorkflowTopologyGraphView
                graph={graph}
                definition={item?.definition}
                subflowDefinitions={subflowDefsQuery.data}
                theme={theme}
              />
            ) : (
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>暂无展平步骤图数据。</Text>
            )
          ) : inspectorTab === "mermaid" ? (
            <View style={{ padding: 8, borderRadius: 6, backgroundColor: colors.surface1 }}>
              <Text style={{ color: colors.foreground, fontSize: 11 }} selectable>
                {preview?.mermaid || graph?.mermaid || "// 暂无 Mermaid 流程图源码"}
              </Text>
            </View>
          ) : inspectorTab === "analytics" ? (
            libraryAnalyticsQuery.isLoading ? (
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>正在加载分轮与运行统计…</Text>
            ) : libraryAnalyticsQuery.data?.workflowAnalytics ? (
              <WorkflowRoundAnalyticsView
                analytics={libraryAnalyticsQuery.data.workflowAnalytics}
                theme={theme}
                title="模板运行与分轮统计"
              />
            ) : (
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                {libraryAnalyticsQuery.data?.error || "暂无统计数据。"}
              </Text>
            )
          ) : (
            <View style={{ padding: 8, borderRadius: 6, backgroundColor: colors.surface1, gap: 4 }}>
              {item?.hasComments ? (
                <Text style={{ color: "#d97706", fontSize: 10 }}>
                  注：该 YAML 包含注释（hasComments=true），可视化保存可能会规范化重排注释。
                </Text>
              ) : null}
              <Text style={{ color: colors.foreground, fontSize: 11 }} selectable>
                {itemQuery.isLoading ? "正在读取 YAML…" : (item?.yamlContent || "# 暂无 YAML 内容")}
              </Text>
            </View>
          )}
        </View>
      ) : null}
    </PanelContainer>
  );
}
