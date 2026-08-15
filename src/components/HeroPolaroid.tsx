import { useEffect, useState } from "react";

import { Polaroid } from "@/components/Polaroid";

import chito01 from "@/assets/chito01.jpg";
import homura01 from "@/assets/homura01.jpg";
import ikamusume01 from "@/assets/ikamusume01.jpg";
import nagisa01 from "@/assets/nagisa01.jpg";
import nagisa02 from "@/assets/nagisa02.jpg";
import yuuko01 from "@/assets/yuuko01.jpg";
import yuuko02 from "@/assets/yuuko02.jpg";

const pictures = [
    chito01,
    homura01,
    ikamusume01,
    nagisa01,
    nagisa02,
    yuuko01,
    yuuko02,
];

export function HeroPolaroid({ className }: { className?: string }) {
    const [src, setSrc] = useState<string>();

    useEffect(() => {
        const random = pictures[Math.floor(Math.random() * pictures.length)];
        setSrc(random.src);
    }, []);

    return <Polaroid src={src} className={className} />;
}