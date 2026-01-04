export function ok(data, meta) {
    if (meta)
        return { error: false, data, meta };
    return { error: false, data };
}
export function fail(code, message, details, meta) {
    const base = details === undefined
        ? { error: true, code, message }
        : { error: true, code, message, details };
    if (meta)
        return { ...base, meta };
    return base;
}
//# sourceMappingURL=responses.js.map