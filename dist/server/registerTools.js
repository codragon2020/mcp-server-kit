import { randomUUID } from 'node:crypto';
function nowMs() {
    return Date.now();
}
function createRequestId() {
    try {
        return randomUUID();
    }
    catch {
        return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    }
}
export function registerTools(server, tools, logger) {
    for (const tool of tools) {
        server.registerTool(tool.name, {
            title: tool.name,
            description: tool.description,
            inputSchema: tool.inputShape,
        }, async (input, _extra) => {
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
                logger.info({ tool: tool.name, requestId, durationMs, status }, 'tool.result');
                const withMeta = result.meta
                    ? { ...result, meta: { ...result.meta, requestId, durationMs } }
                    : { ...result, meta: { requestId, durationMs } };
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(withMeta, null, 2),
                        },
                    ],
                    structuredContent: withMeta,
                };
            }
            catch (err) {
                const durationMs = nowMs() - start;
                logger.error({ tool: tool.name, requestId, durationMs, err }, 'tool.unhandled');
                const output = {
                    error: true,
                    code: 'UNKNOWN',
                    message: err instanceof Error ? err.message : String(err),
                    meta: { requestId, durationMs },
                };
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(output, null, 2),
                        },
                    ],
                    structuredContent: output,
                    isError: true,
                };
            }
        });
    }
}
//# sourceMappingURL=registerTools.js.map