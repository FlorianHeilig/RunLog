export type Run = {
    id: number
    date: string
    distanceKm: number
    time: number
    feeling: number
    comment: string | null
    shoe: { id: number; brand: string; model: string } | null
}