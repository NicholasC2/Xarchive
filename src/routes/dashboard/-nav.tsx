import { Link } from "@tanstack/react-router"
import "./nav.css"
import { authClient } from "#/lib/auth-client"

export default function DashboardNav() {
    const {data: session} = authClient.useSession()

    return <div className="dashboard-nav">
        <Link to="/dashboard">
            Update Info
        </Link>

        <Link to="/dashboard/change-email">
            Change Email
        </Link>

        <Link to="/dashboard/change-password">
            Change Password
        </Link>

        {session?.user && !session?.user.emailVerified && <Link to="/dashboard/verify-email">
            Resend Verification Email
        </Link>}
    </div>
}