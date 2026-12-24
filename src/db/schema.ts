import { index, integer, jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core"
export * from "../../auth-schema";
import { user } from "./schema";

export interface Comment {
    commenter: string // userid
    message: string
}

interface BaseMedia {
    id: string
    description: string
    createdAt: Date
    updatedAt: Date
    contributor: string
}

export enum SongSource {
    SOUNDCLOUD = 'Soundcloud',
    SPOTIFY = 'Spotify',
    YOUTUBE = 'Youtube',
    UNKNOWN = 'Unknown',
}

export enum ImagePurpose {
    BANNER = 'Banner',
    COVER = 'Cover',
    NONE = 'None',
}

export interface SongMedia extends BaseMedia {
    type: 'song'
    source: SongSource
}

export interface ImageMedia extends BaseMedia {
    type: 'image'
    purpose: ImagePurpose
}

export interface VideoMedia extends BaseMedia {
    type: 'video'
}

export type Media = SongMedia | ImageMedia | VideoMedia

export const artists = pgTable(
  'artist',
  {
    id: uuid('id').defaultRandom().primaryKey(),

    name: text('name').notNull(),

    views: integer("views").notNull().default(0),
    bio: text('bio'),

    contributor: text("contributor").references(() => user.id, {
        onDelete: "set null",
    }),

    media: jsonb('media')
      .$type<Media[]>()
      .notNull()
      .default([]),

    comments: jsonb('comments')
      .$type<Comment[]>()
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