import { redactSecrets } from './redact.js';
function shouldLog(current, target) {
    const order = {
        silent: 99,
        error: 2,
        info: 1,
        debug: 0,
    };
    return order[current] <= order[target];
}
function emit(level, data, msg) {
    const payload = {
        ts: new Date().toISOString(),
        level,
        msg,
        data: redactSecrets(data),
    };
    process.stderr.write(`${JSON.stringify(payload)}\n`);
}
export function createLogger(level = process.env.LOG_LEVEL ?? 'info') {
    return {
        level,
        debug: (data, msg) => {
            if (level === 'silent')
                return;
            if (!shouldLog(level, 'debug'))
                return;
            emit('debug', data, msg);
        },
        info: (data, msg) => {
            if (level === 'silent')
                return;
            if (!shouldLog(level, 'info'))
                return;
            emit('info', data, msg);
        },
        error: (data, msg) => {
            if (level === 'silent')
                return;
            if (!shouldLog(level, 'error'))
                return;
            emit('error', data, msg);
        },
    };
}
//# sourceMappingURL=logger.js.map