import postgres from 'postgres'
import { drizzle } from 'drizzle-orm/postgres-js'

import * as schema from './schema.ts'
import { getDatabaseUrl } from '../database-url'

const globalForDb = globalThis as unknown as {
    db: ReturnType<typeof createDb> | undefined
}

function createDb() {
    const client = postgres(getDatabaseUrl())

    return drizzle(client, { schema })
}

export const db = globalForDb.db ?? createDb()

if (process.env.NODE_ENV !== 'production') {
    globalForDb.db = db
}