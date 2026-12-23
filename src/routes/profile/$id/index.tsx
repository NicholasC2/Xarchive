import { authClient } from '#/lib/auth-client'
import { createFileRoute, notFound } from '@tanstack/react-router'
import BetterAuthProfilePhoto from '#/integrations/better-auth/profile-photo'
import { ReadMore } from '#/components/read-more'

export const Route = createFileRoute("/profile/$id/")({
  loader: ({ params }) =>
    authClient.getUser({
      query: {
        id: params.id
      }
    }),
  component: Profile,
})

function Profile() {
  const user = Route.useLoaderData()

  if (user.error) return <p>Error loading user.</p>
  if (!user.data) throw notFound()

  return <div className='flex flex-row'>
    <div className='flex-1'>

    </div>
    <hr />
    <div className='flex flex-col w-100'>
      <div className='flex flex-row items-center gap-2'>
        <BetterAuthProfilePhoto imageUrl={user.data?.image} />
        <h4 className={'overflow-auto text-ellipsis'}>
          {user.data?.name}
        </h4>
      </div>
      <ReadMore text={user.data?.bio ?? ""} maxLen={200} />
    </div>
  </div>
}