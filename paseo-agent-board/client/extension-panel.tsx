import { type PluginScreenProps, useRpc } from "@getpaseo/plugin/client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { Text, TextInput, View } from "react-native";
import {
  type BoardSnapshotOutput,
  type ExtensionCommand,
  type ExtensionJob,
  type ExtensionPlan,
  type ExtensionSummary,
  type ExtensionVerifyResult,
  queryBoardDataRpc,
  runBoardActionRpc,
} from "../shared/board";
import { BoardButton, ChipButton, PanelContainer, getInputStyle } from "./ui-primitives";

interface SchemaProp {
  type?: string;
  title?: string;
  description?: string;
  enum?: Array<string | number | boolean>;
  default?: unknown;
  minimum?: number;
  maximum?: number;
  properties?: Record<string, SchemaProp>;
  required?: string[];
  items?: SchemaProp;
}

function initValuesFromSchema(schema: SchemaProp | undefined): Record<string, unknown> {
  if (!schema || schema.type !== "object" || !schema.properties) return {};
  const out: Record<string, unknown> = {};
  for (const [key, prop] of Object.entries(schema.properties)) {
    if (prop.default !== undefined) {
      out[key] = prop.default;
    } else if (prop.type === "boolean") {
      out[key] = false;
    } else if (prop.type === "object") {
      out[key] = initValuesFromSchema(prop);
    } else if (prop.type === "array") {
      out[key] = [];
    }
  }
  return out;
}

function makeDefaultKey(extId: string, cmdName: string): string {
  const safe = `${extId}_${cmdName}`.replace(/[^A-Za-z0-9._-]/g, "_").slice(0, 36);
  return `paseo_${safe}_${Date.now().toString(36)}`;
}

