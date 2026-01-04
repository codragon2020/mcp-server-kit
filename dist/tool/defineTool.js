export function defineTool(args) {
    const schemaAny = args.inputSchema;
    const inputShape = schemaAny?.shape ?? schemaAny;
    return {
        name: args.name,
        description: args.description,
        inputSchema: args.inputSchema,
        inputShape,
        handler: args.handler,
    };
}
//# sourceMappingURL=defineTool.js.map