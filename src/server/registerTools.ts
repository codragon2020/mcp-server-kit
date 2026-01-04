import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

import { randomUUID } from 'node:crypto';

import type { Logger } from '../logging/logger.js';
import type { ToolDefinition } from '../tool/types.js';

function nowMs() {
	return Date.now();
}

function createRequestId() {
	try {
		return randomUUID();
	} catch {
		return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
	}
}

export function registerTools(
	server: McpServer,
	tools: Array<ToolDefinition<any, any>>,
	logger: Logger
) {
	for (const tool of tools) {
		server.registerTool(
			tool.name,
			{
				title: tool.name,
				description: tool.description,
				inputSchema: tool.inputShape,
			},
			async (input: any, _extra: any) => {
				const requestId = createRequestId();
				const start = nowMs();

				logger.info({ tool: tool.name, requestId }, 'tool.call');

				try {
					const parsed = tool.inputSchema.parse(input);
					const result = await tool.handler(parsed, {
						logger,
						requestId,
					});

					const durationMs = nowMs() - start;
					const status = result.error ? 'error' : 'ok';
					logger.info(
						{ tool: tool.name, requestId, durationMs, status },
						'tool.result'
					);

					const withMeta = result.meta
						? { ...result, meta: { ...result.meta, requestId, durationMs } }
						: { ...result, meta: { requestId, durationMs } };

					return {
						content: [
							{
								type: 'text' as const,
								text: JSON.stringify(withMeta, null, 2),
							},
						],
						structuredContent: withMeta,
					};
				} catch (err) {
					const durationMs = nowMs() - start;
					logger.error(
						{ tool: tool.name, requestId, durationMs, err },
						'tool.unhandled'
					);

					const output = {
						error: true as const,
						code: 'UNKNOWN' as const,
						message: err instanceof Error ? err.message : String(err),
						meta: { requestId, durationMs },
					};

					return {
						content: [
							{
								type: 'text' as const,
								text: JSON.stringify(output, null, 2),
							},
						],
						structuredContent: output,
						isError: true,
					};
				}
			}
		);
	}
}
