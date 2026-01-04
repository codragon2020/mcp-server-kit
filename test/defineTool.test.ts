import { describe, expect, it } from 'vitest';
import { z } from 'zod/v4';

import { defineTool } from '../src/tool/defineTool.js';
import { ok } from '../src/tool/responses.js';

describe('defineTool', () => {
	it('keeps typing from schema', async () => {
		const t = defineTool({
			name: 't',
			description: 't',
			inputSchema: z.object({ name: z.string() }),
			handler: async (input) => ok({ greeting: `hi ${input.name}` }),
		});

		const result = await t.handler(
			{ name: 'x' },
			{ logger: console as any, requestId: 'r' }
		);
		expect(result.error).toBe(false);
	});
});
