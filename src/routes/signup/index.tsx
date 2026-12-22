import { createFileRoute } from '@tanstack/react-router'
import { useForm } from '@tanstack/react-form'
import { authClient } from '#/lib/auth-client'
import { useState } from 'react'
import { requireGuest } from '#/lib/auth-proxy'

export const Route = createFileRoute('/signup/')({
	beforeLoad: requireGuest,
	component: SignupForm,
})

export default function SignupForm() {
	const [error, setError] = useState('')
	const [loading, setLoading] = useState(false)
	const search = Route.useSearch() as any
	const redirectTo = search.redirect_uri || '/'

	const form = useForm({
		defaultValues: {
			email: '',
			password: '',
			confirmPassword: '',
			name: ''
		},

		onSubmit: async ({ value }) => {
			setLoading(true)
			setError("")

			if(value.password == value.confirmPassword) {
				const result = await authClient.signUp.email({
					email: value.email,
					password: value.password,
					name: value.name,
					callbackURL: redirectTo
				})

				if(result.error) {
					setError(result.error.message ?? "")
				}
			} else {
				setError("Passwords must match")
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
			<h1>Sign up</h1>
			
			{/* Email */}
			<form.Field
				name="email"
				children={(field) => (
					<div>
						<label htmlFor={field.name}>Email</label>

						<input
							id={field.name}
							type="email"
							autoComplete="off"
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

			{/* Name */}
			<form.Field
				name="name"
				children={(field) => (
					<div>
						<label htmlFor={field.name}>Name</label>

						<input
							id={field.name}
							type="text"
							autoComplete="off"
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

			{/* Confirm password */}
			<form.Field
				name="confirmPassword"
				children={(field) => (
					<div>
						<label htmlFor={field.name}>Confirm password</label>

						<input
							id={field.name}
							type="password"
							autoComplete="new-password"
    						value={field.state.value}
							onBlur={field.handleBlur}
                    		onChange={(e) => field.handleChange(e.target.value)}
							disabled={loading}
						/>
					</div>
				)}
			/>

			<button 
				type="submit"
				disabled={loading}
			>
				Sign up
			</button>

			{error && <span className="fail-text">{error}</span>}
		</form>
	)
}
