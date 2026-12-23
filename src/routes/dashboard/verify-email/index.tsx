import { authClient } from '#/lib/auth-client'
import { useForm } from '@tanstack/react-form'
import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import DashboardNav from '../-nav'
import { requireNotVerifiedAuth } from '#/lib/auth-proxy'
import type { Status } from '#/routes/__root'

export const Route = createFileRoute('/dashboard/verify-email/')({
	beforeLoad: requireNotVerifiedAuth,
	component: VerifyEmail,
})


export default function VerifyEmail() {
	const { data: session } = authClient.useSession()
	const [status, setStatus] = useState<Status>({
		status: "loading"
	})

	useEffect(() => {
		if (session?.user) {
			setStatus({})
		}
	}, [session?.user])

	const form = useForm({
		defaultValues: {
			confirmEmail: "",
		},

		onSubmit: async ({ value }) => {
      		setStatus({
				status: "loading"
			})

			const result = await authClient.sendVerificationEmail({
				email: value.confirmEmail
			})

			setStatus({})

			if(result.error) {
				setStatus({
					status: "fail",
					message: result.error.message ?? "Sign in failed"
				})
			} else {
				setStatus({
					status: "success",
					message: "Email sent"
				})
			}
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
								disabled={status.status == "loading"}
							/>
						</div>
					)}
				/>

				<button 
					type="submit"
					disabled={status.status == "loading"}
				>
					Change Password
				</button>

      			{status.message && <span className={`${status.status}-text`}>{status.message}</span>}
			</form>
		</div>
	)
}
