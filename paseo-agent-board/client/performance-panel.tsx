import type { PluginScreenProps } from "@getpaseo/plugin/client";
import type { RpcInput } from "@getpaseo/plugin";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import type {
  PerformancePlanSnapshot,
  PerformancePreset,
  PerformanceScheduleRule,
  runBoardActionRpc,
} from "../shared/board";

type ActionPayload = RpcInput<typeof runBoardActionRpc>;

const WEEKDAYS: Array<{ value: number; label: string }> = [
  { value: 1, label: "一" },
  { value: 2, label: "二" },
  { value: 3, label: "三" },
  { value: 4, label: "四" },
  { value: 5, label: "五" },
  { value: 6, label: "六" },
  { value: 0, label: "日" },
];

function formatDaysLabel(days: number[]): string {
  const sorted = [...new Set(days)].sort((a, b) => a - b);
  const key = sorted.join(",");
  if (key === "0,1,2,3,4,5,6") return "每天";
  if (key === "1,2,3,4,5") return "工作日";
  if (key === "0,6") return "周末";
  const order = [1, 2, 3, 4, 5, 6, 0];
  const map: Record<number, string> = { 0: "周日", 1: "周一", 2: "周二", 3: "周三", 4: "周四", 5: "周五", 6: "周六" };
  return order.filter((d) => sorted.includes(d)).map((d) => map[d]).join("、");
}

function summarizePreset(preset: PerformancePreset): string {
  const parts: string[] = [];
  if (preset.dispatchPaused === true) parts.push("停止派发");
  else if (preset.dispatchPaused === false) parts.push("恢复派发");
  if (preset.suspendActiveSessions === true) parts.push("💤 连带休眠会话");
  else if (preset.suspendActiveSessions === false) parts.push("▶ 恢复休眠会话");
  if (preset.maxCpuPerformancePercent !== null) parts.push(`CPU ${preset.maxCpuPerformancePercent}%`);
  if (preset.testMaxCpuCores !== null) {
    parts.push(preset.testMaxCpuCores === 0 ? "测试满核" : `测试 ${preset.testMaxCpuCores} 核`);
  }
  if (preset.maxConcurrency !== null) parts.push(`槽位 ${preset.maxConcurrency}`);
  if (preset.maxConcurrentTestRuns !== null) parts.push(`测并发 ${preset.maxConcurrentTestRuns}`);
  return parts.join(" · ") || "无变更";
}

function parseOptionalInt(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const val = Number(trimmed);
  return Number.isFinite(val) ? Math.round(val) : null;
}

