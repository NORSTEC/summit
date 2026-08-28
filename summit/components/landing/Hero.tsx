"use client";

import { Fragment, useEffect, useRef, useState } from "react";

// Fixed instant: midnight, 12 March 2027, CET (Norwegian time).
const TARGET_TIME = new Date("2027-03-12T00:00:00+01:00").getTime();

// ---- Heatmap tuning ------------------------------------------------------
const CELL_SIZE = 26;            // px per heat cell (smaller = warmth tracks the cursor tighter)
const BRUSH_RADIUS_CELLS = 2.2;  // how many cells the pointer warms
const COOL_PER_FRAME = 0.95;     // heat multiplier each frame (~1s to cold)
const HEAT_PIXEL_RATIO = 1;      // heat is blurred, so 1× is plenty — big perf win on retina
const CANVAS_BLUR_PX = 18;       // GPU CSS blur that turns the cells into a smooth field
const MOVE_IDLE_MS = 120;        // stop depositing heat after the pointer rests
const HEAT_PER_HIT = 0.2;        // heat added per frame under the pointer
const MAX_HEAT = 1;
const KEEP_THRESHOLD = 0.004;    // below this, a cell drops out (kept the active set small)
const DRAW_THRESHOLD = 0.01;     // below this, skip drawing the cell

type Rgb = readonly [number, number, number];

interface ColorStop {
    /** Heat value (0–1) at which this stop applies. */
    threshold: number;
    rgb: Rgb;
    alpha: number;
}

interface CountdownUnit {
    value: string;
    label: string;
}

interface Pointer {
    x: number;
    y: number;
    lastMoveTime: number;
}

// Cold → warm gradient: emerald → acid → pink. Alpha ramps up fast so even a
// single pass shows clear colour right under the cursor.
const GRADIENT_STOPS: ColorStop[] = [
    { threshold: 0.0, rgb: [34, 182, 127], alpha: 0.0 },  // emerald, invisible
    { threshold: 0.15, rgb: [34, 182, 127], alpha: 0.5 }, // emerald, visible immediately
    { threshold: 0.5, rgb: [216, 242, 74], alpha: 0.72 }, // acid
    { threshold: 1.0, rgb: [255, 126, 168], alpha: 0.95 }, // pink
];

/** Maps a heat value (0–1) to an rgba() string along the cold→warm gradient. */
function heatToColor(heat: number): string {
    let lower = GRADIENT_STOPS[0];
    let upper = GRADIENT_STOPS[GRADIENT_STOPS.length - 1];

    for (let i = 0; i < GRADIENT_STOPS.length - 1; i++) {
        if (heat >= GRADIENT_STOPS[i].threshold && heat <= GRADIENT_STOPS[i + 1].threshold) {
            lower = GRADIENT_STOPS[i];
            upper = GRADIENT_STOPS[i + 1];
            break;
        }
    }

    const span = upper.threshold - lower.threshold || 1;
    const progress = (heat - lower.threshold) / span;

    const red = Math.round(lower.rgb[0] + (upper.rgb[0] - lower.rgb[0]) * progress);
    const green = Math.round(lower.rgb[1] + (upper.rgb[1] - lower.rgb[1]) * progress);
    const blue = Math.round(lower.rgb[2] + (upper.rgb[2] - lower.rgb[2]) * progress);
    const alpha = lower.alpha + (upper.alpha - lower.alpha) * progress;

    return `rgba(${red},${green},${blue},${alpha})`;
}

// SVG film-grain, kept as an inline style because a data URI doesn't map
// cleanly to a Tailwind arbitrary background class (it contains real spaces).
const GRAIN_STYLE: React.CSSProperties = {
    backgroundImage:
        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
    backgroundSize: "140px 140px",
};

// GPU blur lives on the canvas element, not in the 2D context (which is slow).
const CANVAS_STYLE: React.CSSProperties = {
    filter: `blur(${CANVAS_BLUR_PX}px)`,
};

