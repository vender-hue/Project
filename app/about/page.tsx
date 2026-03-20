"use client";

import React from "react";
import Link from "next/link";
import RevealOnScroll from "@/components/RevealOnScroll";

const teamMembers = [
    { name: "ณัฐพล วรรณสุข", role: "ผู้ก่อตั้ง & Creative Director", icon: "👔" },
    { name: "สุภาวดี รัตนกุล", role: "Head of Design", icon: "🎨" },
    { name: "ธนวัฒน์ ศรีสมบัติ", role: "Lead Developer", icon: "💻" },
    { name: "พิมพ์ใจ จันทร์ศรี", role: "Marketing Manager", icon: "📢" },
];

const milestones = [
    { year: "2025", title: "ก่อตั้ง VELURA", desc: "เริ่มต้นจากความหลงใหลในแฟชั่นร่วมสมัย และความต้องการสร้างแบรนด์เสื้อผ้าคุณภาพสำหรับคนรุ่นใหม่" },
    { year: "2026", title: "เปิดตัวคอลเลกชันแรก | ก้าวสู่ระดับสากล", desc: "เปิดตัวพร้อมกัน 12 รายการสินค้า ได้รับเสียงตอบรับดีเกินคาด | วางแผนขยายตลาดสู่ ASEAN พร้อมเพิ่มไลน์สินค้าใหม่ทุกไตรมาส" },
];

