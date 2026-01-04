import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';

import { createLogger } from '../logging/logger.js';
import type { Logger } from '../logging/logger.js';
import type { ToolDefinition } from '../tool/types.js';
import { registerTools } from './registerTools.js';

export type CreateStdioMcpServerConfig = {
	name: string;
	version: string;
	tools: Array<ToolDefinition<any, any>>;
	logger?: Logger;
};

export async function createStdioMcpServer(config: CreateStdioMcpServerConfig) {
	const logger = config.logger ?? createLogger();
	const server = new McpServer({
		name: config.name,
		version: config.version,
	});

	registerTools(server, config.tools, logger);

	const transport = new StdioServerTransport();
	await server.connect(transport);

	logger.info({ name: config.name, version: config.version }, 'server.started');
	return server;
}
