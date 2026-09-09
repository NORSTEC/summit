"use client";

import { Fragment, useEffect, useState } from "react";
import GlassButton from "@/components/buttons/GlassButton";

const TARGET_TIME = new Date("2027-03-12T00:00:00+01:00").getTime();

interface CountdownUnit {
    value: string;
    label: string;
}

const GRAIN_STYLE: React.CSSProperties = {
    backgroundImage:
        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
    backgroundSize: "140px 140px",
};

export default function Hero() {
    const [remainingMs, setRemainingMs] = useState<number | null>(null);

    useEffect(() => {
        const tick = () => setRemainingMs(Math.max(0, TARGET_TIME - Date.now()));
        tick();
        const intervalId = window.setInterval(tick, 1000);
        return () => window.clearInterval(intervalId);
    }, []);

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
        // NOTE: no bg-* here. The dark gradient now lives on the -z-20 backdrop
        // in layout.tsx, so this section stays transparent and the heatmap
        // canvas (-z-10) shows through it.
        <section
            className="relative isolate min-h-[100svh] overflow-hidden font-sans font-light tracking-[0.01em] text-paper"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[52%] z-0 h-[min(74vw,760px)] w-[min(74vw,760px)] -translate-x-1/2 -translate-y-1/2 opacity-50 blur-[64px] mix-blend-screen animate-drift motion-reduce:animate-none bg-[radial-gradient(closest-side_at_40%_46%,rgba(34,182,127,0.9),transparent_70%),radial-gradient(closest-side_at_63%_40%,rgba(216,242,74,0.7),transparent_66%),radial-gradient(closest-side_at_57%_63%,rgba(255,126,168,0.7),transparent_68%)]"
            />

            <div
                aria-hidden="true"
                style={GRAIN_STYLE}
                className="pointer-events-none absolute inset-0 z-[2] opacity-[0.16] mix-blend-overlay"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(120%_100%_at_50%_42%,transparent_52%,rgba(0,0,0,0.5))]"
            />

            <div className="relative z-[3] flex min-h-[100svh] flex-col">
                <div className="mx-auto flex w-full max-w-[1160px] flex-1 flex-col items-start justify-center gap-[clamp(26px,4.5vh,52px)] px-[clamp(20px,4vw,40px)] pb-[9vh] pt-[6vh]">
                    <div
                        role="timer"
                        aria-label="Countdown to 12 March 2027"
                        className="flex flex-wrap items-start gap-[clamp(10px,2.6vw,26px)]"
                    >
                        {countdownUnits.map((unit, index) => (
                            <Fragment key={unit.label}>
                                {index > 0 && (
                                    <span
                                        aria-hidden="true"
                                        className="mt-[0.12em] font-mono text-[clamp(2rem,6.5vw,4rem)] leading-none text-faint max-[520px]:self-center"
                                    >
                    :
                  </span>
                                )}
                                <div className="flex flex-col items-center gap-3">
                  <span className="font-mono text-[clamp(2.4rem,8.5vw,5.2rem)] font-normal leading-none tracking-[0.02em] tabular-nums">
                    {unit.value}
                  </span>
                                    <span className="font-mono text-[0.58rem] uppercase tracking-[0.24em] text-dim">
                    {unit.label}
                  </span>
                                </div>
                            </Fragment>
                        ))}
                    </div>

                    <h1 className="m-0 font-sans text-[clamp(2.8rem,12vw,8.4rem)] font-extralight uppercase leading-[0.92] tracking-[0.01em]">
                        Summit <span className="font-light text-dim">2027</span>
                    </h1>

                    <GlassButton href="#newsletter">Sign up for the newsletter</GlassButton>
                </div>
            </div>
        </section>
    );
}