export default function AboutPage() {
    return (
        <div className="overflow-hidden">
            {/* Hero */}
            <section className="relative flex min-h-[60vh] items-center bg-neutral-950 noise-overlay">
                <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-brand-500/20 blur-[120px] animate-pulse-glow" />
                <div className="absolute -right-40 bottom-20 h-[400px] w-[400px] rounded-full bg-brand-300/15 blur-[100px] animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
                <div className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
                    <div className="max-w-2xl">
                        <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-300">เกี่ยวกับเรา</p>
                        <h1 className="mt-4 font-display text-5xl font-extrabold leading-tight text-white sm:text-6xl">
                            เรื่องราวของ <span className="gradient-text">VELURA</span>
                        </h1>
                        <p className="mt-6 text-lg leading-relaxed text-neutral-400">
                            เราเชื่อว่าแฟชั่นไม่ใช่แค่เสื้อผ้า แต่คือการแสดงออกถึงตัวตน ทุกชิ้นงานของ VELURA ถูกออกแบบอย่างพิถีพิถัน
                            เพื่อให้คุณมั่นใจและโดดเด่นในทุกโอกาส
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
                <div className="grid gap-12 lg:grid-cols-2">
                    <RevealOnScroll>
                        <div className="rounded-2xl border border-neutral-200 p-8 transition-all hover:shadow-xl hover:shadow-neutral-100/50">
                            <span className="text-3xl"></span>
                            <h2 className="mt-4 font-display text-2xl font-bold text-neutral-900">พันธกิจ (Mission)</h2>
                            <p className="mt-3 leading-relaxed text-neutral-600">
                                สร้างสรรค์เสื้อผ้าแฟชั่นคุณภาพสูงที่ผสมผสานระหว่างดีไซน์ร่วมสมัยกับความยั่งยืน
                                เพื่อให้ทุกคนสามารถแสดงออกถึงความเป็นตัวเองผ่านการแต่งกายได้อย่างมั่นใจ
                                โดยไม่ต้องสละคุณภาพหรือสิ่งแวดล้อม
                            </p>
                        </div>
                    </RevealOnScroll>
                    <RevealOnScroll delay={200}>
                        <div className="rounded-2xl border border-neutral-200 p-8 transition-all hover:shadow-xl hover:shadow-neutral-100/50">
                            <span className="text-3xl"></span>
                            <h2 className="mt-4 font-display text-2xl font-bold text-neutral-900">วิสัยทัศน์ (Vision)</h2>
                            <p className="mt-3 leading-relaxed text-neutral-600">
                                เป็นแบรนด์แฟชั่นชั้นนำของอาเซียนที่คนทั่วโลกจดจำ ด้วยการผสมผสานงานฝีมือแบบไทย
                                กับเทคโนโลยีการผลิตระดับสากล เพื่อสร้างประสบการณ์การช้อปปิ้งออนไลน์ที่ไม่มีใครเทียบ
                            </p>
                        </div>
                    </RevealOnScroll>
                </div>
            </section>

            {/* Core Values */}
            <section className="bg-neutral-50">
                <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
                    <RevealOnScroll>
                        <div className="mb-14 text-center">
                            <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-500">ค่านิยม</p>
                            <h2 className="mt-3 font-display text-4xl font-extrabold text-neutral-900">สิ่งที่เราเชื่อมั่น</h2>
                        </div>
                    </RevealOnScroll>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            { icon: "", title: "งานฝีมือระดับพรีเมียม", desc: "ทุกชิ้นงานผ่านการตัดเย็บอย่างพิถีพิถันจากช่างฝีมือผู้เชี่ยวชาญ" },
                            { icon: "", title: "ความยั่งยืน", desc: "ใช้วัสดุที่เป็นมิตรกับสิ่งแวดล้อม และกระบวนการผลิตที่รับผิดชอบ" },
                            { icon: "", title: "คุณภาพเหนือปริมาณ", desc: "เราเลือกสร้างสรรค์ชิ้นงานที่คงทนและไร้กาลเวลา มากกว่าติดตามกระแส" },
                            { icon: "", title: "ลูกค้าเป็นศูนย์กลาง", desc: "ทุกการตัดสินใจเริ่มจากความต้องการและความพึงพอใจของลูกค้า" },
                        ].map((v, i) => (
                            <RevealOnScroll key={v.title} delay={i * 150}>
                                <div className="rounded-2xl border border-neutral-200 bg-white p-6 text-center transition-all hover:shadow-lg hover:border-brand-200">
                                    <span className="text-3xl">{v.icon}</span>
                                    <h3 className="mt-3 font-semibold text-neutral-900">{v.title}</h3>
                                    <p className="mt-2 text-sm leading-relaxed text-neutral-500">{v.desc}</p>
                                </div>
                            </RevealOnScroll>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="mx-auto max-w-4xl px-4 py-24 sm:px-6">
                <RevealOnScroll>
                    <div className="mb-14 text-center">
                        <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-500">เส้นทางของเรา</p>
                        <h2 className="mt-3 font-display text-4xl font-extrabold text-neutral-900">เหตุการณ์สำคัญ</h2>
                    </div>
                </RevealOnScroll>
                <div className="relative border-l-2 border-brand-200 pl-8 space-y-12">
                    {milestones.map((m, i) => (
                        <RevealOnScroll key={m.year} delay={i * 150}>
                            <div className="relative">
                                <div className="absolute -left-[2.55rem] top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-brand-400 bg-white">
                                    <div className="h-2 w-2 rounded-full bg-brand-500 animate-ping absolute" />
                                    <div className="h-2 w-2 rounded-full bg-brand-500 relative" />
                                </div>
                                <span className="text-xs font-bold uppercase tracking-widest text-brand-500">{m.year}</span>
                                <h3 className="mt-1 text-lg font-bold text-neutral-900">{m.title}</h3>
                                <p className="mt-1 text-sm leading-relaxed text-neutral-500">{m.desc}</p>
                            </div>
                        </RevealOnScroll>
                    ))}
                </div>
            </section>


            {/* CTA */}
            <section className="bg-neutral-950 noise-overlay">
                <div className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6">
                    <RevealOnScroll>
                        <h2 className="font-display text-4xl font-extrabold text-white sm:text-5xl">
                            พร้อมสัมผัส <span className="gradient-text">VELURA</span> แล้วหรือยัง?
                        </h2>
                        <p className="mx-auto mt-5 max-w-lg text-neutral-400">
                            ค้นพบคอลเลกชันที่ออกแบบมาเพื่อคุณ เพราะสไตล์ที่ดีไม่จำเป็นต้องรอ
                        </p>
                        <Link href="/shop" className="btn-shine mt-10 inline-flex items-center gap-2 rounded-full bg-white px-10 py-4 text-sm font-bold text-neutral-900 shadow-2xl shadow-white/10">
                            เริ่มช้อปเลย
                        </Link>
                    </RevealOnScroll>
                </div>
            </section>
        </div>
    );
}
