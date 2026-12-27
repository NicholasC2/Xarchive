import { authClient } from "#/lib/auth-client"
import { requireAuth } from "#/lib/auth-proxy"
import { createFileRoute } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import type { Status } from "../__root"
import { useForm } from "@tanstack/react-form"

export const Route = createFileRoute('/dashboard/')({
    beforeLoad: requireAuth,
    component: UpdateInfo,
})

export default function UpdateInfo() {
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
			name: session?.user.name ?? "",
			// @ts-ignore
			bio: session?.user.bio ?? ""
		},

		onSubmit: async ({ value }) => {
			setStatus({
				status: "loading"
			})

			const result = await authClient.updateUser({
				name: value.name,
				// @ts-ignore
				bio: value.bio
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
					message: "Updated info"
				})
			}
		},
	})

	return <form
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
                        disabled={status.status == "loading"}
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
                        disabled={status.status == "loading"}
                    />
                </div>
            )}
        />

        <button 
            type="submit"
            disabled={status.status == "loading"}
        >
            Update Info
        </button>

        {status.message && <span className={`${status.status}-text`}>{status.message}</span>}
    </form>
}
