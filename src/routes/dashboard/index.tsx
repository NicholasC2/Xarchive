import { authClient } from '#/lib/auth-client'
import { createFileRoute } from '@tanstack/react-router'
import DashboardNav from './-nav'
import { useForm } from '@tanstack/react-form'
import { useEffect, useState } from 'react'
import { requireAuth } from '#/lib/auth-proxy'

export const Route = createFileRoute('/dashboard/')({
  	beforeLoad: requireAuth,
	component: UpdateInfo,
})

export default function UpdateInfo() {
	const { data: session } = authClient.useSession()
	const [error, setError] = useState('')
	const [loading, setLoading] = useState(true)
  	const [success, setSuccess] = useState(false)

	useEffect(() => {
		if (session?.user) {
			setLoading(false)
		}
	}, [session?.user])

	const form = useForm({
		defaultValues: {
			name: session?.user.name ?? "",
			// @ts-ignore
			bio: session?.user.bio ?? ""
		},

		onSubmit: async ({ value }) => {
			setSuccess(false)
			setLoading(true)
			setError("")

			const result = await authClient.updateUser({
				name: value.name,
				// @ts-ignore
				bio: value.bio
			})

			if(result.error) {
				setError(result.error.message ?? "")
			} else {
				setSuccess(true)
			}

			setLoading(false)
		},
	})

	return (
		<div 
			className="flex flex-row gap-3 h-full w-full"
			style={{
				background: "var(--background-2)"
			}}
		>
			<DashboardNav />

			<form
				onSubmit={(e) => {
					e.preventDefault()
					e.stopPropagation()
					void form.handleSubmit()
				}}
				style={{
					margin: 0,
					flex: 1,
					border: 0
				}}
			>
				<h1>Update Info</h1>

				{/* Name */}
				<form.Field
					name="name"
					children={(field) => (
						<div>
							<label htmlFor={field.name}>Name</label>

							<input
								id={field.name}
								type="text"
    							value={field.state.value}
								onBlur={field.handleBlur}
								onChange={(e) =>
									field.handleChange(e.target.value)
								}
								disabled={loading}
							/>
						</div>
					)}
				/>

				{/* Bio */}
				<form.Field
					name="bio"
					children={(field) => (
						<div>
							<label htmlFor={field.name}>Bio</label>

							<textarea
								id={field.name}
    							value={field.state.value}
								onBlur={field.handleBlur}
								onChange={(e) =>
									field.handleChange(e.target.value)
								}
								disabled={loading}
							/>
						</div>
					)}
				/>

				<button 
					type="submit"
					disabled={loading}
				>
					Update Info
				</button>

				{error && <span className="fail-text">{error}</span>}
        		{success && <span className='success-text'>Info Updated</span>}
			</form>
		</div>
	)
}
