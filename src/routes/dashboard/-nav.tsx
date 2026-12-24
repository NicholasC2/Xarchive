import { Link } from "@tanstack/react-router"
import "./nav.css"
import { authClient } from "#/lib/auth-client"
import { useEffect, useState } from "react"

export default function DashboardNav() {
    const {data: session} = authClient.useSession()

    const [hasCredentials, setHasCredentials] = useState(false)

    useEffect(()=>{
        async function updateHasCredentials() {
            const accounts = await authClient.listAccounts()

            if(accounts.data) {
                setHasCredentials(accounts.data.some(account => account.providerId === 'credential'))
            }
        }

        updateHasCredentials()
    }, [session])

    return <div className="dashboard-nav">
        <Link to="/dashboard">
            Update Info
        </Link>

        {session?.user && hasCredentials && <Link to="/dashboard/change-email">
            Change Email
        </Link>}

        {session?.user && hasCredentials && <Link to="/dashboard/change-password">
            Change Password
        </Link>}

        {session?.user && !session?.user.emailVerified && <Link to="/dashboard/verify-email">
            Resend Verification Email
        </Link>}
    </div>
}