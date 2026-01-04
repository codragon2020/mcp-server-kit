import { describe, expect, it } from 'vitest';

import { HttpError } from '../src/http/errors.js';
import { mapHttpErrorToToolError } from '../src/http/mapErrors.js';

describe('http error mapping', () => {
	it('maps timeout', () => {
		const err = new HttpError('timeout', { code: 'TIMEOUT' });
		const out = mapHttpErrorToToolError(err);
		expect(out.error).toBe(true);
		if (out.error) expect(out.code).toBe('TIMEOUT');
	});

	it('maps upstream', () => {
		const err = new HttpError('bad gateway', { code: 'UPSTREAM', status: 502 });
		const out = mapHttpErrorToToolError(err);
		expect(out.error).toBe(true);
		if (out.error) expect(out.code).toBe('UPSTREAM_ERROR');
	});
});
