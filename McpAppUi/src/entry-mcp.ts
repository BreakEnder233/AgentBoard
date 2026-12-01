import { mountBoardApp } from './boardApp';
import { McpBoardTransport } from './mcpTransport';

mountBoardApp(new McpBoardTransport());
