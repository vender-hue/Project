"use client";

import React, { useEffect, useState, useRef } from "react";

export default function LuxuryCursor() {
    const [hoverState, setHoverState] = useState<"default" | "view" | "pointer">("default");
    const [isVisible, setIsVisible] = useState(false);

    // Use refs for animation to avoid stale closures and unnecessary re-renders
    const cursorRef = useRef<HTMLDivElement>(null);
    const trailingRef = useRef<HTMLDivElement>(null);
    const mousePos = useRef({ x: 0, y: 0 });
    const trailingPos = useRef({ x: 0, y: 0 });

    useEffect(() => {
        // Only run on devices with fine pointers (mice)
        if (typeof window !== 'undefined' && window.matchMedia("(pointer: coarse)").matches) return;

        let requestRef: number;
        let isDesktop = true;

        const onMouseMove = (e: MouseEvent) => {
            if (!isVisible) setIsVisible(true);
            mousePos.current = { x: e.clientX, y: e.clientY };

            // Update main dot immediately for zero latency
            if (cursorRef.current && isDesktop) {
                cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%) scale(${hoverState === 'default' ? 1 : 0})`;
            }

            const target = e.target as HTMLElement;
            const closestWithCursor = target.closest('[data-cursor]');

            if (closestWithCursor) {
                setHoverState(closestWithCursor.getAttribute('data-cursor') as any);
            } else if (
                target.tagName === 'A' ||
                target.tagName === 'BUTTON' ||
                target.closest('a') ||
                target.closest('button') ||
                window.getComputedStyle(target).cursor === 'pointer'
            ) {
                setHoverState("pointer");
            } else {
                setHoverState("default");
            }
        };

        const animateTrailing = () => {
            // Linear interpolation for smooth trailing effect
            const dx = mousePos.current.x - trailingPos.current.x;
            const dy = mousePos.current.y - trailingPos.current.y;

            trailingPos.current.x += dx * 0.15;
            trailingPos.current.y += dy * 0.15;

            if (trailingRef.current && isDesktop) {
                trailingRef.current.style.transform = `translate3d(${trailingPos.current.x}px, ${trailingPos.current.y}px, 0) translate(-50%, -50%)`;
            }

            requestRef = requestAnimationFrame(animateTrailing);
        };

        const onMouseLeave = () => setIsVisible(false);
        const onMouseEnter = () => setIsVisible(true);

        window.addEventListener("mousemove", onMouseMove);
        document.addEventListener("mouseleave", onMouseLeave);
        document.addEventListener("mouseenter", onMouseEnter);

        requestRef = requestAnimationFrame(animateTrailing);

        return () => {
            window.removeEventListener("mousemove", onMouseMove);
            document.removeEventListener("mouseleave", onMouseLeave);
            document.removeEventListener("mouseenter", onMouseEnter);
            cancelAnimationFrame(requestRef);
        };
    }, [isVisible, hoverState]);

    if (!isVisible) return null;

    return (
        <>
            {/* Main Dot */}
            <div
                ref={cursorRef}
                className="pointer-events-none fixed top-0 left-0 z-[9999] h-2.5 w-2.5 rounded-full bg-brand-500 will-change-transform"
                style={{ transition: 'transform 0.1s ease-out' }}
            />

            {/* Trailing Circle / View State */}
            <div
                ref={trailingRef}
                className={`pointer-events-none fixed top-0 left-0 z-[9998] flex items-center justify-center rounded-full border transition-all duration-300 will-change-transform ${hoverState === 'view'
                        ? 'h-[80px] w-[80px] border-white/40 bg-white/20 backdrop-blur-md text-white shadow-[0_0_20px_rgba(255,255,255,0.2)]'
                        : hoverState === 'pointer'
                            ? 'h-10 w-10 border-brand-400 bg-brand-500/10'
                            : 'h-10 w-10 border-brand-500/50 mix-blend-difference'
                    }`}
            >
                {hoverState === 'view' && (
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] animate-fade-in opacity-100">
                        ดู
                    </span>
                )}
            </div>

            <style jsx global>{`
        @media (pointer: fine) {
          body, a, button, input, [data-cursor] {
            cursor: none !important;
          }
        }
      `}</style>
        </>
    );
}
