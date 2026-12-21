import type { PluginServerContext } from "@getpaseo/plugin/server";
import {
  getBoardSnapshot,
  getTaskDetail,
  handleAgentPermissionBefore,
  injectAgentBoardContext,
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
  const removeOpenHook = server.addHook("agent.open.before", injectAgentBoardContext);
  const removePermissionHook = server.addHook("agent.permission.before", handleAgentPermissionBefore);
  return () => {
    removeOpenHook();
    removePermissionHook();
  };
}
