import type { Run } from '#shared/types/run'

export default defineEventHandler(async (): Promise<Run[]> => {
  const runs = await prisma.run.findMany({
    orderBy: { date: 'desc' },
  })

  return runs.map((run) => ({
    id: run.id,
    date: run.date.toISOString(),
    distanceKm: run.distanceKm,
    time: run.time,
    feeling: run.feeling,
    comment: run.comment,
  }))
})