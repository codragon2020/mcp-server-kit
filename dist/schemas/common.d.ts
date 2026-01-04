import { z } from 'zod/v4';
export declare const UnitsSchema: z.ZodEnum<{
    metric: "metric";
    imperial: "imperial";
}>;
export declare const LatLonSchema: z.ZodObject<{
    lat: z.ZodNumber;
    lon: z.ZodNumber;
}, z.core.$strip>;
export declare const PaginationSchema: z.ZodObject<{
    limit: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
    cursor: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const DateRangeSchema: z.ZodObject<{
    startDate: z.ZodString;
    endDate: z.ZodString;
}, z.core.$strip>;
export declare const QuerySchema: z.ZodObject<{
    query: z.ZodString;
}, z.core.$strip>;
//# sourceMappingURL=common.d.ts.map