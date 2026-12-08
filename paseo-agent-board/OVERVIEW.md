# AgentBoard

Connects Paseo to a local AgentBoard server so you can view tasks, monitor merge and test queues, and run common task actions from the Paseo sidebar.

## How it works

The server entry fetches board snapshots and sends task actions over HTTP to the local AgentBoard daemon, and uses `agent.open.before` to attach the AgentBoard HTTP MCP endpoint (`http://127.0.0.1:18490/mcp`) when the local server is online so Paseo sessions receive AgentBoard tools eagerly on startup. The client entry renders a cross-platform board screen and sidebar shortcut.

## Setup

Start your local AgentBoard server on `http://127.0.0.1:18490`, or set `AGENTBOARD_SERVER_URL` in the Paseo daemon environment to point to another address. Supports Paseo `>=0.19.1`.

## Capabilities and data

Reads task lists, concurrency slots, merge queue, and test queue status from the configured AgentBoard server, and sends publish, approve-plan, retry, cancel, archive, and dispatch-pause requests to that same server. No data is sent to third-party services.
