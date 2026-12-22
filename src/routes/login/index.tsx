import { createFileRoute } from '@tanstack/react-router'
import { useForm } from '@tanstack/react-form'
import { authClient } from '#/lib/auth-client'
import { useState } from 'react'
import { requireGuest } from '#/lib/auth-proxy'

export const Route = createFileRoute('/login/')({
	beforeLoad: requireGuest,
	component: LoginForm,
})

export default function LoginForm() {
	const [error, setError] = useState('')
	const [loading, setLoading] = useState(false)
	const search = Route.useSearch() as any
	const redirectTo = search.redirect_uri || '/'

	const form = useForm({
		defaultValues: {
			email: '',
			password: '',
		},

		onSubmit: async ({ value }) => {
			setLoading(true)
			setError("")

			const result = await authClient.signIn.email({
				email: value.email,
				password: value.password,
				callbackURL: redirectTo
			})

			if(result.error) {
				setError(result.error.message ?? "")
			}

			setLoading(false)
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
			<h1>Login</h1>

			{/* Email */}
			<form.Field
				name="email"
				children={(field) => (
					<div>
						<label htmlFor={field.name}>Email</label>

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

			{/* Password */}
			<form.Field
				name="password"
				children={(field) => (
					<div>
						<label htmlFor={field.name}>Password</label>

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

			<button 
				type="submit"
				disabled={loading}
			>
				Login
			</button>

			{error && <span className="fail-text">{error}</span>}
		</form>
	)
}
