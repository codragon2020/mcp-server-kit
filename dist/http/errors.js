export class HttpError extends Error {
    code;
    status;
    details;
    constructor(message, opts) {
        super(message);
        this.name = 'HttpError';
        this.code = opts.code;
        if (opts.status !== undefined)
            this.status = opts.status;
        if (opts.details !== undefined)
            this.details = opts.details;
    }
}
//# sourceMappingURL=errors.js.map