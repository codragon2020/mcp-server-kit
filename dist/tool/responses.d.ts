export type ToolErrorCode = 'INVALID_INPUT' | 'UPSTREAM_ERROR' | 'TIMEOUT' | 'NOT_FOUND' | 'UNAUTHORIZED' | 'UNKNOWN';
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
export declare function ok<T>(data: T, meta?: Ok<T>['meta']): Ok<T>;
export declare function fail(code: ToolErrorCode, message: string, details?: unknown, meta?: ToolError['meta']): ToolError;
//# sourceMappingURL=responses.d.ts.map