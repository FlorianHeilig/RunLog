import type { UserProfile } from "#shared/types/user"

export default defineEventHandler(async (event): Promise<UserProfile> => {
    const id = Number(getRouterParam(event, 'id'))
    if (!Number.isInteger(id)){
        throw createError({statusCode: 400, statusMessage: 'Identifiant invalide'})
    }

    const user = await prisma.user.findUnique({
        where: {id},
        include: {
            shoes: {select: {id: true, brand: true, model: true} },
            runs: {include: {shoe: true}, orderBy: {date: 'desc'}},
        },
    })

    if (!user) {
        throw createError({statusCode: 404, statusMessage: 'Utilisateur introuvable'})
    }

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