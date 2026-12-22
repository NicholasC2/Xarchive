import { authClient } from '#/lib/auth-client'
import { useForm } from '@tanstack/react-form'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import DashboardNav from '../-nav'
import { requireNotVerifiedAuth } from '#/lib/auth-proxy'

export const Route = createFileRoute('/dashboard/verify-email/')({
	beforeLoad: requireNotVerifiedAuth,
	component: VerifyEmail,
})


export default function VerifyEmail() {
	const [error, setError] = useState('')
	const [loading, setLoading] = useState(false)
  	const [success, setSuccess] = useState(false)

	const form = useForm({
		defaultValues: {
			confirmEmail: "",
		},

		onSubmit: async ({ value }) => {
      		setSuccess(false)
			setLoading(true)
			setError("")

			const result = await authClient.sendVerificationEmail({
				email: value.confirmEmail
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
				<h1>Resend Verification Email</h1>

				{/* Confirm email */}
				<form.Field
					name="confirmEmail"
					children={(field) => (
						<div>
							<label htmlFor={field.name}>Confirm email</label>

							<input
								id={field.name}
								type="email"
								autoComplete="email"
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
        		{success && <span className='success-text'>Email Sent</span>}
			</form>
		</div>
	)
}
