import { cn } from "@/lib/cn";

export const popupClass = cn(
    "relative flex flex-col rounded-2xl whitespace-nowrap select-none",
    "border border-white/10 bg-neutral-950 px-4 py-2",
    "text-base leading-snug text-neutral-100",
    "origin-(--transform-origin)",
    "transition-[transform,opacity] duration-150 ease-out",
    "data-starting-style:transform-[scale(0.94)] data-starting-style:opacity-0",
    "data-starting-style:duration-240 data-starting-style:ease-out-back",
    "data-ending-style:transform-[scale(0.95)] data-ending-style:opacity-0",
    "data-ending-style:duration-120 data-ending-style:ease-out",
    "data-instant:transition-none motion-reduce:transition-none",
);

export const popupSizeClass = cn(
    "h-(--popup-height,auto) w-(--popup-width,auto)",
    "transition-[width,height,opacity,transform] duration-200 ease-out",
    "data-instant:transition-none",
);

export const positionerClass = cn(
    "h-(--positioner-height) w-(--positioner-width)",
    "max-w-(--available-width)",
    "transition-[top,left,right,bottom,transform] duration-200 ease-out",
    "data-instant:transition-none",
);

export const viewportClass = cn(
    "relative overflow-clip",
    "**:data-current:w-full **:data-current:opacity-100",
    "**:data-current:transition-opacity **:data-current:duration-150 **:data-current:ease-out",
    "**:data-previous:w-full **:data-previous:opacity-100",
    "**:data-previous:transition-opacity **:data-previous:duration-150 **:data-previous:ease-out",
    "[&_[data-current][data-starting-style]]:opacity-0",
    "[&_[data-previous][data-ending-style]]:opacity-0",
    "[[data-instant]_&_[data-previous]]:transition-none",
    "[[data-instant]_&_[data-current]]:transition-none",
);
