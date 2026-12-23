"use client";

import { Fragment, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import ArenaBackground from "@/components/arena/ArenaBackground";
import GlassButton from "@/components/buttons/GlassButton";
import ArrowIcon from "@/components/ui/ArrowIcon";
import Dot from "@/components/ui/Dot";
import { ARCHIVE_2026_URL, SUMMIT_DATE, SUMMIT_DATE_LABEL } from "@/config/summit";

const TARGET_TIME = SUMMIT_DATE.getTime();

interface CountdownUnit {
    value: string;
    label: string;
}

export default function Hero() {
    // The hero is on every page; only the front page uses it as the page's <h1>.
    const isHome = usePathname() === "/";
    const Title = isHome ? "h1" : "p";
    const [remainingMs, setRemainingMs] = useState<number | null>(null);

    useEffect(() => {
        const tick = () => setRemainingMs(Math.max(0, TARGET_TIME - Date.now()));
        tick();
        const intervalId = window.setInterval(tick, 1000);
        return () => window.clearInterval(intervalId);
    }, []);

    // Countdown in the browser tab on the front page only. Done client-side so search
    // results keep the static title from the metadata instead of a stale day count.
    const daysLeft = remainingMs === null ? null : Math.floor(remainingMs / 86_400_000);
    const isToday = remainingMs === 0;
    useEffect(() => {
        if (!isHome || daysLeft === null) return;
        const tabTitle = isToday ? "Today! | NORSTEC Summit 2027" : `${daysLeft} Days | NORSTEC Summit 2027`;
        const apply = () => {
            if (document.title !== tabTitle) document.title = tabTitle;
        };
        apply();
        // Next.js writes the metadata title after navigation/hydration — re-apply when it does.
        const observer = new MutationObserver(apply);
        observer.observe(document.head, { childList: true, subtree: true, characterData: true });
        return () => observer.disconnect();
    }, [isHome, daysLeft, isToday]);

    const isMounted = remainingMs !== null;
    const timeLeft = remainingMs ?? 0;
    const padTwo = (value: number): string => String(value).padStart(2, "0");

    const countdownUnits: CountdownUnit[] = [
        { value: isMounted ? String(Math.floor(timeLeft / 86_400_000)) : "--", label: "Days" },
        { value: isMounted ? padTwo(Math.floor(timeLeft / 3_600_000) % 24) : "--", label: "Hours" },
        { value: isMounted ? padTwo(Math.floor(timeLeft / 60_000) % 60) : "--", label: "Minutes" },
        { value: isMounted ? padTwo(Math.floor(timeLeft / 1_000) % 60) : "--", label: "Seconds" },
    ];

    return (
        <section
            className="relative isolate min-h-[100svh] overflow-hidden font-sans font-light tracking-[0.01em] text-paper"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[52%] z-0 h-[min(74vw,760px)] w-[min(74vw,760px)] -translate-x-1/2 -translate-y-1/2 opacity-50 blur-[64px] mix-blend-screen animate-drift motion-reduce:animate-none bg-[radial-gradient(closest-side_at_40%_46%,rgba(34,182,127,0.9),transparent_70%),radial-gradient(closest-side_at_63%_40%,rgba(216,242,74,0.7),transparent_66%),radial-gradient(closest-side_at_57%_63%,rgba(255,126,168,0.7),transparent_68%)]"
            />

            {/* Sluppen Arena, spinning slowly to the right of the text (below it on phones). Drag to turn it. */}
            <ArenaBackground />

            {/* The text layer lets the pointer through to the drawing; only the links take clicks */}
            <div className="pointer-events-none relative z-[3] flex min-h-[100svh] flex-col [&_a]:pointer-events-auto">
                {/* Phones: the text sits at the top, so the drawing has room below it. From md up it is centred, with the drawing beside it */}
                <div className="mx-auto flex w-full max-w-[1160px] flex-1 flex-col items-start justify-start gap-[clamp(26px,4.5vh,52px)] px-[clamp(20px,4vw,40px)] pb-10 pt-24 md:justify-center md:pb-[9vh] md:pt-[6vh]">
                    <div className="flex flex-col gap-4">
                    <p className="text-lg font-extralight text-paper/80 sm:text-xl">
                        {SUMMIT_DATE_LABEL}
                        <Dot />
                        Sluppen Arena
                    </p>
                    <div
                        role="timer"
                        aria-label={`Countdown to ${SUMMIT_DATE_LABEL}`}
                        className="grid w-full grid-cols-4 gap-2 min-[521px]:flex min-[521px]:w-auto min-[521px]:flex-wrap min-[521px]:items-start min-[521px]:gap-[clamp(10px,2.6vw,26px)]"
                    >
                        {countdownUnits.map((unit, index) => (
                            <Fragment key={unit.label}>
                                {index > 0 && (
                                    <span
                                        aria-hidden="true"
                                        className="mt-[0.12em] font-mono text-[clamp(2rem,6.5vw,4rem)] leading-none text-faint max-[520px]:hidden"
                                    >
                    :
                  </span>
                                )}
                                <div className="flex flex-col items-center gap-2 min-[521px]:gap-3">
                  <span className="font-mono text-[clamp(2.4rem,11vw,5.2rem)] min-[521px]:text-[clamp(2.4rem,8.5vw,5.2rem)] font-normal leading-none tracking-[0.02em] tabular-nums">
                    {unit.value}
                  </span>
                                    <span className="text-sm font-extralight text-paper/70">
                    {unit.label}
                  </span>
                                </div>
                            </Fragment>
                        ))}
                    </div>

                    </div>

                    <Title className="m-0 font-sans text-[clamp(2.8rem,12vw,8.4rem)] font-extralight uppercase leading-[0.92] tracking-[0.01em]">
                        Summit <span className="font-light text-dim">2027</span>
                    </Title>

                    <div data-arena-above className="flex flex-col items-start gap-3">
                        <GlassButton href="#contact">Contact us</GlassButton>
                        <GlassButton href={ARCHIVE_2026_URL}>See Summit 2026</GlassButton>
                    </div>
                </div>
            </div>
            {/* Scroll cue → the video on phones, the menu below the video from md up. The row lets the pointer
                through, so the drawing and its pause button underneath can still be reached */}
            <div className="pointer-events-none absolute inset-x-0 bottom-[clamp(20px,4vh,40px)] z-[4] flex justify-center">
                {[
                    { href: "#video", label: "Scroll down", className: "flex md:hidden" },
                    { href: "#menu", label: "Scroll down to the menu", className: "hidden md:flex" },
                ].map((cue) => (
                    <a
                        key={cue.href}
                        href={cue.href}
                        aria-label={cue.label}
                        className={`liquid-glass pointer-events-auto ${cue.className} h-12 w-12 items-center justify-center rounded-full text-paper transition-transform duration-300 hover:-translate-y-px focus-visible:outline-offset-[3px] focus-visible:[outline:2px_solid_var(--color-acid)]`}
                    >
                        <ArrowIcon className="h-[15px] w-[15px] rotate-90 animate-nudge motion-reduce:animate-none" />
                    </a>
                ))}
            </div>
        </section>
    );
}
