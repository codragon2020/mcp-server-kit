import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { createLogger } from '../logging/logger.js';
import { registerTools } from './registerTools.js';
export async function createStdioMcpServer(config) {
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
//# sourceMappingURL=createStdioMcpServer.js.map