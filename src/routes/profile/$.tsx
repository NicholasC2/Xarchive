import { authClient } from '#/lib/auth-client'
import { createFileRoute, notFound } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import BetterAuthProfilePhoto from '#/integrations/better-auth/profile-photo'
import { ReadMore } from '#/components/read-more'

export const Route = createFileRoute("/profile/$")({
  component: Profile,
})

function Profile() {
  const id = Route.useParams()

  const { data, isPending, error } = useQuery({
    queryKey: ['user', id],
    queryFn: async () => {
      const { data, error } = await authClient.getUser({
        query: {
          id: id._splat ?? ""
        }
      })

      if (error) throw error
      return data
    },
  })

  if (error) return <div>Failed to load user</div>
  if (!data && !isPending) throw notFound()

  return <div className='flex flex-row'>
    <div className='flex-1'>

    </div>
    <hr />
    <div className='flex flex-col w-100'>
      <div className='flex flex-row items-center gap-2'>
        <BetterAuthProfilePhoto imageUrl={data?.image} loading={isPending} />
        <h4 className={'min-w-8 min-h-[1em] overflow-auto text-ellipsis ' + (data ? "" : "loading")}>
          {data?.name}
        </h4>
      </div>
      <ReadMore text={data?.bio ?? ""} maxLen={200} />
    </div>
  </div>
}