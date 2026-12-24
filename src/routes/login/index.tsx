import { createFileRoute, useRouter } from '@tanstack/react-router'
import { useForm } from '@tanstack/react-form'
import { authClient } from '#/lib/auth-client'
import { useState } from 'react'
import { requireGuest } from '#/lib/auth-proxy'
import type { Status } from '../__root'
import { FcGoogle } from "react-icons/fc";

export const Route = createFileRoute('/login/')({
	beforeLoad: requireGuest,
	component: LoginForm,
})

export default function LoginForm() {
	const [status, setStatus] = useState<Status>({})

	const router = useRouter();
	const search = Route.useSearch() as any
	const redirectTo = search.redirect_uri || '/'

	const form = useForm({
		defaultValues: {
			email: '',
			password: '',
		},

		onSubmit: async ({ value }) => {
			setStatus({
				status: "loading"
			})

			const result = await authClient.signIn.email({
				email: value.email,
				password: value.password,
				callbackURL: redirectTo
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
					message: "Sign in successful, redirecting..."
				})

				router.navigate({ to: redirectTo })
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
				Login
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
