import { Link, useRouterState } from '@tanstack/react-router'
import { authClient } from '#/lib/auth-client'
import type { Artist } from "#/db/schema";
import { search } from "#/server/search";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import BetterAuthProfilePhoto from '#/integrations/better-auth/profile-photo';
import type { BetterFetchError } from 'better-auth/react';

function getResultUrl(result: Partial<{type: string, id: string}>): string {
  switch (result.type) {
    case "artist":
      	return `/artist/${result.id}`;
    case "album":
      	return `/album/${result.id}`;
    case "track":
      	return `/track/${result.id}`;
	default:
		return "/"
  }
}

function Search() {
	const [query, setQuery] = useState("")
	const ref = useRef<HTMLInputElement>(null);

	const pathname = useRouterState({
		select: (state) => state.location.pathname,
	})

	useEffect(() => {
		setQuery("")
	}, [pathname])

	const { data } = useQuery({
		queryKey: ["search", query],
		queryFn: async (): Promise<Artist[]> => {
			const results = search({
				data: {
					query: query
				}
			})

			return results;
		},
	});

	return (
		<div>
			<input
				type="text"
				ref={ref}
				value={query}
				onChange={(e) => setQuery(e.target.value)}
				placeholder="Search"
			/>

			{ref.current && query.length > 0 && createPortal(
				<div 
					className="fixed flex flex-col gap-2 p-2"
					style={{
						zIndex: 9999,
						top: ref.current.getBoundingClientRect().bottom + 8,
						left: ref.current.getBoundingClientRect().left,
						minWidth: ref.current.getBoundingClientRect().width,
						background: "var(--background-2)"
					}}
				>
					{data?.map((result) => (
						<Link
							key={result.id}
							to={getResultUrl(result)}
							onClick={()=>setQuery("")}
						>
							{result.name}
						</Link>
					))}
				</div>,
				document.body
			)}
		</div>
	);
}

export function Navbar() {
	const { data: session, error, isPending } = authClient.useSession()

	return (
		<div className='flex flex-col'>
			{session?.user && !session?.user.emailVerified && <div className='warn p-1'>
				Your email is not verified <Link to="/dashboard/verify-email">Resend verifcation email</Link>
			</div>}
			<nav className="navbar">
				<Link to="/" className="text-xl font-bold">
					Xarchive
				</Link>

				<Link to="/contribute/artist">
					Contribute
				</Link>

				<Search />

				<div className='flex-1 flex flex-row-reverse items-center' >
					<span className='warn p-1'>Profile pictures coming soon</span>
				</div>

				<div className="overflow-hidden">
					<BetterAuthHeader session={session} isPending={isPending} error={error} />
				</div>
			</nav>
		</div>
	)
}

interface BetterAuthHeader {
	session: typeof authClient.$Infer.Session | null,
	isPending: boolean,
	error: BetterFetchError | null
}

export default function BetterAuthHeader({ session, isPending, error }: BetterAuthHeader) {
	const [userMenuShowing, setUserMenuShowing] = useState(false);
	const ref = useRef<HTMLDivElement>(null)

	console.log('BetterAuthHeader rendered')

	if (isPending) {
		return <div className='loading h-8 w-40' />
	}

	if (session?.user) {
		const displayName = session.user.name !== "" ? session.user.name : session.user.email

		return (
			<div className='relative' ref={ref} onClick={()=>setUserMenuShowing(prev => !prev)}>
				<div className='flex flex-row-reverse items-center gap-2 cursor-pointer'>
					<BetterAuthProfilePhoto imageUrl={session.user.image} />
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
			<div className='flex flex-row-reverse items-center gap-5 h-8'>
				<Link to="/signup">
					Sign up
				</Link>
				
				<Link to="/login">
					Login
				</Link>
			</div>
		)
	}
}
