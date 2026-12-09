import type { Shoe } from '#shared/types/shoe'
import { toRun } from '../utils/toRun'

export default defineEventHandler(async (): Promise<Shoe[]> => {
  const shoes = await prisma.shoe.findMany({
    include: {
      runs: { orderBy: { date: 'desc' } },
    },
    orderBy: { id: 'asc' },
  })

  return shoes.map((shoe) => {

    return {
      id: shoe.id,
      brand: shoe.brand,
      model: shoe.model,
      runCount: shoe.runs.length,
      totalKm: shoe.runs.reduce((total, run) => total + run.distanceKm, 0),
      runs: shoe.runs.map((run) => toRun({ ...run, shoe })),
    }
  })
})