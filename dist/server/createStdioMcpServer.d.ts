import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { Logger } from '../logging/logger.js';
import type { ToolDefinition } from '../tool/types.js';
export type CreateStdioMcpServerConfig = {
    name: string;
    version: string;
    tools: Array<ToolDefinition<any, any>>;
    logger?: Logger;
};
export declare function createStdioMcpServer(config: CreateStdioMcpServerConfig): Promise<McpServer>;
//# sourceMappingURL=createStdioMcpServer.d.ts.map