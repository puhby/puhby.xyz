import { useEffect, useRef } from "react";
import PompompurinImage from "@/assets/pompompurin.png";
import { cn } from "@/lib/cn";

export function Pompompurin({ className }: { className?: string }) {
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        audioRef.current = new Audio("/audio/squeak1.wav");

        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
            }
        };
    }, []);

    const squeak = (): void => {
        if (!audioRef.current) return;
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch((error: Error) => {
            console.error("Audio playback failed: ", error.message);
        });
    };

    return (
        <button
            className="size-fit cursor-grab! active:cursor-grabbing!"
            type="button"
            onClick={squeak}
            draggable={false}>
            <img
                src={PompompurinImage.src}
                alt=""
                draggable={false}
                className={cn(
                    className,
                    "transition duration-500 ease-out-back select-none active:scale-90 active:scale-x-110 active:ease-out",
                )}
            />
        </button>
    );
}
