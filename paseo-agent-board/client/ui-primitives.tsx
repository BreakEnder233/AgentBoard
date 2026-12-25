import type { PluginScreenProps } from "@getpaseo/plugin/client";
import type { ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import type { BoardTag, BoardTask } from "../shared/board";
export {
  type ClassifiedMergeFailure,
  MERGE_FAILURE_KIND_LABELS,
  SCOPE_REVISION_STATUS_LABELS,
  classifyTaskMergeFailure,
} from "./workflow-helpers";

export type BoardTheme = PluginScreenProps["theme"];

export const STATUS_LABELS: Record<string, string> = {
  Draft: "草稿",
  Blocked: "等待前置",
  Queued: "排队就绪",
  Planning: "规划中",
  PlanReady: "待批方案",
  Running: "开发中",
  Waiting: "协作等待",
  MergeQueued: "等待合入",
  Done: "已完成",
  Failed: "需介入",
  Cancelled: "已撤销",
};

export const STATUS_ACCENT: Record<string, string> = {
  Draft: "#94a3b8",
  Blocked: "#f59e0b",
  Queued: "#38bdf8",
  Planning: "#a855f7",
  PlanReady: "#f59e0b",
  Running: "#3b82f6",
  Waiting: "#eab308",
  MergeQueued: "#06b6d4",
  Done: "#22c55e",
  Failed: "#ef4444",
  Cancelled: "#64748b",
};

export const MESSAGE_KIND_LABELS: Record<string, string> = {
  Instruction: "紧急指令",
  Question: "提问确认",
  Reply: "回复说明",
  Notice: "普通提醒",
};

export function shortHash(hash: string | null | undefined): string {
  if (!hash) return "";
  return hash.slice(0, 7);
}

export function formatShortTime(iso: string | null | undefined): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function formatDurationSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return "0s";
  if (sec < 60) return `${Math.round(sec)}s`;
  const m = Math.floor(sec / 60);
  const s = Math.round(sec % 60);
  if (m < 60) return s > 0 ? `${m}m ${s}s` : `${m}m`;
  const h = Math.floor(m / 60);
  const rm = m % 60;
  return rm > 0 ? `${h}h ${rm}m` : `${h}h`;
}

export interface FlatTagNode {
  tag: BoardTag;
  depth: number;
}

export function buildFlatTagTree(tags: BoardTag[]): FlatTagNode[] {
  const byParent = new Map<number | null, BoardTag[]>();
  const idSet = new Set(tags.map((t) => t.id));
  for (const tag of tags) {
    const pid = tag.parentId && idSet.has(tag.parentId) ? tag.parentId : null;
    const list = byParent.get(pid) ?? [];
    list.push(tag);
    byParent.set(pid, list);
  }
  for (const list of byParent.values()) {
    list.sort((a, b) => a.sortOrder - b.sortOrder || a.id - b.id);
  }
  const result: FlatTagNode[] = [];
  const visited = new Set<number>();
  const visit = (parentId: number | null, depth: number) => {
    const children = byParent.get(parentId) ?? [];
    for (const tag of children) {
      if (visited.has(tag.id)) continue;
      visited.add(tag.id);
      result.push({ tag, depth });
      visit(tag.id, depth + 1);
    }
  };
  visit(null, 0);
  return result;
}

export interface TaskTreeNode {
  task: BoardTask;
  children: TaskTreeNode[];
  parentInSameSection: boolean;
}

