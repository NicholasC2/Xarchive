import { authClient } from '#/lib/auth-client'
import { createFileRoute, Link, Outlet } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

export const Route = createFileRoute('/dashboard')({
  component: DashboardLayout,
})

function DashboardLayout() {
  return (
    <div 
        className="flex flex-row gap-3 h-full w-full"
        style={{
            background: "var(--background-2)"
        }}
    >
        <DashboardNav />

        <Outlet />
    </div>
  )
}

function DashboardNav() {
    const {data: session} = authClient.useSession()
    const [hasCredentials, setHasCredentials] = useState(false)

    const credentialLinks = [
        <Link to="/dashboard/change-email">
            Change Email
        </Link>,

        <Link to="/dashboard/change-password">
            Change Password
        </Link>
    ]

    const notVerifiedLinks = [
        <Link to="/dashboard/verify-email">
            Resend Verification Email
        </Link>
    ]

    useEffect(()=>{
        async function updateHasCredentials() {
            const accounts = await authClient.listAccounts()

            if(accounts.data?.some(a => a.providerId == "credential")) {
                setHasCredentials(true)
            }
        }

        updateHasCredentials()
    }, [session])

    return <div style={{
        backgroundColor: "var(--background-2)",
        display: "flex",
        flexDirection: "column",
        gap: "1em",
        padding: "1em",
        border: "1px solid var(--line)"
    }}>
        <Link to="/dashboard">
            Update Info
        </Link>
        
        {session && !session.user.emailVerified && notVerifiedLinks}
        {hasCredentials && credentialLinks}
    </div>
}