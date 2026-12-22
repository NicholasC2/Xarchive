import { createAuthClient } from 'better-auth/react'
import { getUserClient } from './auth-get-user'

export const authClient = createAuthClient({
    plugins: [
        getUserClient()
    ]
})
