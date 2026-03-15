"use client";

import React, { useState, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import QuickViewModal from "@/components/QuickViewModal";

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const [quickViewOpen, setQuickViewOpen] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;

        cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        cardRef.current.style.transition = 'none';
    }, []);

    const handleMouseLeave = useCallback(() => {
        if (!cardRef.current) return;
        cardRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        cardRef.current.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
    }, []);

    return (
        <>
            <div className="group block relative" style={{ perspective: '1000px' }}>
                <Link href={`/product/${product.id}`} data-cursor="view">
                    <div
                        ref={cardRef}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                        className="hover-lift relative aspect-[3/4] overflow-hidden rounded-2xl bg-neutral-100 will-change-transform"
                        style={{ transition: 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)' }}
                    >
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                            className="img-zoom object-cover"
                        />
                        {/* Gradient overlay on hover */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                        {/* Quick view button */}
                        <button
                            onClick={(e) => {
                                e.preventDefault(); // Prevent navigating to product page
                                setQuickViewOpen(true);
                            }}
                            className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 z-10"
                        >
                            <div className="btn-shine rounded-xl bg-white px-5 py-2.5 text-center text-xs font-bold uppercase tracking-widest text-neutral-900 shadow-xl flex items-center justify-center gap-2">
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                ดูด่วน
                            </div>
                        </button>

                        {/* Category tag */}
                        <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-neutral-700 shadow-sm backdrop-blur-sm">
                            {product.category}
                        </div>
                    </div>
                </Link>

                <Link href={`/product/${product.id}`} className="mt-4 space-y-1.5 block">
                    <h3 className="text-sm font-semibold text-neutral-900 transition-colors duration-300 group-hover:text-brand-600">
                        {product.name}
                    </h3>
                    <p className="text-sm font-bold text-brand-600">
                        ฿{product.price.toLocaleString("th-TH", { minimumFractionDigits: 2 })}
                    </p>
                </Link>
            </div>

            <QuickViewModal
                product={product}
                isOpen={quickViewOpen}
                onClose={() => setQuickViewOpen(false)}
            />
        </>
    );
}
