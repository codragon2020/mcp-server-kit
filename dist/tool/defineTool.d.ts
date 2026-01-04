import type { z } from 'zod/v4';
import type { ToolDefinition, ToolHandlerContext } from './types.js';
import type { ToolResult } from './responses.js';
type DefineToolArgs<TSchema extends z.ZodTypeAny, TOutput> = {
    name: string;
    description: string;
    inputSchema: TSchema;
    handler: (input: z.infer<TSchema>, ctx: ToolHandlerContext) => Promise<ToolResult<TOutput>>;
};
export declare function defineTool<TSchema extends z.ZodTypeAny, TOutput>(args: DefineToolArgs<TSchema, TOutput>): ToolDefinition<z.infer<TSchema>, TOutput>;
export {};
//# sourceMappingURL=defineTool.d.ts.map