import { authClient } from '#/lib/auth-client'
import { useForm } from '@tanstack/react-form'
import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import DashboardNav from '../-nav'
import { requireNotSocial } from '#/lib/auth-proxy'
import type { Status } from '#/routes/__root'

export const Route = createFileRoute('/dashboard/change-password/')({
	beforeLoad: requireNotSocial,
	component: ChangePassword,
})


export default function ChangePassword() {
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
			currentPassword: "",
			newPassword: "",
			confirmNewPassword: ""
		},

		onSubmit: async ({ value }) => {
      		setStatus({
				status: "loading"
			})

			if(value.newPassword == value.confirmNewPassword) {
				const result = await authClient.changePassword({
					newPassword: value.newPassword,
					currentPassword: value.currentPassword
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
						message: "Passowrd changed"
					})
				}
			} else {
				setStatus({
					status: "fail",
					message: "Passwords must match"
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
								disabled={status.status == "loading"}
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
								disabled={status.status == "loading"}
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
