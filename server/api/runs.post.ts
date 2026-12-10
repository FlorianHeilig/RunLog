import { z } from "zod";

const runSchema = z.object({
    date: z.iso.date(),
    distanceKm: z.number().positive().max(300),
    time: z.number().int().positive(),
    feeling: z.number().int().min(1).max(5),
    category: z.enum(['ROAD', 'TRAIL']),
    shoeId: z.number().int().nullable(),
    comment: z.string().max(500).nullable(),
})

export default defineEventHandler(async (event) => {
    const body = await readValidatedBody(event, runSchema.parse)

    const user = await prisma.user.findFirstOrThrow()

    const run = await prisma.run.create({
        data: {
            ...body,
            date: new Date(body.date),
            userId: user.id,
        },
        include: {shoe: true},
    })

    setResponseStatus(event, 201)
    return toRun(run)
})