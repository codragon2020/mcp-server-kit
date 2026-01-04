export type HttpJsonOptions = {
    method?: string;
    headers?: Record<string, string>;
    body?: string;
    timeoutMs?: number;
    retries?: number;
};
export declare function httpJson<T>(url: string, options?: HttpJsonOptions): Promise<T>;
//# sourceMappingURL=httpJson.d.ts.map