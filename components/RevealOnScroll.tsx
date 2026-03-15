"use client";

import React, { useEffect, useRef, useState } from "react";

interface RevealOnScrollProps {
    children: React.ReactNode;
    className?: string;
    delay?: number; // Delay in ms
    animation?: "fade-up" | "fade-in" | "scale-up";
    threshold?: number;
}

export default function RevealOnScroll({
    children,
    className = "",
    delay = 0,
    animation = "fade-up",
    threshold = 0.1
}: RevealOnScrollProps) {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const currentRef = ref.current;

        // Fallback if IntersectionObserver isn't supported (old browsers)
        if (!("IntersectionObserver" in window)) {
            setIsVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                // Only trigger once
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    if (currentRef) observer.unobserve(currentRef);
                }
            },
            {
                root: null,
                rootMargin: "0px",
                threshold,
            }
        );

        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) observer.unobserve(currentRef);
        };
    }, [threshold]);

    const getAnimationClass = () => {
        if (!isVisible) return "opacity-0";

        switch (animation) {
            case "fade-up":
                return "opacity-100 translate-y-0 transition-all duration-700 ease-out";
            case "fade-in":
                return "opacity-100 transition-opacity duration-700 ease-out";
            case "scale-up":
                return "opacity-100 scale-100 transition-all duration-700 ease-out";
            default:
                return "opacity-100 transition-opacity duration-700 ease-out";
        }
    };

    const getInitialClass = () => {
        if (isVisible) return "";

        switch (animation) {
            case "fade-up": return "translate-y-8";
            case "scale-up": return "scale-95";
            default: return "";
        }
    };

    return (
        <div
            ref={ref}
            className={`${getAnimationClass()} ${getInitialClass()} ${className}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
}
