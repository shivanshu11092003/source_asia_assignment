export interface UserStats {
    timestamps: number[];
    totalRejected: number;
}
declare class RateLimiterService {
    private userStatsMap;
    private readonly WINDOW_SIZE_MS;
    private readonly MAX_REQUESTS;
    /**
     * Process a request for a given user.
     * Returns true if accepted, false if rate-limited.
     */
    processRequest(userId: string): boolean;
    /**
     * Get statistics for all users.
     */
    getAllStats(): Record<string, {
        acceptedInCurrentWindow: number;
        totalRejected: number;
    }>;
}
export declare const rateLimiterService: RateLimiterService;
export {};
//# sourceMappingURL=rateLimiterService.d.ts.map