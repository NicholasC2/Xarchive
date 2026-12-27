import { Link, useLocation } from '@tanstack/react-router'
import type { AnchorHTMLAttributes } from 'react';

export default function ContributeNav() {
    return <>
        <h1>Contribute</h1>
        <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "calc(var(--spacing) * 1)"
        }}>
            <ContributeLink
                to="/contribute/artist"
            >
                Artist
            </ContributeLink>
        </div>
    </>
}

interface ContributeLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    to: string;
}

function ContributeLink({ to, children, className, style, ...props }: ContributeLinkProps) {
    const location = useLocation()

    return (
        <Link
            to={to}
            className={`flex-1 button ${className ?? ""}`}
            style={{
                backgroundColor: location.href.includes(to)
                    ? "var(--line)"
                    : "",
                ...style
            }}
            {...props}
        >
            {children}
        </Link>
    )
}
