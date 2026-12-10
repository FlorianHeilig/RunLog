export const RUN_CATEGORIES = {
    ROAD: 'Course à pied',
    TRAIL: 'trail',
} as const

export type RunCategory = keyof typeof RUN_CATEGORIES