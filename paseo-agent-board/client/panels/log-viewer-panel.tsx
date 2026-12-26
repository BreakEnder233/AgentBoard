import { type PluginScreenProps, useRpc } from "@getpaseo/plugin/client";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Text, TextInput, View } from "react-native";
import { queryBoardDataRpc } from "../../shared/board";
import { BoardButton, ChipButton, PanelContainer, formatShortTime, getInputStyle } from "../ui-primitives";

/* ===================== 5. 运行日志查看面板 ===================== */
export function LogViewerPanel({
  initialTaskId,
  theme,
  onClose,
}: {
  initialTaskId?: number | null;
  theme: PluginScreenProps["theme"];
  onClose: () => void;
}) {
  const colors = theme.colors;
  const inputStyle = getInputStyle(theme);
  const runQuery = useRpc(queryBoardDataRpc);

  const [tab, setTab] = useState<"live" | "files">("live");
  const [level, setLevel] = useState("Information");
  const [taskIdText, setTaskIdText] = useState(initialTaskId ? String(initialTaskId) : "");
  const [search, setSearch] = useState("");
  const [selectedFile, setSelectedFile] = useState<{ kind: "server" | "test"; fileName: string } | null>(null);

  const parsedTaskId = Number(taskIdText.trim()) > 0 ? Number(taskIdText.trim()) : undefined;

  const liveQuery = useQuery({
    queryKey: ["agentboard", "logs", level, parsedTaskId, search],
    queryFn: () => runQuery({ kind: "logs", level, taskId: parsedTaskId, search: search.trim() || undefined, limit: 120 }),
    enabled: tab === "live",
    refetchInterval: 4000,
  });

  const filesQuery = useQuery({
    queryKey: ["agentboard", "logFiles"],
    queryFn: () => runQuery({ kind: "log-files", logKind: "all" }),
    enabled: tab === "files",
  });

  const fileContentQuery = useQuery({
    queryKey: ["agentboard", "logFileContent", selectedFile?.kind, selectedFile?.fileName],
    queryFn: () =>
      runQuery({
        kind: "log-file-content",
        logKind: selectedFile!.kind,
        file: selectedFile!.fileName,
        tailLines: 250,
      }),
    enabled: tab === "files" && Boolean(selectedFile),
  });

  return (
    <PanelContainer
      title="运行日志与排查中心"
      theme={theme}
      onClose={onClose}
      headerRight={
        <View style={{ flexDirection: "row", gap: 6 }}>
          <ChipButton label="实时日志" active={tab === "live"} theme={theme} onPress={() => setTab("live")} />
          <ChipButton label="历史与测试文件" active={tab === "files"} theme={theme} onPress={() => setTab("files")} />
        </View>
      }
    >
      {tab === "live" ? (
        <View style={{ gap: 8 }}>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
            {["Information", "Warning", "Error", "Debug"].map((lv) => (
              <ChipButton key={lv} label={`${lv}+`} active={level === lv} theme={theme} onPress={() => setLevel(lv)} />
            ))}
          </View>
          <View style={{ flexDirection: "row", gap: 6 }}>
            <TextInput
              value={taskIdText}
              onChangeText={setTaskIdText}
              keyboardType="numeric"
              placeholder="工单 #编号"
              placeholderTextColor={colors.foregroundMuted}
              style={{ ...inputStyle, width: 95 }}
            />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="搜索日志关键字..."
              placeholderTextColor={colors.foregroundMuted}
              style={{ ...inputStyle, flex: 1 }}
            />
            <BoardButton label="刷新" size="xs" theme={theme} onPress={() => void liveQuery.refetch()} />
          </View>
          <View style={{ gap: 4 }}>
            {(liveQuery.data?.logs ?? []).slice(-60).reverse().map((entry) => (
              <View
                key={entry.id}
                style={{
                  padding: 6,
                  borderRadius: 6,
                  backgroundColor: colors.surface0,
                  borderWidth: 1,
                  borderColor: entry.level === "Error" ? "#ef444466" : colors.border,
                }}
              >
                <Text style={{ color: colors.foregroundMuted, fontSize: 10 }}>
                  {formatShortTime(entry.timestampUtc)} [{entry.level}] {entry.taskId ? `#${entry.taskId} ` : ""}
                  {entry.category}
                </Text>
                <Text style={{ color: colors.foreground, fontSize: 11 }}>{entry.message}</Text>
                {entry.exception ? (
                  <Text style={{ color: "#ef4444", fontSize: 10 }} numberOfLines={3}>
                    {entry.exception}
                  </Text>
                ) : null}
              </View>
            ))}
          </View>
        </View>
      ) : (
        <View style={{ gap: 8 }}>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
            {(filesQuery.data?.logFiles ?? []).slice(0, 20).map((f) => (
              <ChipButton
                key={`${f.kind}-${f.fileName}`}
                label={`${f.kind === "test" ? "🧪 " : "📄 "}${f.fileName}`}
                active={selectedFile?.fileName === f.fileName}
                theme={theme}
                onPress={() => setSelectedFile({ kind: f.kind === "test" ? "test" : "server", fileName: f.fileName })}
              />
            ))}
          </View>
          {selectedFile ? (
            <View style={{ padding: 8, borderRadius: 6, backgroundColor: colors.surface0, borderWidth: 1, borderColor: colors.border }}>
              <Text style={{ color: colors.foreground, fontSize: 11, lineHeight: 16 }}>
                {fileContentQuery.isLoading ? "读取中..." : (fileContentQuery.data?.logFileContent ?? "（空文件）")}
              </Text>
            </View>
          ) : (
            <Text style={{ color: colors.foregroundMuted, fontSize: 12 }}>点击上方日志文件查看末尾内容。</Text>
          )}
        </View>
      )}
    </PanelContainer>
  );
}
