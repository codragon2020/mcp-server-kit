import type { z } from 'zod/v4';

import type { ToolDefinition, ToolHandlerContext } from './types.js';
import type { ToolResult } from './responses.js';

type DefineToolArgs<TSchema extends z.ZodTypeAny, TOutput> = {
	name: string;
	description: string;
	inputSchema: TSchema;
	handler: (
		input: z.infer<TSchema>,
		ctx: ToolHandlerContext
	) => Promise<ToolResult<TOutput>>;
};

export function defineTool<TSchema extends z.ZodTypeAny, TOutput>(
	args: DefineToolArgs<TSchema, TOutput>
): ToolDefinition<z.infer<TSchema>, TOutput> {
	const schemaAny: any = args.inputSchema as any;
	const inputShape = schemaAny?.shape ?? schemaAny;

	return {
		name: args.name,
		description: args.description,
		inputSchema: args.inputSchema,
		inputShape,
		handler: args.handler,
	};
}