export default function Hero() {
    const sectionRef = useRef<HTMLElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    // null until mounted → avoids a hydration mismatch on the countdown text.
    const [remainingMs, setRemainingMs] = useState<number | null>(null);

    // ---- Countdown --------------------------------------------------------
    useEffect(() => {
        const tick = () => setRemainingMs(Math.max(0, TARGET_TIME - Date.now()));
        tick();
        const intervalId = window.setInterval(tick, 1000);
        return () => window.clearInterval(intervalId);
    }, []);

    // ---- Heatmap ----------------------------------------------------------
    useEffect(() => {
        const section = sectionRef.current;
        const canvas = canvasRef.current;
        if (!section || !canvas) return;

        const context = canvas.getContext("2d");
        if (!context) return;

        const pointer: Pointer = { x: 0, y: 0, lastMoveTime: -Infinity };
        const activeCells = new Set<number>(); // only warm cells → cold frames are nearly free

        let width = 0;
        let height = 0;
        let columnCount = 0;
        let rowCount = 0;
        let heatGrid = new Float32Array(0);
        // Cached so we don't call getBoundingClientRect() on every pointer move.
        let bounds = section.getBoundingClientRect();

        const refreshBounds = () => {
            bounds = section.getBoundingClientRect();
        };

        const resizeCanvas = () => {
            refreshBounds();
            width = bounds.width;
            height = bounds.height;

            canvas.width = Math.round(width * HEAT_PIXEL_RATIO);
            canvas.height = Math.round(height * HEAT_PIXEL_RATIO);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            context.setTransform(HEAT_PIXEL_RATIO, 0, 0, HEAT_PIXEL_RATIO, 0, 0);

            columnCount = Math.ceil(width / CELL_SIZE) + 1;
            rowCount = Math.ceil(height / CELL_SIZE) + 1;
            heatGrid = new Float32Array(columnCount * rowCount);
            activeCells.clear();
        };

        /** Records where the user last touched/moved, relative to the hero. */
        const warmAt = (clientX: number, clientY: number) => {
            pointer.x = clientX - bounds.left;
            pointer.y = clientY - bounds.top;
            pointer.lastMoveTime = performance.now();
        };

        // Mouse and pen go through pointer events; touch is handled separately
        // below so the page can still scroll while a finger paints heat.
        const handlePointerMove = (event: PointerEvent) => {
            if (event.pointerType === "touch") return;
            warmAt(event.clientX, event.clientY);
        };

        // Passive listener: we read the finger position but never preventDefault,
        // so vertical scrolling keeps working while the drag also deposits heat.
        const handleTouchMove = (event: TouchEvent) => {
            const touch = event.touches[0];
            if (touch) warmAt(touch.clientX, touch.clientY);
        };

        /** Adds heat to cells under the pointer, but only while it is moving. */
        const depositHeat = () => {
            if (performance.now() - pointer.lastMoveTime > MOVE_IDLE_MS) return;

            const pointerColumn = pointer.x / CELL_SIZE;
            const pointerRow = pointer.y / CELL_SIZE;
            const reach = Math.ceil(BRUSH_RADIUS_CELLS);

            const firstColumn = Math.max(0, Math.floor(pointerColumn) - reach);
            const lastColumn = Math.min(columnCount - 1, Math.floor(pointerColumn) + reach);
            const firstRow = Math.max(0, Math.floor(pointerRow) - reach);
            const lastRow = Math.min(rowCount - 1, Math.floor(pointerRow) + reach);

            for (let column = firstColumn; column <= lastColumn; column++) {
                for (let row = firstRow; row <= lastRow; row++) {
                    const deltaX = column - pointerColumn;
                    const deltaY = row - pointerRow;
                    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
                    if (distance > BRUSH_RADIUS_CELLS) continue;

                    const falloff = 1 - distance / BRUSH_RADIUS_CELLS;
                    const index = column * rowCount + row;
                    heatGrid[index] = Math.min(MAX_HEAT, heatGrid[index] + falloff * falloff * HEAT_PER_HIT);
                    activeCells.add(index);
                }
            }
        };

        let animationFrameId = 0;

        const renderFrame = () => {
            depositHeat();
            context.clearRect(0, 0, width, height);

            for (const index of activeCells) {
                const heat = heatGrid[index] * COOL_PER_FRAME;

                if (heat <= KEEP_THRESHOLD) {
                    heatGrid[index] = 0;
                    activeCells.delete(index);
                    continue;
                }
                heatGrid[index] = heat;

                if (heat > DRAW_THRESHOLD) {
                    const column = (index / rowCount) | 0;
                    const row = index - column * rowCount;
                    context.fillStyle = heatToColor(heat);
                    context.beginPath();
                    context.arc(column * CELL_SIZE, row * CELL_SIZE, CELL_SIZE * 0.95, 0, Math.PI * 2);
                    context.fill();
                }
            }

            animationFrameId = requestAnimationFrame(renderFrame);
        };

        resizeCanvas();
        animationFrameId = requestAnimationFrame(renderFrame);

        const resizeObserver = new ResizeObserver(resizeCanvas);
        resizeObserver.observe(section);
        section.addEventListener("pointermove", handlePointerMove);
        section.addEventListener("touchmove", handleTouchMove, { passive: true });
        window.addEventListener("scroll", refreshBounds, { passive: true });

        return () => {
            cancelAnimationFrame(animationFrameId);
            resizeObserver.disconnect();
            section.removeEventListener("pointermove", handlePointerMove);
            section.removeEventListener("touchmove", handleTouchMove);
            window.removeEventListener("scroll", refreshBounds);
        };
    }, []);

    // ---- Derive display values --------------------------------------------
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
            ref={sectionRef}
            className="relative isolate min-h-[100svh] overflow-hidden font-sans font-light tracking-[0.01em] text-paper bg-[radial-gradient(125%_90%_at_50%_-8%,rgba(85,112,242,0.55),rgba(85,112,242,0)_58%),linear-gradient(180deg,#1b2a6b_0%,#141a3a_44%,var(--color-void)_100%)]"
        >
            {/* Soft colourful glow behind everything — echoes the poster's satellite */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[52%] z-0 h-[min(74vw,760px)] w-[min(74vw,760px)] -translate-x-1/2 -translate-y-1/2 opacity-50 blur-[64px] mix-blend-screen animate-drift motion-reduce:animate-none bg-[radial-gradient(closest-side_at_40%_46%,rgba(34,182,127,0.9),transparent_70%),radial-gradient(closest-side_at_63%_40%,rgba(216,242,74,0.7),transparent_66%),radial-gradient(closest-side_at_57%_63%,rgba(255,126,168,0.7),transparent_68%)]"
            />

            <canvas
                ref={canvasRef}
                aria-hidden="true"
                style={CANVAS_STYLE}
                className="pointer-events-none absolute inset-0 z-[1] mix-blend-screen"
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

                    <a
                        href="#newsletter"
                        className="inline-flex items-center gap-[10px] rounded-full border border-glass-brd bg-glass px-[26px] py-[14px] font-sans text-[0.92rem] font-normal tracking-[0.04em] text-paper no-underline shadow-[inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-1px_0_rgba(0,0,0,0.12),0_6px_22px_rgba(0,0,0,0.28)] backdrop-blur-[16px] backdrop-saturate-[1.6] transition-[background-color,transform] duration-300 hover:-translate-y-px hover:bg-[rgba(244,238,221,0.16)] focus-visible:outline-offset-[3px] focus-visible:[outline:2px_solid_var(--color-acid)]"
                    >
                        Sign up for the newsletter
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            aria-hidden="true"
                            className="h-[15px] w-[15px]"
                        >
                            <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
}