import type { z } from 'zod/v4';
import type { Logger } from '../logging/logger.js';
import type { ToolResult } from './responses.js';
export type ToolHandlerContext = {
    logger: Logger;
    requestId: string;
};
export type ToolDefinition<TInput, TOutput> = {
    name: string;
    description: string;
    inputSchema: z.ZodTypeAny;
    inputShape: any;
    handler: (input: TInput, ctx: ToolHandlerContext) => Promise<ToolResult<TOutput>>;
};
//# sourceMappingURL=types.d.ts.map