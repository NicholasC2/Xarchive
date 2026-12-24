import { User } from 'lucide-react'
import type { HtmlHTMLAttributes } from 'react'

interface BetterAuthProfilePhotoProps extends HtmlHTMLAttributes<HTMLDivElement> {
	imageUrl?: string | null
	loading?: boolean
}

export default function BetterAuthProfilePhoto({
	imageUrl,
	loading = false,
	...props
}: BetterAuthProfilePhotoProps) {
	return (
		<div
			className={"h-8 w-8 shrink-0 flex items-center justify-center rounded-full overflow-hidden " + props.className}
			style={{ background: 'var(--line)', ...props.style }}
			{...props}
		>
			{loading ? (
				<div className="loading h-full w-full rounded-full" />
			) : imageUrl ? (
				<img
					src={imageUrl}
					alt="Profile"
    				referrerPolicy="no-referrer"
					className="h-full w-full object-cover"
				/>
			) : (
				<User
					className="h-5 w-5"
					aria-hidden="true"
				/>
			)}
		</div>
	)
}