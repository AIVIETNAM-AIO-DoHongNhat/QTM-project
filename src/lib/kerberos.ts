export const MAX_SKEW_MINUTES = 5
export const loginAllowed = (skewMinutes: number) => Math.abs(skewMinutes) <= MAX_SKEW_MINUTES
