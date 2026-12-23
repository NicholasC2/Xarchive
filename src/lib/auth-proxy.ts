import { redirect } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'
import { auth } from './auth'

const getSession = createServerFn({ method: 'GET' }).handler(async () => {
	return await auth.api.getSession({
		headers: getRequestHeaders(),
	})
})

export async function requireAuth({ location }: {
    location: { href: string }
}) {
	if(!(await getSession())?.session) {
        throw redirect({
            to: '/login',
            search: {
                redirect_uri: location.href,
            },
        })
	}
}

export async function requireVerifiedAuth() {
	if(!(await getSession())?.user.emailVerified) {
        throw redirect({
            to: '/dashboard'
        })
	}
}

export async function requireNotVerifiedAuth() {
	if((await getSession())?.user.emailVerified) {
        throw redirect({
            to: '/dashboard'
        })
	}
}

export async function requireGuest() {
	if((await getSession())?.session) {
		throw redirect({
			to: '/dashboard',
		})
	}
}