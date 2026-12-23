
import { useState, type ReactNode } from 'react'
import { useRouter } from '@tanstack/react-router'
import { useForm } from '@tanstack/react-form'

import { addArtist, updateArtist } from '#/server/artists'
import type { Status } from '#/routes/__root'
import type { Artist } from '#/db/schema'

import EditMedia from './media'

type EditArtistProps = {
	artist?: Artist
	children?: ReactNode
}

export default function EditArtist({ artist, children }: EditArtistProps) {
	const [status, setStatus] = useState<Status>({})
	const router = useRouter()

	const isEditing = !!artist

	const form = useForm({
		defaultValues: {
			name: artist?.name ?? '',
			bio: artist?.bio ?? '',
			media: artist?.media ?? [],
		},

		onSubmit: async ({ value }) => {
			setStatus({ status: 'loading' })

			try {
				const result = isEditing
					? await updateArtist({
							data: {
								id: artist.id,
								name: value.name,
								bio: value.bio,
								media: value.media,
							},
						})
					: await addArtist({
							data: {
								name: value.name,
								bio: value.bio,
								media: value.media,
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
