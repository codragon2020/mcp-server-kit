import { redactSecrets } from './redact.js';

export type LogLevel = 'silent' | 'error' | 'info' | 'debug';

export type Logger = {
	level: LogLevel;
	debug: (data: unknown, msg?: string) => void;
	info: (data: unknown, msg?: string) => void;
	error: (data: unknown, msg?: string) => void;
};

function shouldLog(current: LogLevel, target: Exclude<LogLevel, 'silent'>) {
	const order: Record<LogLevel, number> = {
		silent: 99,
		error: 2,
		info: 1,
		debug: 0,
	};
	return order[current] <= order[target];
}

function emit(level: Exclude<LogLevel, 'silent'>, data: unknown, msg?: string) {
	const payload = {
		ts: new Date().toISOString(),
		level,
		msg,
		data: redactSecrets(data),
	};
	process.stderr.write(`${JSON.stringify(payload)}\n`);
}

export function createLogger(
	level: LogLevel = (process.env.LOG_LEVEL as LogLevel) ?? 'info'
): Logger {
	return {
		level,
		debug: (data, msg) => {
			if (level === 'silent') return;
			if (!shouldLog(level, 'debug')) return;
			emit('debug', data, msg);
		},
		info: (data, msg) => {
			if (level === 'silent') return;
			if (!shouldLog(level, 'info')) return;
			emit('info', data, msg);
		},
		error: (data, msg) => {
			if (level === 'silent') return;
			if (!shouldLog(level, 'error')) return;
			emit('error', data, msg);
		},
	};
}