export function buildTaskForest(tasks: BoardTask[], rootOrder: "asc" | "desc" = "asc"): TaskTreeNode[] {
  const byId = new Map<number, BoardTask>(tasks.map((t) => [t.id, t]));
  const childrenMap = new Map<number, BoardTask[]>();
  const roots: BoardTask[] = [];

  for (const t of tasks) {
    if (t.parentTaskId && byId.has(t.parentTaskId) && t.parentTaskId !== t.id) {
      const list = childrenMap.get(t.parentTaskId) || [];
      list.push(t);
      childrenMap.set(t.parentTaskId, list);
    } else {
      roots.push(t);
    }
  }

  const rootCmp =
    rootOrder === "desc"
      ? (a: BoardTask, b: BoardTask) => b.id - a.id
      : (a: BoardTask, b: BoardTask) => a.id - b.id;
  roots.sort(rootCmp);
  for (const list of childrenMap.values()) {
    list.sort((a, b) => a.id - b.id);
  }

  const visited = new Set<number>();
  const buildNode = (task: BoardTask, parentInSameSection: boolean): TaskTreeNode => {
    visited.add(task.id);
    const rawChildren = childrenMap.get(task.id) || [];
    const childNodes: TaskTreeNode[] = [];
    for (const child of rawChildren) {
      if (!visited.has(child.id)) {
        childNodes.push(buildNode(child, true));
      }
    }
    return { task, children: childNodes, parentInSameSection };
  };

  const forest = roots.map((r) => buildNode(r, false));
  // 防环兜底：若有孤立环未挂到根节点，按顶层排序方向补出
  const leftovers = tasks.filter((t) => !visited.has(t.id)).sort(rootCmp);
  for (const item of leftovers) {
    if (!visited.has(item.id)) {
      forest.push(buildNode(item, false));
    }
  }
  return forest;
}

export function collectParentIds(forest: TaskTreeNode[]): number[] {
  const ids: number[] = [];
  const walk = (nodes: TaskTreeNode[]) => {
    for (const n of nodes) {
      if (n.children.length > 0) {
        ids.push(n.task.id);
        walk(n.children);
      }
    }
  };
  walk(forest);
  return ids;
}

export interface FlattenedTaskRow {
  task: BoardTask;
  depth: number;
  hasChildren: boolean;
  isExpanded: boolean;
  parentInSameSection: boolean;
}

export function flattenTaskForest(
  forest: TaskTreeNode[],
  collapsedIds: Set<number>,
): FlattenedTaskRow[] {
  const rows: FlattenedTaskRow[] = [];
  const walk = (nodes: TaskTreeNode[], depth: number) => {
    for (const node of nodes) {
      const hasChildren = node.children.length > 0;
      const isExpanded = !collapsedIds.has(node.task.id);
      rows.push({
        task: node.task,
        depth,
        hasChildren,
        isExpanded,
        parentInSameSection: node.parentInSameSection,
      });
      if (hasChildren && isExpanded) {
        walk(node.children, depth + 1);
      }
    }
  };
  walk(forest, 0);
  return rows;
}

export function getInputStyle(theme: BoardTheme) {
  return {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 6,
    backgroundColor: theme.colors.surface0,
    borderWidth: 1,
    borderColor: theme.colors.border,
    color: theme.colors.foreground,
    fontSize: 13,
  } as const;
}

