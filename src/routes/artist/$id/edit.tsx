import EditArtist from '#/components/edit/artist'
import { createFileRoute } from '@tanstack/react-router'
import { getArtist } from '#/server/artists'

export const Route = createFileRoute('/artist/$id/edit')({
  loader: ({ params }) =>
    getArtist({
      data: { id: params.id },
    }),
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