import type { PluginServerContext } from "@getpaseo/plugin/server";
import { getBoardSnapshot, injectAgentBoardMcp, runBoardAction } from "./server/board";
import { getBoardSnapshotRpc, runBoardActionRpc } from "./shared/board";

export default function contribute(server: PluginServerContext) {
  server.handle(getBoardSnapshotRpc, getBoardSnapshot);
  server.handle(runBoardActionRpc, runBoardAction);
  const removeHook = server.addHook("agent.open.before", injectAgentBoardMcp);
  return () => {
    removeHook();
  };
}
