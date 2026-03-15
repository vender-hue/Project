"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useProducts } from "@/context/ProductContext";
import ProductGrid from "@/components/ProductGrid";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function HomePage() {
    const { getFeatured, products, getCategories } = useProducts();
    const featured = getFeatured();

    const categoryImages: Record<string, string> = {
        "เสื้อคลุม": "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80",
        "เดรส": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80",
        "เสื้อ": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80",
        "กางเกง": "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80",
        "เสื้อถัก": "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=80",
    };

    return (
        <div className="overflow-hidden">
            {/* ====== HERO ====== */}
            <section className="relative flex min-h-[100vh] items-center bg-neutral-950 noise-overlay">
                {/* Ambient gradient blobs */}
                <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-brand-500/20 blur-[120px] animate-pulse-glow" />
                <div className="absolute -right-40 bottom-20 h-[400px] w-[400px] rounded-full bg-brand-300/15 blur-[100px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />

                {/* Background image */}
                <div className="absolute inset-0">
                    <Image
                        src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1800&q=80"
                        alt="แฟชั่นฮีโร่"
                        fill
                        priority
                        className="object-cover opacity-30"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/60 via-neutral-950/30 to-neutral-950" />
                </div>

                {/* Content */}
                <div className="relative z-10 mx-auto max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <div className="animate-fade-in inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-brand-300 backdrop-blur-sm">
                            <span className="h-1.5 w-1.5 rounded-full bg-brand-400 animate-pulse" />
                            คอลเลกชันใหม่ 2026
                        </div>
                        <h1 className="mt-6 font-display text-6xl font-extrabold leading-[1.05] text-white sm:text-7xl lg:text-8xl">
                            <span className="animate-slide-up block">นิยามใหม่</span>
                            <span className="animate-slide-up block gradient-text" style={{ animationDelay: "150ms" }}>แห่งสไตล์</span>
                        </h1>
                        <p className="mt-7 max-w-xl animate-slide-up text-lg leading-relaxed text-neutral-400" style={{ animationDelay: "250ms" }}>
                            ค้นพบคอลเลกชันแฟชั่นร่วมสมัยที่คัดสรรมาอย่างดี
                            ออกแบบมาสำหรับคนที่ชื่นชอบคุณภาพ งานฝีมือ และความสง่างามไร้กาลเวลา
                        </p>
                        <div className="mt-10 flex flex-wrap gap-4 animate-slide-up" style={{ animationDelay: "350ms" }}>
                            <Link
                                href="/shop"
                                className="btn-shine group inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-4 text-sm font-bold text-neutral-900 shadow-2xl shadow-white/10 transition-all hover:shadow-white/20"
                            >
                                ช้อปคอลเลกชัน
                                <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                                </svg>
                            </Link>
                            <Link
                                href="/shop"
                                className="inline-flex items-center rounded-full border border-neutral-500/40 px-8 py-4 text-sm font-semibold text-white transition-all hover:border-white/60 hover:bg-white/5"
                            >
                                ดูลุคบุ๊ค
                            </Link>
                        </div>

                        {/* Stats */}
                        <div className="mt-16 flex gap-10 animate-fade-in" style={{ animationDelay: "500ms" }}>
                            {[
                                { value: "500+", label: "สินค้าคุณภาพ" },
                                { value: "10K+", label: "ลูกค้าทั่วไทย" },
                                { value: "4.9", label: "คะแนนรีวิว" },
                            ].map((stat) => (
                                <div key={stat.label}>
                                    <p className="font-display text-2xl font-bold text-white">{stat.value}</p>
                                    <p className="mt-0.5 text-xs text-neutral-500">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
                    <div className="flex flex-col items-center gap-2 text-neutral-500">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">เลื่อนลง</span>
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                        </svg>
                    </div>
                </div>
            </section>

            {/* ====== MARQUEE ====== */}
            <section className="border-b border-neutral-100 bg-neutral-50 py-5">
                <div className="marquee-container">
                    <div className="flex animate-marquee whitespace-nowrap">
                        {[...Array(2)].map((_, i) => (
                            <div key={i} className="flex items-center gap-12 px-6">
                                {["PREMIUM QUALITY", "✦", "FREE SHIPPING", "✦", "SUSTAINABLE", "✦", "30-DAY RETURNS", "✦", "HANDCRAFTED", "✦", "MODERN DESIGN", "✦"].map((text, j) => (
                                    <span key={j} className={`text-xs font-bold uppercase tracking-[0.3em] ${text === "✦" ? "text-brand-400" : "text-neutral-400"}`}>
                                        {text}
                                    </span>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ====== CATEGORY CARDS ====== */}
            <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
                <RevealOnScroll>
                    <div className="mb-14 text-center">
                        <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-500">หมวดหมู่</p>
                        <h2 className="mt-3 font-display text-4xl font-extrabold text-neutral-900 sm:text-5xl">ช้อปตามประเภท</h2>
                    </div>
                </RevealOnScroll>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                    {Object.entries(categoryImages).map(([cat, img], index) => (
                        <RevealOnScroll key={cat} delay={index * 100}>
                            <Link
                                href="/shop"
                                className="group relative block aspect-[3/4] overflow-hidden rounded-2xl"
                            >
                                <Image src={img} alt={cat} fill className="img-zoom object-cover" sizes="(max-width: 640px) 50vw, 20vw" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                                <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
                                <div className="absolute bottom-0 left-0 right-0 p-4">
                                    <h3 className="font-display text-lg font-bold text-white drop-shadow-lg">
                                        {cat}
                                    </h3>
                                    <p className="mt-1 text-xs font-medium text-white/70 transition-colors group-hover:text-white">
                                        ดูสินค้า →
                                    </p>
                                </div>
                            </Link>
                        </RevealOnScroll>
                    ))}
                </div>
            </section>

            {/* ====== FEATURED PRODUCTS ====== */}
            <section className="bg-neutral-50">
                <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
                    <RevealOnScroll>
                        <div className="mb-14 flex items-end justify-between">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-500">คัดสรรพิเศษ</p>
                                <h2 className="mt-3 font-display text-4xl font-extrabold text-neutral-900 sm:text-5xl">สินค้าแนะนำ</h2>
                            </div>
                            <Link
                                href="/shop"
                                className="hidden items-center gap-1.5 text-sm font-semibold text-neutral-500 transition-colors hover:text-neutral-900 sm:flex"
                            >
                                ดูทั้งหมด
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                                </svg>
                            </Link>
                        </div>
                    </RevealOnScroll>

                    <RevealOnScroll delay={200}>
                        <ProductGrid products={featured} />
                    </RevealOnScroll>
                </div>
            </section>

            {/* ====== LIFESTYLE SPLIT ====== */}
            <section className="relative bg-neutral-950 noise-overlay">
                <RevealOnScroll animation="scale-up" threshold={0.2}>
                    <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
                        {/* Left: Image */}
                        <div className="relative min-h-[500px] lg:min-h-[700px]">
                            <Image
                                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=80"
                                alt="Lifestyle"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-neutral-950 hidden lg:block" />
                            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 to-transparent lg:hidden" />
                        </div>

                        {/* Right: Content */}
                        <div className="relative z-10 flex items-center px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
                            <div>
                                <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-brand-300">
                                    The Essentials
                                </div>
                                <h2 className="mt-6 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
                                    ชิ้นงาน
                                    <br />
                                    <span className="gradient-text">ไร้กาลเวลา</span>
                                </h2>
                                <p className="mt-5 max-w-md text-base leading-relaxed text-neutral-400">
                                    คอลเลกชันหลักของเราประกอบด้วยไอเท็มอเนกประสงค์
                                    ที่เป็นพื้นฐานของตู้เสื้อผ้าที่ดี แต่ละชิ้นออกแบบมาเพื่อมิกซ์ แมทช์ และคงทน
                                </p>

                                {/* Features */}
                                <div className="mt-8 grid grid-cols-2 gap-4">
                                    {[
                                        { icon: "🌿", title: "ยั่งยืน", desc: "วัสดุที่เป็นมิตรกับสิ่งแวดล้อม" },
                                        { icon: "✂️", title: "ตัดเย็บพิถีพิถัน", desc: "ฝีมือช่างระดับพรีเมียม" },
                                        { icon: "🚚", title: "ส่งฟรีทั่วไทย", desc: "เมื่อสั่งซื้อครบ ฿5,000" },
                                        { icon: "↩️", title: "คืนสินค้าฟรี", desc: "ภายใน 30 วัน" },
                                    ].map((f) => (
                                        <div key={f.title} className="glass rounded-xl p-4">
                                            <span className="text-xl">{f.icon}</span>
                                            <p className="mt-2 text-sm font-semibold text-white">{f.title}</p>
                                            <p className="mt-0.5 text-xs text-neutral-400">{f.desc}</p>
                                        </div>
                                    ))}
                                </div>

                                <Link
                                    href="/shop"
                                    className="btn-shine mt-10 inline-flex items-center gap-2.5 rounded-full bg-brand-500 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-brand-500/20 transition-all hover:bg-brand-600 hover:shadow-brand-500/30"
                                >
                                    สำรวจ Essentials
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                </RevealOnScroll>
            </section>

            {/* ====== TESTIMONIALS ====== */}
            <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
                <RevealOnScroll>
                    <div className="mb-14 text-center">
                        <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-500">เสียงจากลูกค้า</p>
                        <h2 className="mt-3 font-display text-4xl font-extrabold text-neutral-900 sm:text-5xl">ความประทับใจ</h2>
                    </div>
                </RevealOnScroll>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {[
                        {
                            name: "ปรีชา ว.",
                            review: "คุณภาพผ้าดีมาก เนื้อสัมผัสนุ่มลื่น ตัดเย็บประณีตมาก ใส่แล้วดูหรูหราเกินราคา",
                            rating: 5,
                            product: "แจ็คเก็ตบอมเบอร์ผ้าซาติน",
                        },
                        {
                            name: "สุภาพร ก.",
                            review: "เดรสสวยมากค่ะ พลิ้วสวยเหมือนในรูปเลย จัดส่งไวและแพ็คอย่างดี แนะนำเลย",
                            rating: 5,
                            product: "เดรสยาวผ้าไหมสีแดง",
                        },
                        {
                            name: "ธนกร ส.",
                            review: "แจ็คเก็ตหนังเท่มากครับ เนื้อหนังนุ่ม ใส่สบาย ดีไซน์คลาสสิก มิกซ์แอนด์แมทช์ได้หลายลุค",
                            rating: 5,
                            product: "แจ็คเก็ตหนังมอเตอร์ไซค์",
                        },
                    ].map((t, i) => (
                        <RevealOnScroll key={i} delay={i * 200}>
                            <div
                                className="group rounded-2xl border border-neutral-100 bg-white p-7 shadow-sm transition-all duration-300 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-100/40"
                            >
                                <div className="flex gap-1">
                                    {Array.from({ length: t.rating }).map((_, j) => (
                                        <svg key={j} className="h-4 w-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    ))}
                                </div>
                                <p className="mt-4 text-sm leading-relaxed text-neutral-600">&ldquo;{t.review}&rdquo;</p>
                                <div className="mt-5 flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-semibold text-neutral-900">{t.name}</p>
                                        <p className="text-xs text-neutral-400">ซื้อ {t.product}</p>
                                    </div>
                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-50 text-xs font-bold text-brand-600">
                                        ✓
                                    </div>
                                </div>
                            </div>
                        </RevealOnScroll>
                    ))}
                </div>
            </section>

            {/* ====== NEW ARRIVALS ====== */}
            <section className="bg-neutral-50">
                <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
                    <RevealOnScroll>
                        <div className="mb-14 text-center">
                            <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-500">เพิ่งมาถึง</p>
                            <h2 className="mt-3 font-display text-4xl font-extrabold text-neutral-900 sm:text-5xl">สินค้ามาใหม่</h2>
                        </div>
                    </RevealOnScroll>

                    <RevealOnScroll delay={200}>
                        <ProductGrid products={products.slice(0, 4)} />
                        <div className="mt-14 text-center">
                            <Link
                                href="/shop"
                                className="btn-shine inline-flex items-center gap-2.5 rounded-full border-2 border-neutral-900 bg-neutral-900 px-10 py-4 text-sm font-bold text-white transition-all hover:bg-transparent hover:text-neutral-900"
                            >
                                ดูสินค้าทั้งหมด
                            </Link>
                        </div>
                    </RevealOnScroll>
                </div>
            </section>

            {/* ====== CTA BANNER ====== */}
            <section className="relative overflow-hidden bg-neutral-950 noise-overlay">
                <div className="absolute -left-20 -top-20 h-[400px] w-[400px] rounded-full bg-brand-500/10 blur-[100px] animate-pulse-glow" />
                <div className="absolute -bottom-20 -right-20 h-[400px] w-[400px] rounded-full bg-brand-400/10 blur-[100px] animate-pulse-glow" style={{ animationDelay: "2s" }} />
                <div className="relative z-10 mx-auto max-w-4xl px-4 py-24 text-center sm:px-6">
                    <RevealOnScroll animation="fade-up">
                        <h2 className="font-display text-4xl font-extrabold text-white sm:text-5xl">
                            พร้อมที่จะเริ่มต้น
                            <br />
                            <span className="gradient-text">สไตล์ใหม่ของคุณ?</span>
                        </h2>
                        <p className="mx-auto mt-5 max-w-lg text-base text-neutral-400">
                            สมัครสมาชิกวันนี้เพื่อรับส่วนลด 10% สำหรับออเดอร์แรก พร้อมอัปเดตคอลเลกชันใหม่ก่อนใคร
                        </p>
                        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                            <Link
                                href="/register"
                                className="btn-shine inline-flex items-center gap-2 rounded-full bg-white px-10 py-4 text-sm font-bold text-neutral-900 shadow-2xl shadow-white/10 transition-all hover:shadow-white/20"
                            >
                                สมัครสมาชิกเลย
                            </Link>
                            <Link
                                href="/shop"
                                className="inline-flex items-center gap-2 rounded-full border border-neutral-500/40 px-10 py-4 text-sm font-semibold text-white transition-all hover:border-white/60 hover:bg-white/5"
                            >
                                เลือกช้อปสินค้า
                            </Link>
                        </div>
                    </RevealOnScroll>
                </div>
            </section>
        </div>
    );
}
