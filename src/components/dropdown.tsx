import { ArrowDown, ArrowUp } from "lucide-react";
import { useState, type HtmlHTMLAttributes } from "react";

interface DropDownProps extends HtmlHTMLAttributes<HTMLDivElement> {
    value: string,
    setValue: (value: string) => void
    items: string[]
}

export function DropDown({ items, value, setValue, ...props }: DropDownProps) {
    const [droppedDown, setDroppedDown] = useState(false)

    return (
        <>
            <div
                className={"input relative flex flex-row items-center cursor-pointer " + props.className}
                {...props}
                onClick={()=>setDroppedDown(prev => !prev)}
            >
                <span className="flex-1">
                    {value}
                </span>
                {!droppedDown && <ArrowDown size={16} />}
                {droppedDown && <>
                    <ArrowUp size={16} />
                    <div
                        className='absolute flex flex-col items-center gap-2 p-2 w-full top-full left-0'
                        style={{
                            background: "var(--background-2)",
                            zIndex: 999
                        }}
                    >
                        {items.map(i => <a onClick={()=>setValue(i)} className="w-full text-center">{i}</a>)}
                    </div>
                </>}
            </div>
        </>
    )
}