export function PerformancePlanPanel({
  plan,
  theme,
  busy,
  onAction,
}: {
  plan: PerformancePlanSnapshot;
  theme: PluginScreenProps["theme"];
  busy: boolean;
  onAction: (payload: ActionPayload) => void;
}) {
  const colors = theme.colors;

  // 预设编辑表单状态
  const [presetFormOpen, setPresetFormOpen] = useState(false);
  const [editingPresetId, setEditingPresetId] = useState("");
  const [presetName, setPresetName] = useState("");
  const [presetDesc, setPresetDesc] = useState("");
  const [presetDispatch, setPresetDispatch] = useState<"keep" | "pause" | "resume">("keep");
  const [presetSessions, setPresetSessions] = useState<"keep" | "suspend" | "resume">("keep");
  const [presetCpu, setPresetCpu] = useState("");
  const [presetCores, setPresetCores] = useState("");

  // 规则编辑表单状态
  const [ruleFormOpen, setRuleFormOpen] = useState(false);
  const [editingRuleId, setEditingRuleId] = useState("");
  const [ruleName, setRuleName] = useState("");
  const [ruleTime, setRuleTime] = useState("20:00");
  const [rulePresetId, setRulePresetId] = useState("");
  const [ruleDays, setRuleDays] = useState<number[]>([1, 2, 3, 4, 5]);
  const [ruleNotify, setRuleNotify] = useState(true);

  const openNewPreset = () => {
    setEditingPresetId("");
    setPresetName("");
    setPresetDesc("");
    setPresetDispatch("keep");
    setPresetSessions("keep");
    setPresetCpu("");
    setPresetCores("");
    setPresetFormOpen(true);
  };

  const openEditPreset = (p: PerformancePreset) => {
    setEditingPresetId(p.id);
    setPresetName(p.name);
    setPresetDesc(p.description);
    setPresetDispatch(p.dispatchPaused === true ? "pause" : p.dispatchPaused === false ? "resume" : "keep");
    setPresetSessions(p.suspendActiveSessions === true ? "suspend" : p.suspendActiveSessions === false ? "resume" : "keep");
    setPresetCpu(p.maxCpuPerformancePercent !== null ? String(p.maxCpuPerformancePercent) : "");
    setPresetCores(p.testMaxCpuCores !== null ? String(p.testMaxCpuCores) : "");
    setPresetFormOpen(true);
  };

  const submitPreset = () => {
    onAction({
      action: "perf-save-preset",
      preset: {
        id: editingPresetId,
        name: presetName.trim(),
        description: presetDesc.trim(),
        dispatchPaused: presetDispatch === "pause" ? true : presetDispatch === "resume" ? false : null,
        suspendActiveSessions: presetSessions === "suspend" ? true : presetSessions === "resume" ? false : null,
        maxCpuPerformancePercent: parseOptionalInt(presetCpu),
        testMaxCpuCores: parseOptionalInt(presetCores),
      },
    });
    setPresetFormOpen(false);
  };

  const openNewRule = () => {
    setEditingRuleId("");
    setRuleName("");
    setRuleTime("20:00");
    setRulePresetId(plan.presets[0]?.id ?? "");
    setRuleDays([1, 2, 3, 4, 5]);
    setRuleNotify(true);
    setRuleFormOpen(true);
  };

  const openEditRule = (r: PerformanceScheduleRule) => {
    setEditingRuleId(r.id);
    setRuleName(r.name);
    setRuleTime(r.timeOfDay);
    setRulePresetId(r.presetId);
    setRuleDays([...r.daysOfWeek]);
    setRuleNotify(r.notifyOnTrigger);
    setRuleFormOpen(true);
  };

  const submitRule = () => {
    onAction({
      action: "perf-save-rule",
      rule: {
        id: editingRuleId,
        name: ruleName.trim(),
        enabled: true,
        presetId: rulePresetId || plan.presets[0]?.id || "",
        daysOfWeek: ruleDays,
        timeOfDay: ruleTime.trim(),
        notifyOnTrigger: ruleNotify,
      },
    });
    setRuleFormOpen(false);
  };

  const toggleDay = (day: number) => {
    setRuleDays((prev) => (prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]));
  };

  const presetById = new Map(plan.presets.map((p) => [p.id, p]));
  const inputStyle = {
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface0,
    color: colors.foreground,
    fontSize: 12,
  } as const;

  return (
    <View
      style={{
        padding: 12,
        borderRadius: 8,
        backgroundColor: colors.surface1,
        borderWidth: 1,
        borderColor: colors.border,
        gap: 12,
      }}
    >
      <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
        <View style={{ gap: 2 }}>
          <Text style={{ color: colors.foreground, fontSize: 14, fontWeight: "700" }}>
            性能计划与预设
          </Text>
          <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
            最大 CPU：{plan.currentMaxCpuPerformancePercent !== null ? `${plan.currentMaxCpuPerformancePercent}%` : "未知"}
            {" · "}
            {plan.nextTrigger
              ? `下次触发：${plan.nextTrigger.displayText} → ${plan.nextTrigger.presetName}`
              : plan.enabled
                ? "暂无启用中的定时规则"
                : "自动计划已停用"}
          </Text>
        </View>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
          <ChipButton
            label={plan.enabled ? "自动计划：已启用" : "自动计划：已停用"}
            active={plan.enabled}
            disabled={busy}
            theme={theme}
            onPress={() => onAction({ action: "perf-set-enabled", enabled: !plan.enabled })}
          />
          <ChipButton
            label="载入推荐作息模板"
            disabled={busy}
            theme={theme}
            onPress={() => onAction({ action: "perf-apply-template", replaceExisting: false })}
          />
          <ChipButton label="+ 新增预设" disabled={busy} theme={theme} onPress={openNewPreset} />
          {plan.presets.length > 0 ? (
            <ChipButton label="+ 新增定时规则" disabled={busy} theme={theme} onPress={openNewRule} />
          ) : null}
        </View>
      </View>

      {/* 性能预设列表 */}
      <View style={{ gap: 6 }}>
        <Text style={{ color: colors.foregroundMuted, fontSize: 11, fontWeight: "600" }}>
          性能预设（点击「立即应用」手动切换）
        </Text>
        {plan.presets.length === 0 ? (
          <Text style={{ color: colors.foregroundMuted, fontSize: 12 }}>
            暂无预设，可点击「载入推荐作息模板」快速创建工作日/周末常用方案。
          </Text>
        ) : (
          plan.presets.map((p) => {
            const isActive = plan.activePresetId === p.id;
            return (
              <View
                key={p.id}
                style={{
                  padding: 8,
                  borderRadius: 6,
                  backgroundColor: colors.surface0,
                  borderWidth: 1,
                  borderColor: isActive ? colors.foreground : colors.border,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <View style={{ flex: 1, minWidth: 180, gap: 2 }}>
                  <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "600" }}>
                    {p.name}
                    {isActive ? "（当前生效）" : ""}
                  </Text>
                  <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                    {summarizePreset(p)}
                  </Text>
                </View>
                <View style={{ flexDirection: "row", gap: 6 }}>
                  <ChipButton
                    label="▶ 立即应用"
                    active={isActive}
                    disabled={busy}
                    theme={theme}
                    onPress={() => onAction({ action: "perf-apply-preset", presetId: p.id, notify: false })}
                  />
                  <ChipButton label="编辑" disabled={busy} theme={theme} onPress={() => openEditPreset(p)} />
                  <ChipButton
                    label="删除"
                    disabled={busy}
                    theme={theme}
                    onPress={() => onAction({ action: "perf-delete-preset", presetId: p.id })}
                  />
                </View>
              </View>
            );
          })
        )}

        {presetFormOpen ? (
          <View
            style={{
              padding: 10,
              borderRadius: 6,
              backgroundColor: colors.surface0,
              borderWidth: 1,
              borderColor: colors.foreground,
              gap: 8,
            }}
          >
            <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "600" }}>
              {editingPresetId ? "编辑性能预设" : "新增性能预设"}
            </Text>
            <TextInput
              style={inputStyle}
              placeholder="预设名称（如：夜间静音 75%）"
              placeholderTextColor={colors.foregroundMuted}
              value={presetName}
              onChangeText={setPresetName}
            />
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
              <ChipButton label="派发：保持不变" active={presetDispatch === "keep"} theme={theme} onPress={() => setPresetDispatch("keep")} />
              <ChipButton label="停止派发" active={presetDispatch === "pause"} theme={theme} onPress={() => setPresetDispatch("pause")} />
              <ChipButton label="恢复派发" active={presetDispatch === "resume"} theme={theme} onPress={() => setPresetDispatch("resume")} />
            </View>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
              <ChipButton label="会话联动：保持不变" active={presetSessions === "keep"} theme={theme} onPress={() => setPresetSessions("keep")} />
              <ChipButton label="💤 连带休眠会话" active={presetSessions === "suspend"} theme={theme} onPress={() => setPresetSessions("suspend")} />
              <ChipButton label="▶ 恢复休眠会话" active={presetSessions === "resume"} theme={theme} onPress={() => setPresetSessions("resume")} />
            </View>
            <View style={{ flexDirection: "row", gap: 8 }}>
              <TextInput
                style={[inputStyle, { flex: 1 }]}
                placeholder="最大 CPU %（5~100，留空不变）"
                placeholderTextColor={colors.foregroundMuted}
                value={presetCpu}
                onChangeText={setPresetCpu}
              />
              <TextInput
                style={[inputStyle, { flex: 1 }]}
                placeholder="测试核数（0=满核，留空不变）"
                placeholderTextColor={colors.foregroundMuted}
                value={presetCores}
                onChangeText={setPresetCores}
              />
            </View>
            <TextInput
              style={inputStyle}
              placeholder="备注说明（可选）"
              placeholderTextColor={colors.foregroundMuted}
              value={presetDesc}
              onChangeText={setPresetDesc}
            />
            <View style={{ flexDirection: "row", justifyContent: "flex-end", gap: 6 }}>
              <ChipButton label="取消" theme={theme} onPress={() => setPresetFormOpen(false)} />
              <ChipButton label="保存预设" active disabled={busy || !presetName.trim()} theme={theme} onPress={submitPreset} />
            </View>
          </View>
        ) : null}
      </View>

      {/* 定时计划规则列表 */}
      <View style={{ gap: 6 }}>
        <Text style={{ color: colors.foregroundMuted, fontSize: 11, fontWeight: "600" }}>
          定时计划规则（按本地时间自动触发）
        </Text>
        {plan.rules.length === 0 ? (
          <Text style={{ color: colors.foregroundMuted, fontSize: 12 }}>暂无定时规则。</Text>
        ) : (
          plan.rules.map((r) => {
            const preset = presetById.get(r.presetId);
            return (
              <View
                key={r.id}
                style={{
                  padding: 8,
                  borderRadius: 6,
                  backgroundColor: colors.surface0,
                  borderWidth: 1,
                  borderColor: colors.border,
                  opacity: r.enabled ? 1 : 0.6,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <View style={{ flex: 1, minWidth: 180, gap: 2 }}>
                  <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "600" }}>
                    {r.timeOfDay === "00:00" ? "00:00 (24:00)" : r.timeOfDay} · {formatDaysLabel(r.daysOfWeek)} →{" "}
                    {preset ? preset.name : r.presetId}
                  </Text>
                  <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>
                    {r.name || "定时规则"}
                    {r.notifyOnTrigger ? " · 自动触发时弹系统通知" : ""}
                  </Text>
                </View>
                <View style={{ flexDirection: "row", gap: 6 }}>
                  <ChipButton
                    label={r.enabled ? "停用" : "启用"}
                    disabled={busy}
                    theme={theme}
                    onPress={() => onAction({ action: "perf-toggle-rule", ruleId: r.id, enabled: !r.enabled })}
                  />
                  <ChipButton label="编辑" disabled={busy} theme={theme} onPress={() => openEditRule(r)} />
                  <ChipButton
                    label="删除"
                    disabled={busy}
                    theme={theme}
                    onPress={() => onAction({ action: "perf-delete-rule", ruleId: r.id })}
                  />
                </View>
              </View>
            );
          })
        )}

        {ruleFormOpen ? (
          <View
            style={{
              padding: 10,
              borderRadius: 6,
              backgroundColor: colors.surface0,
              borderWidth: 1,
              borderColor: colors.foreground,
              gap: 8,
            }}
          >
            <Text style={{ color: colors.foreground, fontSize: 12, fontWeight: "600" }}>
              {editingRuleId ? "编辑定时规则" : "新增定时规则"}
            </Text>
            <View style={{ flexDirection: "row", gap: 8 }}>
              <TextInput
                style={[inputStyle, { width: 110 }]}
                placeholder="HH:mm 如 20:00"
                placeholderTextColor={colors.foregroundMuted}
                value={ruleTime}
                onChangeText={setRuleTime}
              />
              <TextInput
                style={[inputStyle, { flex: 1 }]}
                placeholder="规则名称（可选）"
                placeholderTextColor={colors.foregroundMuted}
                value={ruleName}
                onChangeText={setRuleName}
              />
            </View>
            <View style={{ gap: 4 }}>
              <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>绑定预设：</Text>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
                {plan.presets.map((p) => (
                  <ChipButton
                    key={p.id}
                    label={p.name}
                    active={rulePresetId === p.id}
                    theme={theme}
                    onPress={() => setRulePresetId(p.id)}
                  />
                ))}
              </View>
            </View>
            <View style={{ gap: 4 }}>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
                <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>生效星期：</Text>
                <ChipButton label="每天" theme={theme} onPress={() => setRuleDays([0, 1, 2, 3, 4, 5, 6])} />
                <ChipButton label="工作日" theme={theme} onPress={() => setRuleDays([1, 2, 3, 4, 5])} />
                <ChipButton label="周末" theme={theme} onPress={() => setRuleDays([0, 6])} />
              </View>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
                {WEEKDAYS.map((d) => (
                  <ChipButton
                    key={d.value}
                    label={`周${d.label}`}
                    active={ruleDays.includes(d.value)}
                    theme={theme}
                    onPress={() => toggleDay(d.value)}
                  />
                ))}
              </View>
            </View>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <ChipButton
                label={ruleNotify ? "🔔 自动触发弹系统通知：开" : "🔕 自动触发弹系统通知：关"}
                active={ruleNotify}
                theme={theme}
                onPress={() => setRuleNotify((v) => !v)}
              />
              <View style={{ flexDirection: "row", gap: 6 }}>
                <ChipButton label="取消" theme={theme} onPress={() => setRuleFormOpen(false)} />
                <ChipButton
                  label="保存规则"
                  active
                  disabled={busy || !ruleTime.trim() || ruleDays.length === 0}
                  theme={theme}
                  onPress={submitRule}
                />
              </View>
            </View>
          </View>
        ) : null}
      </View>

      {/* 最近执行记录 */}
      {plan.recentEvents.length > 0 ? (
        <View style={{ gap: 4 }}>
          <Text style={{ color: colors.foregroundMuted, fontSize: 11, fontWeight: "600" }}>
            最近执行记录
          </Text>
          {plan.recentEvents.slice(0, 5).map((ev) => (
            <Text key={ev.eventId} style={{ color: colors.foregroundMuted, fontSize: 11 }}>
              [{ev.triggerSource === "schedule" ? "定时" : "手动"}] {ev.presetName} · {ev.summary}
              {ev.errorMessage ? `（失败：${ev.errorMessage}）` : ""}
            </Text>
          ))}
        </View>
      ) : null}
    </View>
  );
}

function ChipButton({
  label,
  active,
  disabled,
  theme,
  onPress,
}: {
  label: string;
  active?: boolean;
  disabled?: boolean;
  theme: PluginScreenProps["theme"];
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={{
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        backgroundColor: active ? theme.colors.foreground : theme.colors.surface1,
        borderWidth: 1,
        borderColor: theme.colors.border,
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <Text style={{ color: active ? theme.colors.surface0 : theme.colors.foreground, fontSize: 11 }}>
        {label}
      </Text>
    </Pressable>
  );
}
