import type { Run } from '#shared/types/run'

export default defineEventHandler(async (): Promise<Run[]> => {
  const runs = await prisma.run.findMany({
    include: { shoe: true },
    orderBy: { date: 'desc' },
  })
  
  return runs.map(toRun)
})