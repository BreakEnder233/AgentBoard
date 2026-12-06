import type { PluginClientContext, PluginSidebarItemProps } from "@getpaseo/plugin/client";
import { SidebarRow } from "@getpaseo/plugin/client/ui";
import { AgentBoardScreen } from "./client/board-screen";

function AgentBoardSidebarItem({ currentScreen, openScreen }: PluginSidebarItemProps) {
  return (
    <SidebarRow
      icon="Kanban"
      active={currentScreen?.screenId === "board"}
      onPress={() => openScreen({ screenId: "board" })}
    />
  );
}

export default function contribute(client: PluginClientContext) {
  client.addScreen({
    id: "board",
    title: "AgentBoard",
    Component: AgentBoardScreen,
  });
  client.addSidebarHeaderItem({
    id: "board",
    title: "AgentBoard",
    Component: AgentBoardSidebarItem,
  });
  client.addCommandCenterItem({
    id: "open-agent-board",
    title: "打开 AgentBoard 看板",
    icon: "Kanban",
    context: "global",
    onSelect({ openScreen }) {
      openScreen({ screenId: "board" });
    },
  });
  return () => {};
}
