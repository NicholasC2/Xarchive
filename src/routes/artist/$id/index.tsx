import { ReadMore } from '#/components/read-more'
import { getArtist } from '#/server/artists'
import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { Edit } from 'lucide-react'

export const Route = createFileRoute('/artist/$id/')({
	loader: ({ params }) =>
		getArtist({
			data: { id: params.id },
		}),
	component: Artist,
})

function Artist() {
  const artist = Route.useLoaderData()
	
	if (!artist) throw notFound()
	
	return <div className='flex flex-row'>
		<div className='flex-1'>
	
		</div>
		<hr />
		<div className='flex flex-col w-100'>
		<div className='flex flex-row items-center gap-2'>
			<h4 className={'min-w-8 min-h-[1em] overflow-auto text-ellipsis flex items-center w-full'}>
				{artist?.name}

				<Link to={`/artist/$id/edit`} className='ml-auto' params={{id: artist.id}}>
          			<Edit />
				</Link>
			</h4>
		</div>
			<ReadMore text={artist?.bio ?? ""} maxLen={200} />
		</div>
	</div>
}
