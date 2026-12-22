import { useState } from "react";

interface ReadMoreProps {
    text: string;
    maxLen?: number;
}

export function ReadMore({ text, maxLen = 90 }: ReadMoreProps) {
    const [expanded, setExpanded] = useState(false)

    return (
        <p className="whitespace-normal break-words">
            {expanded ? text : (text.length <= maxLen ? text : text.slice(0, maxLen)+"…")}
            {text.length > maxLen && <a onClick={()=>setExpanded(prev => !prev)} className="ml-1 cursor-pointer text-nowrap">
                {expanded ? "Read less" : "Read more"}
            </a>}
        </p>
    )
}
