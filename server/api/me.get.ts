import type { UserProfile } from '#shared/types/user'

export default defineEventHandler(async (): Promise<UserProfile> => {
  const user = await prisma.user.findFirstOrThrow({
    include: {
      shoes: { select: { id: true, brand: true, model: true } },
      runs: { include: { shoe: true }, orderBy: { date: 'desc' } },
    },
  })

  return {
    id: user.id,
    first: user.first,
    last: user.last,
    shoes: user.shoes,
    runCount: user.runs.length,
    totalKm: user.runs.reduce((total, run) => total + run.distanceKm, 0),
    recentRuns: user.runs.slice(0, 5).map(toRun),
  }
})