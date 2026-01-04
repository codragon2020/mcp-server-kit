export type LogLevel = 'silent' | 'error' | 'info' | 'debug';
export type Logger = {
    level: LogLevel;
    debug: (data: unknown, msg?: string) => void;
    info: (data: unknown, msg?: string) => void;
    error: (data: unknown, msg?: string) => void;
};
export declare function createLogger(level?: LogLevel): Logger;
//# sourceMappingURL=logger.d.ts.map