"use client";

import { useEffect, useRef } from "react";

// ---- Heatmap tuning ------------------------------------------------------
const CELL_SIZE = 26;            // px per heat cell (smaller = warmth tracks the cursor tighter)
const BRUSH_RADIUS_CELLS = 2.2;  // how many cells the pointer warms
const COOL_PER_FRAME = 0.95;     // heat multiplier each frame (~1s to cold)
const HEAT_PIXEL_RATIO = 1;      // heat is blurred, so 1× is plenty — big perf win on retina
const CANVAS_BLUR_PX = 18;       // GPU CSS blur that turns the cells into a smooth field
const MOVE_IDLE_MS = 120;        // stop depositing heat after the pointer rests
const HEAT_PER_HIT = 0.2;        // heat added per frame under the pointer
const MAX_HEAT = 1;
const KEEP_THRESHOLD = 0.004;    // below this, a cell drops out (keeps the active set small)
const DRAW_THRESHOLD = 0.01;     // below this, skip drawing the cell

type Rgb = readonly [number, number, number];

interface ColorStop {
    /** Heat value (0–1) at which this stop applies. */
    threshold: number;
    rgb: Rgb;
    alpha: number;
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

// GPU blur lives on the canvas element, not in the 2D context (which is slow).
const CANVAS_STYLE: React.CSSProperties = {
    filter: `blur(${CANVAS_BLUR_PX}px)`,
};

export default function HeatmapBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const context = canvas.getContext("2d");
        if (!context) return;

        const pointer: Pointer = { x: 0, y: 0, lastMoveTime: -Infinity };
        const activeCells = new Set<number>(); // only warm cells → cold frames are nearly free

        let width = 0;
        let height = 0;
        let columnCount = 0;
        let rowCount = 0;
        let heatGrid = new Float32Array(0);

        // A fixed, full-viewport canvas maps clientX/clientY 1:1 to canvas
        // coordinates, so — unlike the section-scoped version — there is no
        // bounds cache and no scroll listener to keep in sync.
        const resizeCanvas = () => {
            width = window.innerWidth;
            height = window.innerHeight;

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

        /**
         * True when the point sits over an opted-out region (footer, open menu).
         * Mark those containers with `data-heatmap-exclude` and no heat is
         * deposited while the pointer is over them — so nothing glows through a
         * translucent or blurred panel. Existing heat behind it cools out on its own.
         */
        const isExcluded = (clientX: number, clientY: number): boolean => {
            const element = document.elementFromPoint(clientX, clientY);
            return !!element && !!element.closest("[data-heatmap-exclude]");
        };

        let animationFrameId = 0;
        let running = false;
        let canvasHasContent = false;
        let pendingCheck = false; // run the exclusion hit-test once per frame, not per event

        /** Records where the user last touched/moved, in viewport coordinates. */
        const warmAt = (clientX: number, clientY: number) => {
            pointer.x = clientX;
            pointer.y = clientY;
            pointer.lastMoveTime = performance.now();
            pendingCheck = true;
            start();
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
            if (!touch) return;
            warmAt(touch.clientX, touch.clientY);
        };

        /** Adds heat to cells under the pointer, but only while it is moving. */
        function start() {
            if (running) return;
            running = true;
            animationFrameId = requestAnimationFrame(renderFrame);
        }

        let pointerExcluded = false;
        const depositHeat = () => {
            if (performance.now() - pointer.lastMoveTime > MOVE_IDLE_MS) return;
            if (pendingCheck) {
                pendingCheck = false;
                pointerExcluded = isExcluded(pointer.x, pointer.y);
            }
            if (pointerExcluded) return;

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

        // Performance: the canvas is full-screen with a CSS blur and a blend mode, so every
        // redraw makes the GPU re-blur and re-blend the whole screen. We therefore only redraw
        // while there is heat, and stop the loop completely once everything has cooled down —
        // otherwise every other animation on the page (carousel, scrolling, video) stutters.
        const renderFrame = () => {
            depositHeat();
            const pointerIdle = performance.now() - pointer.lastMoveTime > MOVE_IDLE_MS;

            if (activeCells.size === 0) {
                if (canvasHasContent) {
                    context.clearRect(0, 0, width, height);
                    canvasHasContent = false;
                }
                if (pointerIdle) {
                    running = false; // sleep until the pointer moves again
                    return;
                }
                animationFrameId = requestAnimationFrame(renderFrame);
                return;
            }

            context.clearRect(0, 0, width, height);
            canvasHasContent = true;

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

        window.addEventListener("resize", resizeCanvas);
        window.addEventListener("pointermove", handlePointerMove);
        window.addEventListener("touchmove", handleTouchMove, { passive: true });

        return () => {
            running = false;
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener("resize", resizeCanvas);
            window.removeEventListener("pointermove", handlePointerMove);
            window.removeEventListener("touchmove", handleTouchMove);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            style={CANVAS_STYLE}
            className="pointer-events-none fixed inset-0 -z-10 mix-blend-screen"
        />
    );
}