import { auth } from "#/lib/auth"
import { createMiddleware } from "@tanstack/react-start"
import { getRequestHeaders } from "@tanstack/react-start/server"

export const requireVerifiedAuth = createMiddleware({ type: 'function' })
    .server(async ({ next }) => {
        const session = await auth.api.getSession({
            headers: getRequestHeaders(),
        })

        if (!session?.user.emailVerified) {
            throw "Your email needs to be verified"
        }

        return next()
    })