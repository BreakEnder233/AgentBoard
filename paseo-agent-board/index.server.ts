import type { PluginServerContext } from "@getpaseo/plugin/server";
import {
  getBoardSnapshot,
  getTaskDetail,
  injectAgentBoardMcp,
  queryBoardData,
  runBoardAction,
} from "./server/board";
import {
  getBoardSnapshotRpc,
  getTaskDetailRpc,
  queryBoardDataRpc,
  runBoardActionRpc,
} from "./shared/board";

export default function contribute(server: PluginServerContext) {
  server.handle(getBoardSnapshotRpc, getBoardSnapshot);
  server.handle(getTaskDetailRpc, getTaskDetail);
  server.handle(queryBoardDataRpc, queryBoardData);
  server.handle(runBoardActionRpc, runBoardAction);
  const removeHook = server.addHook("agent.open.before", injectAgentBoardMcp);
  return () => {
    removeHook();
  };
}
