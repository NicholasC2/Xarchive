import { authClient } from '#/lib/auth-client'
import { useForm } from '@tanstack/react-form'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import DashboardNav from '../-nav'
import { requireAuth } from '#/lib/auth-proxy'

export const Route = createFileRoute('/dashboard/change-email/')({
	beforeLoad: requireAuth,
	component: ChangeEmail,
})

export default function ChangeEmail() {
	const [error, setError] = useState('')
	const [loading, setLoading] = useState(false)
  	const [success, setSuccess] = useState(false)

	const form = useForm({
		defaultValues: {
			newEmail: ""
		},

		onSubmit: async ({ value }) => {
			setSuccess(false)
			setLoading(true)
			setError("")

			const result = await authClient.changeEmail({
				newEmail: value.newEmail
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
				<h1>Change Email</h1>

				{/* New Email */}
				<form.Field
					name="newEmail"
					children={(field) => (
						<div>
							<label htmlFor={field.name}>New Email</label>

							<input
								id={field.name}
								type="email"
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
					Change Email
				</button>

				{error && <span className="fail-text">{error}</span>}
        		{success && <span className='success-text'>Email changed, please check the new email to verify</span>}
			</form>
		</div>
	)
}
