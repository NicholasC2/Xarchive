import { createFileRoute, useRouter } from '@tanstack/react-router'
import { useForm } from '@tanstack/react-form'
import { authClient } from '#/lib/auth-client'
import { useState } from 'react'
import { requireGuest } from '#/lib/auth-proxy'
import type { Status } from '../__root'
import { FcGoogle } from 'react-icons/fc'

export const Route = createFileRoute('/signup/')({
	beforeLoad: requireGuest,
	component: SignupForm,
})

export default function SignupForm() {
	const [status, setStatus] = useState<Status>({})
	const router = useRouter();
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
			setStatus({
				status: "loading"
			})

			if(value.password == value.confirmPassword) {
				const result = await authClient.signUp.email({
					email: value.email,
					password: value.password,
					name: value.name
				})

				setStatus({})

				if(result.error) {
					setStatus({
						status: "fail",
						message: result.error.message ?? "Sign up failed"
					})
				} else {
					setStatus({
						status: "success",
						message: "Sign up successful, redirecting..."
					})

					router.navigate({ to: redirectTo })
				}
			} else {
				setStatus({
					status: "fail",
					message: "Passwords must match"
				})
			}
		},
	})

	async function socialSignIn(provider: string) {
		await authClient.signIn.social({
			provider
		})
	}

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
							disabled={status.status == "loading"}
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
							disabled={status.status == "loading"}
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
							disabled={status.status == "loading"}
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
							disabled={status.status == "loading"}
						/>
					</div>
				)}
			/>

			<button 
				type="submit"
				disabled={status.status == "loading"}
			>
				Sign up
			</button>

			<div className='flex flex-row gap-2'>
				<button onClick={()=>socialSignIn("google")} className='secondary flex-1 flex items-center justify-center'>
					<FcGoogle size={24} />
				</button>
			</div>

      		{status.message && <span className={`${status.status}-text`}>{status.message}</span>}
		</form>
	)
}
