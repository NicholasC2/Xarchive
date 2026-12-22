import { authClient } from '#/lib/auth-client'
import { useRef, useState } from 'react'
import BetterAuthProfilePhoto from './profile-photo'
import { Link } from '@tanstack/react-router';
import { createPortal } from 'react-dom';

export default function BetterAuthHeader() {
	const { data: session, isPending } = authClient.useSession()
	const [userMenuShowing, setUserMenuShowing] = useState(false);
	const ref = useRef<HTMLDivElement>(null)

	if (isPending) {
		return (
			<div className="loading w-50 h-8 ml-auto" />
		)
	}

	if (session?.user) {
		const displayName = session.user.name !== "" ? session.user.name : session.user.email

		return (
			<div className='relative' ref={ref} onClick={()=>setUserMenuShowing(prev => !prev)}>
				<div className='flex flex-row-reverse items-center gap-2 cursor-pointer'>
					<BetterAuthProfilePhoto imageUrl={session.user.image} loading={isPending} />
					<div className='select-none max-w-100 overflow-hidden text-ellipsis' title={displayName} >
						{displayName}
					</div>
				</div>
				{userMenuShowing && ref.current && createPortal(
					<div
						className='fixed flex flex-col items-center gap-2 p-2'
						style={{
							zIndex: 9999,
							top: ref.current.getBoundingClientRect().bottom + 8,
    						right: window.innerWidth - ref.current.getBoundingClientRect().right,
							background: "var(--background-2)"
						}}
					>
						<a href={`/profile/${session.user.id}`}>
							Profile
						</a>

						<Link to="/dashboard">
							Dashboard
						</Link>

						<a
							className='cursor-pointer'
							onClick={async () => {
								await authClient.signOut()
								location.reload()
							}}
						>
							Sign Out
						</a>
					</div>,
					document.body
				)}
			</div>
		)
	} else {
		return (
			<div className='flex items-center gap-5 h-8'>
				<Link to="/login">
					Login
				</Link>

				<Link to="/signup">
					Sign up
				</Link>
			</div>
		)
	}
}
