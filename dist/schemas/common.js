import { z } from 'zod/v4';
export const UnitsSchema = z.enum(['metric', 'imperial']);
export const LatLonSchema = z.object({
    lat: z.number().min(-90).max(90),
    lon: z.number().min(-180).max(180),
});
export const PaginationSchema = z.object({
    limit: z.number().int().min(1).max(100).default(20).optional(),
    cursor: z.string().min(1).optional(),
});
export const DateRangeSchema = z.object({
    startDate: z.string().min(1),
    endDate: z.string().min(1),
});
export const QuerySchema = z.object({
    query: z.string().min(1),
});
//# sourceMappingURL=common.js.map