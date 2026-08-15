import type { ReactElement, ReactNode } from "react";

import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";

import { cn } from "@/lib/cn";

import { popupClass } from "./popup-classes";
import type { TooltipAlign, TooltipSide } from "./types";

export interface TooltipProps {
    /** The tooltip content shown on hover. */
    content: ReactNode;

    /**
     * Accessible name for the trigger. Defaults to `content` when it's a
     * string.
     */
    label?: string;

    side?: TooltipSide;
    align?: TooltipAlign;
    sideOffset?: number;

    /** Styling overrides for the popup. */
    className?: string;

    /**
     * How long to wait before opening the tooltip on hover, in ms. Defaults to
     * 150.
     */
    delay?: number;

    /**
     * Whether clicking the trigger closes an open tooltip. Defaults to true.
     */
    closeOnClick?: boolean;

    /** The element that opens the tooltip on hover. */
    children: ReactElement;

    /** Controlled open state. */
    open?: boolean;

    /** Called when the tooltip opens or closes. */
    onOpenChange?: (open: boolean) => void;

    /**
     * Called when the tooltip finishes opening or closing (after animations).
     */
    onOpenChangeComplete?: (open: boolean) => void;
}

export function Tooltip({
    content,
    label,
    side,
    align,
    sideOffset = 8,
    className,
    delay = 150,
    closeOnClick,
    open,
    onOpenChange,
    onOpenChangeComplete,
    children,
}: TooltipProps) {
    return (
        <BaseTooltip.Root
            open={open}
            onOpenChange={onOpenChange}
            onOpenChangeComplete={onOpenChangeComplete}>
            <BaseTooltip.Trigger
                render={children}
                delay={delay}
                closeOnClick={closeOnClick}
                aria-label={
                    label ?? (typeof content === "string" ? content : undefined)
                }
            />
            <BaseTooltip.Portal>
                <BaseTooltip.Positioner
                    side={side}
                    align={align}
                    sideOffset={sideOffset}>
                    <BaseTooltip.Popup className={cn(popupClass, className)}>
                        {content}
                    </BaseTooltip.Popup>
                </BaseTooltip.Positioner>
            </BaseTooltip.Portal>
        </BaseTooltip.Root>
    );
}
