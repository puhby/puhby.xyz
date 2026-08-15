import { useState } from "react";
import { cn } from "@/lib/cn";

export function Polaroid({
    src,
    className,
}: {
    src?: string;
    className?: string;
}) {
    const [loaded, setLoaded] = useState(false);

    return (
        <div
            className={cn(
                "w-72 rotate-2 transform border border-neutral-200 bg-white p-4 pb-12 shadow-lg",
                className,
            )}>
            <div className="relative aspect-square w-full bg-black/10 after:absolute after:inset-0 after:shadow-[inset_0_1px_4px_rgba(0,0,0,0.08)] after:content-['']">
                <img
                    key={src}
                    draggable={false}
                    className={cn(
                        "aspect-square w-full object-cover transition-opacity duration-500 select-none",
                        loaded ? "opacity-100" : "opacity-0",
                    )}
                    src={src}
                    onLoad={() => setLoaded(true)}
                    onError={() => setLoaded(true)}
                    hidden={!src}
                />
            </div>
        </div>
    );
}