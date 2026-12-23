import { db } from '#/db/db'
import { artists, type Media, type NewArtist } from '#/db/schema'
import { createServerFn } from '@tanstack/react-start'
import { requireVerifiedAuth } from './proxy'
import { eq } from 'drizzle-orm'

export const addArtist = createServerFn({ method: 'POST' })
    .middleware([requireVerifiedAuth])
    .validator((data: NewArtist) => data)
    .handler(async ({ data }) => {
        try {
            const [artist] = await db.insert(artists).values({
                name: data.name,
                bio: data.bio,
                id: crypto.randomUUID(),
                media: data.media,
                createdAt: new Date(),
                updatedAt: new Date(),
                views: 0
            }).returning()

            return artist
        } catch (error) {
            throw new Error('Failed to create artist')
        }
    })


export const updateArtist = createServerFn({ method: 'POST' })
    .middleware([requireVerifiedAuth])
    .validator((data: {
        id: string
        name: string
        bio: string
        media: Media[]
    }) => data)
    .handler(async ({ data }) => {
        const [artist] = await db
            .update(artists)
            .set({
                name: data.name,
                bio: data.bio,
                media: data.media
            })
            .where(eq(artists.id, data.id))
            .returning()

        if (!artist) {
            throw new Error('Artist not found')
        }

        return artist
    })


export const getArtist = createServerFn({ method: 'GET' })
    .validator((data: { id: string }) => data)
    .handler(async ({ data }) => {
        try {
            const artist = await db.select()
                .from(artists)
                .where(eq(artists.id, data.id))
                .limit(1)

            return artist[0] ?? null
        } catch (error) {
            throw new Error('Failed to fetch artist')
        }
    })