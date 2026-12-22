
import { Link } from '@tanstack/react-router'
import "./navbar.css"
import BetterAuthHeader from '#/integrations/better-auth/header-user'
import { authClient } from '#/lib/auth-client'

export function Navbar() {
	const { data: session } = authClient.useSession()

	return (
		<div className='flex flex-col'>
			{session?.user && !session?.user.emailVerified && <div className='warn p-1'>
				Your email is not verified <Link to="/dashboard/verify-email">Resend verifcation email</Link>
			</div>}
			<nav className="navbar">
				<Link to="/" className="text-xl font-bold flex-1">
					Xarchive
				</Link>

				<div className='flex-1' >
					{/* Search */}
				</div>

				<div className="flex-1 overflow-hidden">
					<BetterAuthHeader />
				</div>
			</nav>
		</div>
	)
}
