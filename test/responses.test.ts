import { describe, expect, it } from 'vitest';

import { fail, ok } from '../src/tool/responses.js';

describe('responses', () => {
	it('ok() shape', () => {
		const v = ok({ a: 1 }, { requestId: 'r1', durationMs: 5 });
		expect(v.error).toBe(false);
		expect(v.data).toEqual({ a: 1 });
		expect(v.meta?.requestId).toBe('r1');
	});

	it('fail() shape', () => {
		const e = fail('INVALID_INPUT', 'bad', { field: 'x' });
		expect(e.error).toBe(true);
		expect(e.code).toBe('INVALID_INPUT');
		expect(e.details).toEqual({ field: 'x' });
	});
});
