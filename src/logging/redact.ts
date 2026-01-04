const SECRET_KEYS = ['authorization', 'apiKey', 'apikey', 'token', 'password'];

export function redactSecrets(input: unknown): unknown {
	if (!input || typeof input !== 'object') return input;

	if (Array.isArray(input)) return input.map(redactSecrets);

	const obj = input as Record<string, unknown>;
	const out: Record<string, unknown> = {};
	for (const [k, v] of Object.entries(obj)) {
		if (SECRET_KEYS.includes(k.toLowerCase())) {
			out[k] = '[REDACTED]';
			continue;
		}
		out[k] = redactSecrets(v);
	}
	return out;
}
