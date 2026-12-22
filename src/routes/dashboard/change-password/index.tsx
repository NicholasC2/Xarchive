import { authClient } from '#/lib/auth-client'
import { useForm } from '@tanstack/react-form'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import DashboardNav from '../-nav'
import { requireAuth } from '#/lib/auth-proxy'

export const Route = createFileRoute('/dashboard/change-password/')({
	beforeLoad: requireAuth,
	component: ChangePassword,
})


export default function ChangePassword() {
	const [error, setError] = useState('')
	const [loading, setLoading] = useState(false)
  	const [success, setSuccess] = useState(false)

	const form = useForm({
		defaultValues: {
			currentPassword: "",
			newPassword: "",
			confirmNewPassword: ""
		},

		onSubmit: async ({ value }) => {
			setSuccess(false)
			setLoading(true)
			setError("")

			if(value.newPassword == value.confirmNewPassword) {
				const result = await authClient.changePassword({
					newPassword: value.newPassword,
					currentPassword: value.currentPassword
				})

				if(result.error) {
					setError(result.error.message ?? "")
				} else {
					setSuccess(true)
				}
			} else {
				setError("Passwords must match")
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
				<h1>Change Password</h1>

				{/* Current Password */}
				<form.Field
					name="currentPassword"
					children={(field) => (
						<div>
							<label htmlFor={field.name}>Current Password</label>

							<input
								id={field.name}
								type="password"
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

				{/* New password */}
				<form.Field
					name="newPassword"
					children={(field) => (
						<div>
							<label htmlFor={field.name}>New password</label>

							<input
								id={field.name}
								type="password"
								autoComplete="new-password"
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

				{/* Confirm new password */}
				<form.Field
					name="confirmNewPassword"
					children={(field) => (
						<div>
							<label htmlFor={field.name}>Confirm new password</label>

							<input
								id={field.name}
								type="password"
								autoComplete="new-password"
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
					Change Password
				</button>

				{error && <span className="fail-text">{error}</span>}
        		{success && <span className='success-text'>Password Changed</span>}
			</form>
		</div>
	)
}