export function ExtensionToolsPanel({
  snapshot,
  theme,
  onClose,
}: {
  snapshot: BoardSnapshotOutput;
  theme: PluginScreenProps["theme"];
  onClose: () => void;
}) {
  const colors = theme.colors;
  const queryClient = useQueryClient();
  const runQuery = useRpc(queryBoardDataRpc);
  const executeAction = useRpc(runBoardActionRpc);

  const [selectedRef, setSelectedRef] = useState<string>("");
  const [selectedCmdName, setSelectedCmdName] = useState<string>("");
  const [formValues, setFormValues] = useState<Record<string, unknown>>({});
  const [taskIdText, setTaskIdText] = useState("");
  const [ifRevText, setIfRevText] = useState("");
  const [runKey, setRunKey] = useState("");
  const [plan, setPlan] = useState<ExtensionPlan | null>(null);
  const [job, setJob] = useState<ExtensionJob | null>(null);
  const [verify, setVerify] = useState<ExtensionVerifyResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const extQuery = useQuery({
    queryKey: ["agentboard", "extensions"],
    queryFn: () => runQuery({ kind: "extensions" }),
  });

  const jobsQuery = useQuery({
    queryKey: ["agentboard", "extension-jobs"],
    queryFn: () => runQuery({ kind: "extension-jobs", limit: 20 }),
    enabled: Boolean(snapshot.hasActiveRepository),
  });

  const extensions: ExtensionSummary[] = extQuery.data?.extensions ?? [];
  const selectedExt = useMemo(
    () => extensions.find((e) => e.ref === selectedRef) ?? extensions[0] ?? null,
    [extensions, selectedRef],
  );
  const selectedCmd: ExtensionCommand | null = useMemo(
    () => selectedExt?.commands.find((c) => c.name === selectedCmdName) ?? selectedExt?.commands[0] ?? null,
    [selectedExt, selectedCmdName],
  );

  useEffect(() => {
    if (selectedExt && selectedExt.ref !== selectedRef) {
      setSelectedRef(selectedExt.ref);
    }
  }, [selectedExt, selectedRef]);

  useEffect(() => {
    if (selectedExt && selectedCmd) {
      setSelectedCmdName(selectedCmd.name);
      setFormValues(initValuesFromSchema(selectedCmd.inputSchema as SchemaProp));
      setRunKey(makeDefaultKey(selectedExt.id, selectedCmd.name));
      setPlan(null);
      setJob(null);
      setVerify(null);
      setErrorMsg(null);
    }
  }, [selectedExt?.ref, selectedCmd?.name]);

  const planMutation = useMutation({
    mutationFn: () => {
      const parsedTaskId = taskIdText.trim() ? Number.parseInt(taskIdText.trim(), 10) : undefined;
      const parsedRev = ifRevText.trim() ? Number.parseInt(ifRevText.trim(), 10) : undefined;
      return executeAction({
        action: "extension-plan",
        extensionRef: selectedExt?.ref ?? "",
        extensionCommand: selectedCmd?.name ?? "",
        extensionInput: formValues,
        taskId: Number.isFinite(parsedTaskId) ? parsedTaskId : undefined,
        expectedRevision: Number.isFinite(parsedRev) ? parsedRev : undefined,
      });
    },
    onSuccess: (res) => {
      if (!res.ok || !res.extensionPlan) {
        setErrorMsg(res.message || "预检计划失败");
        return;
      }
      setErrorMsg(null);
      setPlan(res.extensionPlan);
      setJob(null);
      setVerify(null);
      if (selectedExt && selectedCmd) {
        setRunKey(makeDefaultKey(selectedExt.id, selectedCmd.name));
      }
    },
    onError: (err) => setErrorMsg(err instanceof Error ? err.message : "预检计划失败"),
  });

  const runMutation = useMutation({
    mutationFn: () =>
      executeAction({
        action: "extension-run",
        extensionPlanId: plan?.planId ?? "",
        extensionKey: runKey.trim(),
      }),
    onSuccess: (res) => {
      if (!res.ok || !res.extensionJob) {
        setErrorMsg(res.message || "执行失败");
        return;
      }
      setErrorMsg(null);
      setJob(res.extensionJob);
      setVerify(null);
      void queryClient.invalidateQueries({ queryKey: ["agentboard", "extension-jobs"] });
    },
    onError: (err) => setErrorMsg(err instanceof Error ? err.message : "执行失败"),
  });

  const verifyMutation = useMutation({
    mutationFn: (jobId: string) =>
      executeAction({
        action: "extension-verify",
        extensionJobId: jobId,
      }),
    onSuccess: (res) => {
      if (!res.ok || !res.extensionVerify) {
        setErrorMsg(res.message || "核验失败");
        return;
      }
      setErrorMsg(null);
      setVerify(res.extensionVerify);
      void queryClient.invalidateQueries({ queryKey: ["agentboard", "extension-jobs"] });
    },
    onError: (err) => setErrorMsg(err instanceof Error ? err.message : "核验失败"),
  });

  const busy = planMutation.isPending || runMutation.isPending || verifyMutation.isPending;

  const renderSchemaControls = (schema: SchemaProp | undefined) => {
    const props = schema?.properties ?? {};
    const required = new Set(schema?.required ?? []);
    const entries = Object.entries(props);
    if (entries.length === 0) {
      return <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>该命令无需额外参数。</Text>;
    }
    return entries.map(([key, prop]) => {
      const val = formValues[key];
      const label = `${prop.title || key}${required.has(key) ? " *" : ""}`;
      if (prop.type === "boolean") {
        const checked = Boolean(val ?? prop.default ?? false);
        return (
          <View key={key} style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
            <Text style={{ color: colors.foreground, fontSize: 12 }}>{label}</Text>
            <ChipButton
              label={checked ? "✓ 开启" : "○ 关闭"}
              active={checked}
              theme={theme}
              onPress={() => {
                setFormValues((prev) => ({ ...prev, [key]: !checked }));
                setPlan(null);
              }}
            />
          </View>
        );
      }

      if (Array.isArray(prop.enum) && prop.enum.length > 0) {
        return (
          <View key={key} style={{ gap: 4 }}>
            <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>{label}</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
              {prop.enum.map((opt) => {
                const active = String(val ?? prop.default ?? "") === String(opt);
                return (
                  <ChipButton
                    key={String(opt)}
                    label={String(opt)}
                    active={active}
                    theme={theme}
                    onPress={() => {
                      setFormValues((prev) => ({ ...prev, [key]: opt }));
                      setPlan(null);
                    }}
                  />
                );
              })}
            </View>
          </View>
        );
      }

      return (
        <View key={key} style={{ gap: 4 }}>
          <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
            {label} ({prop.type || "string"})
          </Text>
          <TextInput
            value={val === undefined || val === null ? "" : Array.isArray(val) ? val.join(",") : String(val)}
            onChangeText={(text) => {
              setPlan(null);
              if (prop.type === "integer") {
                const n = Number.parseInt(text.trim(), 10);
                setFormValues((prev) => ({ ...prev, [key]: Number.isFinite(n) ? n : undefined }));
              } else if (prop.type === "number") {
                const n = Number(text.trim());
                setFormValues((prev) => ({ ...prev, [key]: Number.isFinite(n) ? n : undefined }));
              } else if (prop.type === "array") {
                setFormValues((prev) => ({
                  ...prev,
                  [key]: text
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                }));
              } else {
                setFormValues((prev) => ({ ...prev, [key]: text === "" ? undefined : text }));
              }
            }}
            placeholder={prop.default !== undefined ? `默认 ${String(prop.default)}` : ""}
            placeholderTextColor={colors.foregroundMuted}
            style={getInputStyle(theme)}
          />
        </View>
      );
    });
  };

  return (
    <PanelContainer
      title="🧩 扩展工具 (agentboard.extensions/1)"
      subtitle="封闭 Schema 自动表单 · 最小权限 · plan → run → verify"
      theme={theme}
      onClose={onClose}
      headerRight={
        <BoardButton
          label="刷新"
          size="xs"
          theme={theme}
          onPress={() => {
            void extQuery.refetch();
            void jobsQuery.refetch();
          }}
        />
      }
    >
      {errorMsg ? (
        <View style={{ padding: 8, borderRadius: 6, backgroundColor: "#ef444422", borderWidth: 1, borderColor: "#ef4444" }}>
          <Text style={{ color: "#ef4444", fontSize: 12 }}>{errorMsg}</Text>
        </View>
      ) : null}

      {/* 扩展选择 */}
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
        {extensions.map((ext) => (
          <ChipButton
            key={ext.ref}
            label={`${ext.name} [${ext.layer}]`}
            active={selectedExt?.ref === ext.ref}
            theme={theme}
            onPress={() => {
              setSelectedRef(ext.ref);
              setSelectedCmdName("");
            }}
          />
        ))}
      </View>

      {selectedExt && selectedCmd ? (
        <View style={{ padding: 10, borderRadius: 8, backgroundColor: colors.surface0, borderWidth: 1, borderColor: colors.border, gap: 8 }}>
          <Text style={{ color: colors.foreground, fontSize: 13, fontWeight: "700" }}>
            {selectedExt.name} ({selectedExt.ref} v{selectedExt.version})
          </Text>
          {selectedExt.description ? (
            <Text style={{ color: colors.foregroundMuted, fontSize: 11.5 }}>{selectedExt.description}</Text>
          ) : null}
          <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
            权限摘要：{selectedExt.permissions.join(" · ")} | sha256:{selectedExt.manifestSha256.slice(0, 12)}
          </Text>

          {/* 命令选择 */}
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
            {selectedExt.commands.map((cmd) => (
              <ChipButton
                key={cmd.name}
                label={cmd.title || cmd.name}
                active={selectedCmd.name === cmd.name}
                theme={theme}
                onPress={() => setSelectedCmdName(cmd.name)}
              />
            ))}
          </View>

          {/* 可选工单与修订绑定 */}
          <View style={{ flexDirection: "row", gap: 8 }}>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                工单 ID{selectedCmd.requiresTask ? " *" : "（可选）"}
              </Text>
              <TextInput
                value={taskIdText}
                onChangeText={(t) => {
                  setTaskIdText(t);
                  setPlan(null);
                }}
                placeholder="例如 66"
                placeholderTextColor={colors.foregroundMuted}
                style={getInputStyle(theme)}
              />
            </View>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>ifRevision（可选）</Text>
              <TextInput
                value={ifRevText}
                onChangeText={(t) => {
                  setIfRevText(t);
                  setPlan(null);
                }}
                placeholder="乐观并发修订号"
                placeholderTextColor={colors.foregroundMuted}
                style={getInputStyle(theme)}
              />
            </View>
          </View>

          {/* 自动渲染封闭 Schema 表单 */}
          {renderSchemaControls(selectedCmd.inputSchema as SchemaProp)}

          <BoardButton
            label={planMutation.isPending ? "正在预检..." : "Step 1 预检生成计划 (Plan)"}
            variant="primary"
            size="sm"
            disabled={busy}
            theme={theme}
            onPress={() => planMutation.mutate()}
          />

          {plan ? (
            <View style={{ padding: 8, borderRadius: 6, backgroundColor: colors.surface1, borderWidth: 1, borderColor: colors.border, gap: 6 }}>
              <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>
                计划已签发（15 分钟有效）
              </Text>
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>{plan.previewSummary}</Text>
              <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>planId: {plan.planId}</Text>
              <TextInput
                value={runKey}
                onChangeText={setRunKey}
                placeholder="幂等执行键 (key)"
                placeholderTextColor={colors.foregroundMuted}
                style={getInputStyle(theme)}
              />
              <BoardButton
                label={runMutation.isPending ? "执行中..." : "Step 2 执行计划 (Run)"}
                variant="primary"
                size="sm"
                disabled={busy || !runKey.trim()}
                theme={theme}
                onPress={() => runMutation.mutate()}
              />
            </View>
          ) : null}

          {job ? (
            <View style={{ padding: 8, borderRadius: 6, backgroundColor: colors.surface1, borderWidth: 1, borderColor: colors.border, gap: 6 }}>
              <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "700" }}>
                作业状态：{job.status} {job.replayed ? "(Replayed)" : ""}
              </Text>
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>{job.summary}</Text>
              <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
                状态机：{job.statusHistory.join(" → ")} | 产物数：{job.artifacts.length}
              </Text>
              <BoardButton
                label={verifyMutation.isPending ? "核验中..." : "Step 3 独立回读核验 (Verify)"}
                size="sm"
                disabled={busy}
                theme={theme}
                onPress={() => verifyMutation.mutate(job.jobId)}
              />
            </View>
          ) : null}

          {verify ? (
            <View
              style={{
                padding: 8,
                borderRadius: 6,
                backgroundColor: verify.verified ? "#10b98122" : "#ef444422",
                borderWidth: 1,
                borderColor: verify.verified ? "#10b981" : "#ef4444",
                gap: 4,
              }}
            >
              <Text style={{ color: verify.verified ? "#10b981" : "#ef4444", fontSize: 12, fontWeight: "700" }}>
                核验结果：verified = {String(verify.verified)} ({verify.status})
              </Text>
              <Text style={{ color: colors.foreground, fontSize: 11 }}>{verify.summary}</Text>
            </View>
          ) : null}
        </View>
      ) : null}

      {/* 最近作业记录 */}
      {(jobsQuery.data?.extensionJobs?.length ?? 0) > 0 ? (
        <View style={{ gap: 6 }}>
          <Text style={{ color: colors.foregroundMuted, fontSize: 11, fontWeight: "700" }}>最近扩展作业</Text>
          {(jobsQuery.data?.extensionJobs ?? []).slice(0, 5).map((item) => (
            <View
              key={item.jobId}
              style={{
                padding: 8,
                borderRadius: 6,
                backgroundColor: colors.surface0,
                borderWidth: 1,
                borderColor: colors.border,
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 8,
              }}
            >
              <View style={{ flex: 1 }}>
                <Text style={{ color: colors.foreground, fontSize: 11.5, fontWeight: "600" }}>
                  {item.extensionRef}/{item.command} · {item.status} (verified={String(item.verified)})
                </Text>
                <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>{item.summary}</Text>
              </View>
              <BoardButton
                label="核验"
                size="xs"
                disabled={busy}
                theme={theme}
                onPress={() => verifyMutation.mutate(item.jobId)}
              />
            </View>
          ))}
        </View>
      ) : null}
    </PanelContainer>
  );
}
