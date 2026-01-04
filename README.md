# @your-scope/mcp-server-kit

A small TypeScript helper library for building MCP (Model Context Protocol) servers using `@modelcontextprotocol/sdk` over **stdio**.

## Features

- Server bootstrapping over stdio (`createStdioMcpServer`)
- Standardized tool definition helper (`defineTool`)
- Consistent response envelope (`ok` / `fail`)
- HTTP JSON utility with timeout + retry (`httpJson`)
- Lightweight structured logger with redaction
- Shared Zod schemas

## Install

```bash
npm install @your-scope/mcp-server-kit
```

## Usage

```ts
import { z } from 'zod/v4';
import {
	createStdioMcpServer,
	defineTool,
	ok,
} from '@your-scope/mcp-server-kit';

const helloTool = defineTool({
	name: 'hello_tool',
	description: 'Say hello',
	inputSchema: z.object({ name: z.string() }),
	handler: async ({ name }) => ok({ greeting: `Hello, ${name}!` }),
});

await createStdioMcpServer({
	name: 'example',
	version: '0.1.0',
	tools: [helloTool],
});
```

## Development

```bash
npm run build
npm test
```
