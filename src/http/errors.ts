export type HttpErrorCode =
	| 'TIMEOUT'
	| 'NETWORK'
	| 'UPSTREAM'
	| 'INVALID_JSON'
	| 'UNKNOWN';

export class HttpError extends Error {
	public readonly code: HttpErrorCode;
	public readonly status?: number;
	public readonly details?: unknown;

	constructor(
		message: string,
		opts: { code: HttpErrorCode; status?: number; details?: unknown }
	) {
		super(message);
		this.name = 'HttpError';
		this.code = opts.code;
		if (opts.status !== undefined) this.status = opts.status;
		if (opts.details !== undefined) this.details = opts.details;
	}
}
