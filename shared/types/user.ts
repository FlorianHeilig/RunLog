import type { Run } from "./run"

export type ShoeSummuary = {
    id: number
    brand: string
    model: string
}

export type UserProfile = {
    id: Number
    first: String
    last: String
    shoes: ShoeSummuary[]
    runCount: number
    totalKm: number
    recentRuns: Run[]
}