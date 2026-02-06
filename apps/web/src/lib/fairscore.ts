export function getTier(score: number | null) {
    if (!score || score < 300) return "TIER_0";
    if (score < 600) return "TIER_1";
    if (score < 800) return "TIER_2";
    return "TIER_3";
}

export const TIER_RULES = {
    TIER_0: {
        maxTaskValue: 5,
        payoutDelayHours: 48,
        maxConcurrentTasks: 1,
    },
    TIER_1: {
        maxTaskValue: 25,
        payoutDelayHours: 24,
        maxConcurrentTasks: 2,
    },
    TIER_2: {
        maxTaskValue: 100,
        payoutDelayHours: 0,
        maxConcurrentTasks: 5,
    },
    TIER_3: {
        maxTaskValue: 500,
        payoutDelayHours: 0,
        maxConcurrentTasks: Infinity,
    },
};
