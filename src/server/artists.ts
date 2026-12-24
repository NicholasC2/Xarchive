import { db } from '#/db/db'
import { artists, type Media, type NewArtist } from '#/db/schema'
import { createServerFn } from '@tanstack/react-start'
import { requireVerifiedAuth } from './proxy'
import { eq } from 'drizzle-orm'
import { auth } from '#/lib/auth'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const addArtist = createServerFn({ method: 'POST' })
    .middleware([requireVerifiedAuth])
    .validator((data: NewArtist) => data)
    .handler(async ({ data }) => {
        try {
            const session = await auth.api.getSession({
                headers: getRequestHeaders()
            })

            const [artist] = await db.insert(artists).values({
                name: data.name,
                bio: data.bio,
                id: crypto.randomUUID(),
                media: data.media?.map(m => ({
                    ...m,
                    contributor: session!.user.id,
                    createdAt: new Date(),
                    updatedAt: new Date()
                })),
                createdAt: new Date(),
                updatedAt: new Date(),
                views: 0,
                contributor: session!.user.id
            }).returning()

            return artist
        } catch (error) {
            throw error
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
        const session = await auth.api.getSession({
            headers: getRequestHeaders(),
        })

        const [existing] = await db
            .select()
            .from(artists)
            .where(eq(artists.id, data.id))

        if (!existing) {
            throw 'Artist not found'
        }

        const media = [
            ...existing.media.filter(
                m => m.contributor !== session!.user.id
            ),
            ...data.media.map(m => ({
                ...m,
                contributor: session!.user.id,
                updatedAt: new Date(),
            })),
        ]

        const [artist] = await db
            .update(artists)
            .set({
                ...(session?.user.id == existing.contributor ? {
                    name: data.name,
                    bio: data.bio,
                }: {}),
                media,
                updatedAt: new Date(),
            })
            .where(eq(artists.id, data.id))
            .returning()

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