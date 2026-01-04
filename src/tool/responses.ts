export type ToolErrorCode =
	| 'INVALID_INPUT'
	| 'UPSTREAM_ERROR'
	| 'TIMEOUT'
	| 'NOT_FOUND'
	| 'UNAUTHORIZED'
	| 'UNKNOWN';

export type Ok<T> = {
	error: false;
	data: T;
	meta?: {
		requestId?: string;
		durationMs?: number;
	};
};

export type ToolError = {
	error: true;
	code: ToolErrorCode;
	message: string;
	details?: unknown;
	meta?: {
		requestId?: string;
		durationMs?: number;
	};
};

export type ToolResult<T> = Ok<T> | ToolError;

export function ok<T>(data: T, meta?: Ok<T>['meta']): Ok<T> {
	if (meta) return { error: false, data, meta };
	return { error: false, data };
}

export function fail(
	code: ToolErrorCode,
	message: string,
	details?: unknown,
	meta?: ToolError['meta']
): ToolError {
	const base: ToolError =
		details === undefined
			? { error: true, code, message }
			: { error: true, code, message, details };

	if (meta) return { ...base, meta };
	return base;
}
