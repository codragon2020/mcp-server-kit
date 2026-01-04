import { HttpError } from './errors.js';
import { fail } from '../tool/responses.js';
export function mapHttpErrorToToolError(err) {
    if (err instanceof HttpError) {
        switch (err.code) {
            case 'TIMEOUT':
                return fail('TIMEOUT', err.message, err.details);
            case 'UPSTREAM':
                return fail('UPSTREAM_ERROR', err.message, {
                    status: err.status,
                    details: err.details,
                });
            case 'INVALID_JSON':
                return fail('UPSTREAM_ERROR', err.message, err.details);
            case 'NETWORK':
                return fail('UPSTREAM_ERROR', err.message, err.details);
            default:
                return fail('UNKNOWN', err.message, err.details);
        }
    }
    return fail('UNKNOWN', err instanceof Error ? err.message : String(err), err);
}
//# sourceMappingURL=mapErrors.js.map