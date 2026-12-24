
import { useEffect, useState, type ReactNode } from 'react'
import { useRouter } from '@tanstack/react-router'
import { useForm } from '@tanstack/react-form'

import { addArtist, updateArtist } from '#/server/artists'
import type { Status } from '#/routes/__root'
import type { Artist, Media } from '#/db/schema'

import EditMedia, { type UploadMedia } from './media'
import { authClient } from '#/lib/auth-client'

type EditArtistProps = {
	artist?: Artist
	children?: ReactNode
}

export default function EditArtist({ artist, children }: EditArtistProps) {
	const [status, setStatus] = useState<Status>({
		status: "loading"
	})
	const router = useRouter()
	const { data: session } = authClient.useSession()

	useEffect(()=>{
		if(session) {
			setStatus({})

			form.reset({
				name: artist?.name ?? '',
				bio: artist?.bio ?? '',
				media: (artist?.media.filter(
					m => m.contributor === session?.user.id
				) ?? []).map(m => ({
					media: m,
				} as UploadMedia)),
			})
		} else {
			setStatus({
				status: "loading"
			})
		}
	}, [session])

	const isEditing = !!artist

	const form = useForm({
		defaultValues: {
			name: artist?.name ?? '',
			bio: artist?.bio ?? '',
			media: [] as UploadMedia[],
		},

		onSubmit: async ({ value }) => {
			setStatus({ status: 'loading' })

			try {
				// upload media

				const result = isEditing
					? await updateArtist({
							data: {
								id: artist.id,
								name: value.name,
								bio: value.bio,
								media: value.media.map(m => ({
									...m.media
								} as Media)),
							},
						})
					: await addArtist({
							data: {
								name: value.name,
								bio: value.bio,
								media: value.media.map(m => ({
									...m.media
								} as Media)),
							},
						})

				await router.navigate({
					to: '/artist/$id',
					params: { id: result.id },
				})
			} catch (err) {
				setStatus({
					status: 'fail',
					message: typeof err === 'string'
						? err
						: 'Something went wrong',
				})
			}
		},
	})

	return (
		<form
			onSubmit={(e) => {
				e.preventDefault()
				e.stopPropagation()
				void form.handleSubmit()
			}}
		>
			{children}

			<form.Field
				name="name"
				children={(field) => (
					<div>
						<label htmlFor={field.name}>Name</label>

						<input
							id={field.name}
							value={field.state.value}
							onBlur={field.handleBlur}
							onChange={(e) => field.handleChange(e.target.value)}
							disabled={status.status === 'loading'}
						/>
					</div>
				)}
			/>

			<form.Field
				name="bio"
				children={(field) => (
					<div>
						<label htmlFor={field.name}>Bio</label>

						<textarea
							id={field.name}
							value={field.state.value}
							onBlur={field.handleBlur}
							onChange={(e) => field.handleChange(e.target.value)}
							disabled={status.status === 'loading'}
						/>
					</div>
				)}
			/>

			<form.Field
				name="media"
				children={(field) => (
					<EditMedia
						media={field.state.value ?? []}
						onChange={field.handleChange}
						disabled={status.status === 'loading'}
					/>
				)}
			/>

			<button
				type="submit"
				disabled={status.status === 'loading'}
			>
				{isEditing
					? 'Update Artist'
					: 'Create Artist'}
			</button>

			{status.message && (
				<span className={`${status.status}-text`}>
					{status.message}
				</span>
			)}
		</form>
	)
}