export function BoardButton({
  label,
  variant = "default",
  size = "sm",
  disabled,
  theme,
  onPress,
}: {
  label: string;
  variant?: "default" | "primary" | "danger" | "warn" | "success" | "ghost";
  size?: "xs" | "sm";
  disabled?: boolean;
  theme: BoardTheme;
  onPress: () => void;
}) {
  const colors = theme.colors;
  let bg: string = colors.surface1;
  let border: string = colors.border;
  let fg: string = colors.foreground;

  if (variant === "primary") {
    bg = colors.foreground;
    border = colors.foreground;
    fg = colors.surface0;
  } else if (variant === "danger") {
    bg = "#ef444420";
    border = "#ef4444";
    fg = "#ef4444";
  } else if (variant === "warn") {
    bg = "#f59e0b20";
    border = "#f59e0b";
    fg = "#d97706";
  } else if (variant === "success") {
    bg = "#22c55e20";
    border = "#22c55e";
    fg = "#16a34a";
  } else if (variant === "ghost") {
    bg = "transparent";
    border = "transparent";
    fg = colors.foregroundMuted;
  }

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={{
        paddingHorizontal: size === "xs" ? 8 : 10,
        paddingVertical: size === "xs" ? 4 : 6,
        borderRadius: 6,
        backgroundColor: bg,
        borderWidth: 1,
        borderColor: border,
        opacity: disabled ? 0.45 : 1,
      }}
    >
      <Text
        style={{
          color: fg,
          fontSize: size === "xs" ? 11 : 12,
          fontWeight: variant === "primary" ? "600" : "500",
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function ChipButton({
  label,
  active,
  accentColor,
  disabled,
  theme,
  onPress,
}: {
  label: string;
  active?: boolean;
  accentColor?: string;
  disabled?: boolean;
  theme: BoardTheme;
  onPress: () => void;
}) {
  const colors = theme.colors;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={{
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 999,
        backgroundColor: active ? colors.foreground : colors.surface0,
        borderWidth: 1,
        borderColor: active ? colors.foreground : accentColor ?? colors.border,
        opacity: disabled ? 0.5 : 1,
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
      }}
    >
      {accentColor && !active ? (
        <View
          style={{
            width: 7,
            height: 7,
            borderRadius: 999,
            backgroundColor: accentColor,
          }}
        />
      ) : null}
      <Text
        style={{
          color: active ? colors.surface0 : colors.foreground,
          fontSize: 12,
          fontWeight: active ? "600" : "400",
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function getTaskStatusLabel(status: string, waitKind?: string | null): string {
  if (status === "Waiting" && waitKind === "WorkflowApproval") return "待审批";
  if (status === "Waiting" && waitKind === "HumanAction") return "待人工处理";
  if (status === "Waiting" && waitKind === "UserPaused") return "💤 已休眠";
  return STATUS_LABELS[status] ?? status;
}

export function StatusBadge({
  status,
  waitKind,
  theme,
}: {
  status: string;
  waitKind?: string | null;
  theme: BoardTheme;
}) {
  const isWorkflowApproval = status === "Waiting" && waitKind === "WorkflowApproval";
  const isHumanAction = status === "Waiting" && waitKind === "HumanAction";
  const isUserPaused = status === "Waiting" && waitKind === "UserPaused";
  const accent = isWorkflowApproval || isHumanAction
    ? (STATUS_ACCENT.PlanReady ?? "#f59e0b")
    : isUserPaused
      ? "#8b5cf6"
      : (STATUS_ACCENT[status] ?? theme.colors.foregroundMuted);
  const label = getTaskStatusLabel(status, waitKind);
  return (
    <View
      style={{
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 999,
        backgroundColor: `${accent}22`,
        borderWidth: 1,
        borderColor: `${accent}88`,
      }}
    >
      <Text style={{ color: accent, fontSize: 11, fontWeight: "600" }}>{label}</Text>
    </View>
  );
}

export function TagChip({ tag }: { tag: BoardTag }) {
  const c = tag.color || "#6366f1";
  return (
    <View
      style={{
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
        backgroundColor: `${c}20`,
        borderWidth: 1,
        borderColor: `${c}66`,
      }}
    >
      <Text style={{ color: c, fontSize: 10, fontWeight: "600" }}>{tag.name}</Text>
    </View>
  );
}

export function PanelContainer({
  title,
  subtitle,
  theme,
  onClose,
  headerRight,
  children,
}: {
  title: string;
  subtitle?: string;
  theme: BoardTheme;
  onClose?: () => void;
  headerRight?: ReactNode;
  children: ReactNode;
}) {
  const colors = theme.colors;
  return (
    <View
      style={{
        padding: 12,
        borderRadius: 10,
        backgroundColor: colors.surface1,
        borderWidth: 1,
        borderColor: colors.border,
        gap: 10,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 8,
          paddingBottom: 6,
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
        }}
      >
        <View style={{ flex: 1, minWidth: 140, gap: 2 }}>
          <Text style={{ color: colors.foreground, fontSize: 15, fontWeight: "700" }}>{title}</Text>
          {subtitle ? (
            <Text style={{ color: colors.foregroundMuted, fontSize: 11 }}>{subtitle}</Text>
          ) : null}
        </View>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
          {headerRight}
          {onClose ? <BoardButton label="✕ 关闭" size="xs" theme={theme} onPress={onClose} /> : null}
        </View>
      </View>
      {children}
    </View>
  );
}
