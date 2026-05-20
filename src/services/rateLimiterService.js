"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rateLimiterService = void 0;
class RateLimiterService {
    userStatsMap = new Map();
    WINDOW_SIZE_MS = 60 * 1000;
    MAX_REQUESTS = 5;
    /**
     * Process a request for a given user.
     * Returns true if accepted, false if rate-limited.
     */
    processRequest(userId) {
        const now = Date.now();
        let stats = this.userStatsMap.get(userId);
        if (!stats) {
            stats = {
                timestamps: [],
                totalRejected: 0,
            };
            this.userStatsMap.set(userId, stats);
        }
        // Clean up timestamps older than 1 minute (Rolling window)
        stats.timestamps = stats.timestamps.filter((t) => now - t < this.WINDOW_SIZE_MS);
        if (stats.timestamps.length >= this.MAX_REQUESTS) {
            stats.totalRejected += 1;
            return false;
        }
        // Accept request
        stats.timestamps.push(now);
        return true;
    }
    /**
     * Get statistics for all users.
     */
    getAllStats() {
        const now = Date.now();
        const result = {};
        for (const [userId, stats] of this.userStatsMap.entries()) {
            // Return counts relative to the current time window
            const validTimestamps = stats.timestamps.filter((t) => now - t < this.WINDOW_SIZE_MS);
            result[userId] = {
                acceptedInCurrentWindow: validTimestamps.length,
                totalRejected: stats.totalRejected,
            };
        }
        return result;
    }
}
exports.rateLimiterService = new RateLimiterService();
//# sourceMappingURL=rateLimiterService.js.map