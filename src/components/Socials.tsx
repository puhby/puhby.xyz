import { useEffect, useState } from "react";

import { Tooltip } from "@/components/ui/tooltip";
import type { IconComponent } from "@/types/IconComponent";
import TiktokIcon from "~icons/fa7-brands/tiktok";
import GithubIcon from "~icons/fa7-brands/github";
import DiscordIcon from "~icons/fa7-brands/discord";

interface Social {
    name: string;
    username: string;
    link?: string;
    icon: IconComponent;
}

const socials: Social[] = [
    {
        name: "Tiktok",
        username: "puhby",
        link: "https://tiktok.com/@puhby",
        icon: TiktokIcon,
    },
    {
        name: "GitHub",
        username: "puhby",
        link: "https://github.com/puhby",
        icon: GithubIcon,
    },
    {
        name: "Discord",
        username: "puhby",
        icon: DiscordIcon,
    },
];

const socialIconClasses =
    "size-9 opacity-80 transition ease-out hover:opacity-100";

export function Socials() {
    const [canCopy, setCanCopy] = useState(false);
    const [copiedSocial, setCopiedSocial] = useState<string | null>(null);
    const [openSocial, setOpenSocial] = useState<string | null>(null);

    useEffect(() => {
        setCanCopy(
            typeof navigator !== "undefined" && Boolean(navigator.clipboard),
        );
    }, []);

    const copyUsername = (social: Social) => {
        if (!navigator.clipboard) {
            return;
        }

        navigator.clipboard.writeText(social.username).then(
            () => setCopiedSocial(social.name),
            (err) => {
                console.error("Failed to copy username: ", err);
            },
        );
    };

    return (
        <div className="flex gap-6">
            {socials.map((social) => {
                if (social.link) {
                    return (
                        <Tooltip
                            key={social.name}
                            content={social.name.toLowerCase()}
                            side="bottom"
                            align="center">
                            <a
                                href={social.link}
                                target="_blank"
                                rel="noopener noreferrer">
                                <social.icon className={socialIconClasses} />
                            </a>
                        </Tooltip>
                    );
                }

                const copied = copiedSocial === social.name;
                const hint = canCopy ? "(click to copy)" : social.username;
                const copyLabel = copied
                    ? "copied!"
                    : `${social.name.toLowerCase()} ${hint}`;

                return (
                    <Tooltip
                        key={social.name}
                        content={
                            copied ? (
                                "copied!"
                            ) : (
                                <span className="block text-center">
                                    {social.name.toLowerCase()}
                                    <span className="block text-sm opacity-50">
                                        {hint}
                                    </span>
                                </span>
                            )
                        }
                        label={copyLabel}
                        closeOnClick={false}
                        side="bottom"
                        align="center"
                        open={openSocial === social.name}
                        onOpenChange={(open) => {
                            setOpenSocial((current) =>
                                open
                                    ? social.name
                                    : current === social.name
                                      ? null
                                      : current,
                            );
                        }}
                        onOpenChangeComplete={(open) => {
                            if (!open) {
                                setCopiedSocial((current) =>
                                    current === social.name ? null : current,
                                );
                            }
                        }}>
                        <button
                            type="button"
                            onClick={() => {
                                setOpenSocial(social.name);
                                copyUsername(social);
                            }}>
                            <social.icon className={socialIconClasses} />
                        </button>
                    </Tooltip>
                );
            })}
        </div>
    );
}
