import type { Run } from "./run"

export type Shoe = {
    id: number
    brand: string
    model: string
    runCount: number
    totalKm: number
    runs: Run[]
}