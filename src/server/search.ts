import { db } from "#/db/db"
import { artists } from "#/db/schema"
import { createServerFn } from "@tanstack/react-start"
import { getTableColumns, sql } from "drizzle-orm"

export type SearchOptions = {
    query: string
    types?: ("artist" | "album" | "song")[]
    limit?: number
}

export const search = createServerFn({ method: "GET" })
    .validator((data: SearchOptions) => data)
    .handler(async ({ data }) => {
        const {
            query,
            types = ["artist", "album", "song"],
            limit = 10,
        } = data

        const normalizedQuery = query.trim()
        const safeLimit = Math.min(Math.max(limit, 1), 50)

        const tables = [
            ...(types.includes("artist")
                ? [{ table: artists, type: "artist" as const }]
                : []),
        ]

        const results = await Promise.all(
            tables.map(async ({ table, type }) => {
                const relevance = normalizedQuery
                    ? sql<number>`
                        similarity(${table.name}, ${normalizedQuery})
                        * (1 + ln(${table.views} + 1))
                    `
                    : sql<number>`${table.views}`

                const rows = await db
                    .select({
                        ...getTableColumns(table),
                        relevance: relevance.as("relevance"),
                    })
                    .from(table)
                    .limit(safeLimit)

                return rows.map(row => ({
                    ...row,
                    type,
                }))
            })
        )

        return results
            .flat()
            .sort((a, b) => b.relevance - a.relevance)
            .slice(0, safeLimit)
    })