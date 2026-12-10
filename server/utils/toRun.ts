import type { Run as RunRow, Shoe as ShoeRow } from '../../generated/prisma/client'
import type { Run } from '#shared/types/run'

export function toRun(run: RunRow & {shoe?: ShoeRow | null}): Run{
    return {
        id: run.id,
        date: run.date.toISOString(),
        distanceKm: run.distanceKm,
        time: run.time,
        feeling: run.feeling,
        category: run.category,
        comment: run.comment,
        shoe: run.shoe
            ?{id: run.shoe.id, brand: run.shoe.brand, model: run.shoe.model}
            : null,
    }
}