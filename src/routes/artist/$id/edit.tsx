import EditArtist from '#/components/edit/artist'
import { createFileRoute } from '@tanstack/react-router'
import { getArtist } from '#/server/artists'
import { requireAuthPerson } from '#/lib/auth-proxy'

export const Route = createFileRoute('/artist/$id/edit')({
  loader: ({ params }) =>
    getArtist({
      data: { id: params.id },
    }),
  beforeLoad() {
    const artist = Route.useLoaderData()

    requireAuthPerson(artist.contributor ?? "", `/artist/${artist.id}`)
  },
  component: RouteComponent,
})

function RouteComponent() {
  const artist = Route.useLoaderData()

  return (
    <EditArtist artist={artist}>
      <h1>Edit {artist.name}</h1>
    </EditArtist>
  )
}