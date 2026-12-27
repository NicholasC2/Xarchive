import { createFileRoute } from '@tanstack/react-router'
import { requireAuth } from '#/lib/auth-proxy'
import EditArtist from '#/components/edit/artist'
import ContributeNav from './nav'

export const Route = createFileRoute('/contribute/artist')({
  beforeLoad: requireAuth,
  component: ContributeArtist,
})

export default function ContributeArtist() {
  return <EditArtist>
    <ContributeNav />
  </EditArtist>
}
