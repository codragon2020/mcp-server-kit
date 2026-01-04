export type HttpErrorCode = 'TIMEOUT' | 'NETWORK' | 'UPSTREAM' | 'INVALID_JSON' | 'UNKNOWN';
export declare class HttpError extends Error {
    readonly code: HttpErrorCode;
    readonly status?: number;
    readonly details?: unknown;
    constructor(message: string, opts: {
        code: HttpErrorCode;
        status?: number;
        details?: unknown;
    });
}
//# sourceMappingURL=errors.d.ts.map