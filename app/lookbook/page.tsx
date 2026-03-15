"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import RevealOnScroll from "@/components/RevealOnScroll";

type Look = {
    id: string;
    title: string;
    image: string;
};

const looks: Look[] = [
    {
        id: "look-1",
        title: "Autumn Essentials Archive",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1600&q=80",
    },
    {
        id: "look-2",
        title: "Urban Minimalist",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80",
    },
];

export default function LookbookPage() {
    const { t } = useLanguage();

    return (
        <div className="bg-neutral-950 pb-20">
            {/* Header */}
            <div className="pt-24 pb-16 text-center text-white">
                <RevealOnScroll>
                    <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-400">Editorial</p>
                    <h1 className="mt-4 font-display text-5xl font-extrabold sm:text-6xl">Shoppable Lookbook</h1>
                    <p className="mt-4 text-neutral-400 max-w-lg mx-auto">
                        {t("lookbook.desc", "ค้นพบแรงบันดาลใจในการแต่งตัวจากคอลเลกชันล่าสุดของเรา")}
                    </p>
                </RevealOnScroll>
            </div>

            {/* Looks */}
            <div className="flex flex-col gap-24">
                {looks.map((look, index) => (
                    <section key={look.id} className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <RevealOnScroll delay={100} animation="scale-up" threshold={0.2}>
                            <div className="relative aspect-[3/4] md:aspect-[16/9] w-full overflow-hidden rounded-2xl">
                                <Image
                                    src={look.image}
                                    alt={look.title}
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-black/20" />

                                {/* Look Title overlay */}
                                <div className="absolute bottom-10 left-10 pointer-events-none">
                                    <h2 className="font-display text-3xl font-bold text-white drop-shadow-md">
                                        Vol. {index + 1}
                                    </h2>
                                    <p className="text-sm font-medium tracking-widest text-brand-300 uppercase mt-1">
                                        {look.title}
                                    </p>
                                </div>

                            </div>
                        </RevealOnScroll>
                    </section>
                ))}
            </div>

            <div className="mt-32 text-center">
                <Link
                    href="/shop"
                    className="btn-shine inline-flex items-center gap-2 rounded-full border border-neutral-700 px-8 py-3 text-sm font-bold text-white transition-all hover:border-white hover:bg-white/5"
                >
                    ดูสินค้าทั้งหมด
                </Link>
            </div>
        </div>
    );
}
