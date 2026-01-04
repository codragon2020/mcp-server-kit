import { HttpError } from './errors.js';
function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
export async function httpJson(url, options = {}) {
    const timeoutMs = options.timeoutMs ?? Number(process.env.HTTP_TIMEOUT_MS ?? 10_000);
    const retries = options.retries ?? 1;
    let lastErr;
    for (let attempt = 0; attempt <= retries; attempt++) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), timeoutMs);
        try {
            const init = {
                method: options.method ?? 'GET',
                signal: controller.signal,
            };
            if (options.headers)
                init.headers = options.headers;
            if (options.body !== undefined)
                init.body = options.body;
            const res = await fetch(url, init);
            if (!res.ok) {
                const text = await res.text().catch(() => '');
                throw new HttpError(`Upstream error ${res.status} ${res.statusText}`, {
                    code: 'UPSTREAM',
                    status: res.status,
                    details: text,
                });
            }
            try {
                return (await res.json());
            }
            catch (err) {
                throw new HttpError('Invalid JSON from upstream', {
                    code: 'INVALID_JSON',
                    details: err instanceof Error ? err.message : String(err),
                });
            }
        }
        catch (err) {
            lastErr = err;
            const isAbort = err instanceof Error && err.name === 'AbortError';
            if (isAbort) {
                lastErr = new HttpError(`Request timed out after ${timeoutMs}ms`, {
                    code: 'TIMEOUT',
                });
            }
            if (attempt < retries) {
                await sleep(150);
                continue;
            }
        }
        finally {
            clearTimeout(timer);
        }
    }
    if (lastErr instanceof HttpError)
        throw lastErr;
    throw new HttpError(lastErr instanceof Error ? lastErr.message : 'Unknown HTTP error', {
        code: 'UNKNOWN',
        details: lastErr,
    });
}
//# sourceMappingURL=httpJson.js.map