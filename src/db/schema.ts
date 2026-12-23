import { index, integer, jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core"
export * from "../../auth-schema";

export interface Media {
    id: string
    name: string
    description: string
    createdAt: Date
    updatedAt: Date
}

export enum SongSource {
    SOUNDCLOUD = 'Soundcloud',
    SPOTIFY = 'Spotify',
    YOUTUBE = 'Youtube',
}

export interface SongMedia extends Media {
    source: SongSource
    uploadedOn: SongSource[]
}

export enum ImagePurpose {
    BANNER = 'Banner',
    COVER = 'Cover',
    NONE = '',
}

export interface ImageMedia extends Media {
    purpose: ImagePurpose
}

export const artists = pgTable(
  'artist',
  {
    id: uuid('id').defaultRandom().primaryKey(),

    name: text('name').notNull(),

    views: integer("views").notNull().default(0),
    bio: text('bio'),

    media: jsonb('media')
      .$type<Media[]>()
      .notNull()
      .default([]),

    createdAt: timestamp('createdAt').defaultNow().notNull(),
    updatedAt: timestamp('updatedAt')
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index('artist_name_idx').on(table.name),

    index('artist_name_trgm_idx')
        .using('gin', table.name.op('gin_trgm_ops')),
  ],
)

export type Artist = typeof artists.$inferSelect
export type NewArtist = typeof artists.$inferInsert