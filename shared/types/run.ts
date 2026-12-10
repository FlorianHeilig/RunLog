import type { RunCategory } from "../utils/runCategories"

export type Run = {
    id: number
    date: string
    distanceKm: number
    time: number
    feeling: number
    category: RunCategory
    comment: string | null
    shoe: { id: number; brand: string; model: string } | null
}