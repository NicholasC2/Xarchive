import { redirect } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'
import { auth } from './auth'

const getSession = createServerFn({ method: 'GET' }).handler(async () => {
	return await auth.api.getSession({
		headers: getRequestHeaders(),
	})
})

const getAccounts = createServerFn({ method: 'GET' }).handler(async () => {
	return await auth.api.listUserAccounts({
        headers: getRequestHeaders(),
    })
})

export async function requireNotSocial() {
    const accounts = await getAccounts()

    const hasCredentials = accounts.some(
        account => account.providerId === 'credential'
    )

	if(!hasCredentials) {
        throw redirect({
            to: '/dashboard',
        })
	}
}

export function requireAuthPerson(
    id: string,
    redirect_to: string
) {
    return async () => {
        if ((await getSession())?.session.id !== id) {
            throw redirect({
                to: redirect_to,
            });
        }
    };
}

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