import { createFileRoute, useRouter } from '@tanstack/react-router'
import { useState } from 'react'
import type { Status } from '../__root'
import { useForm } from '@tanstack/react-form'
import ContributeNav from './-nav'
import { requireAuth } from '#/lib/auth-proxy'
import { addArtist } from '#/server/artists'
import EditArtist from '#/components/edit/artist'

export const Route = createFileRoute('/contribute/artist')({
  beforeLoad: requireAuth,
  component: ContributeArtist,
})

export default function ContributeArtist() {
  const [status, setStatus] = useState<Status>({})
  const router = useRouter();

  const form = useForm({
    defaultValues: {
      name: '',
      bio: '',
      media: [],
    },

    onSubmit: async ({ value }) => {
      setStatus({
        status: "loading"
      })

      try {
        setStatus({})

        const artist = await addArtist({
          data: {
            name: value.name,
            bio: value.bio,
          },
        })

        setStatus({
          status: "success",
          message: "Added artist"
        })

        router.navigate({ to: `/artist/${artist.id}` })
      } catch(err) {
        if(typeof err == "string") {
          setStatus({
            status: "fail",
            message: err
          })
        }
      }
    },
  })

  return (
    <>
      <EditArtist >
        <ContributeNav />
      </EditArtist>
    </>
  )
}
