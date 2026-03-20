"use client";

import React, { useState } from "react";
import RevealOnScroll from "@/components/RevealOnScroll";
import { useToast } from "@/context/ToastContext";

export default function ContactPage() {
    const { showToast } = useToast();
    const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        showToast("ส่งข้อความเรียบร้อยแล้ว! 💬");
        setForm({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setSubmitted(false), 3000);
    };

    const contactInfo = [
        { icon: "📍", title: "ที่อยู่", lines: ["123 ถนนสุขุมวิท", "กรุงเทพมหานคร 10110"] },
        { icon: "📞", title: "โทรศัพท์", lines: ["02-XXX-XXXX", "091-XXX-XXXX"] },
        { icon: "✉️", title: "อีเมล", lines: ["support@velura.co.th"] },
        { icon: "🕐", title: "เวลาทำการ", lines: ["จันทร์-ศุกร์: 09:00-18:00", "เสาร์-อาทิตย์: 10:00-16:00"] },
    ];

    return (
        <div className="overflow-hidden">
            <section className="bg-neutral-950 noise-overlay py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-300">ติดต่อเรา</p>
                    <h1 className="mt-4 font-display text-5xl font-extrabold text-white">เราพร้อม<span className="gradient-text">รับฟังคุณ</span></h1>
                    <p className="mt-5 max-w-xl text-lg text-neutral-400">มีคำถาม ข้อเสนอแนะ หรือต้องการความช่วยเหลือ? ทีมงาน VELURA ยินดีให้บริการ</p>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {contactInfo.map((info, i) => (
                        <RevealOnScroll key={info.title} delay={i * 100}>
                            <div className="rounded-2xl border border-neutral-200 p-6 hover:shadow-lg hover:border-brand-200 transition-all">
                                <span className="text-2xl">{info.icon}</span>
                                <h3 className="mt-3 font-semibold text-neutral-900">{info.title}</h3>
                                {info.lines.map((line, j) => (<p key={j} className="mt-1 text-sm text-neutral-500">{line}</p>))}
                            </div>
                        </RevealOnScroll>
                    ))}
                </div>
            </section>

            <section className="bg-neutral-50">
                <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
                    <div className="grid gap-12 lg:grid-cols-2">
                        <RevealOnScroll>
                            <div className="rounded-2xl border border-neutral-200 bg-white p-8">
                                <h2 className="font-display text-2xl font-bold text-neutral-900">ส่งข้อความถึงเรา</h2>
                                <p className="mt-2 text-sm text-neutral-500">เราจะตอบกลับภายใน 24 ชั่วโมง</p>
                                {submitted ? (
                                    <div className="mt-8 flex flex-col items-center rounded-xl bg-emerald-50 py-16">
                                        <span className="text-5xl">✅</span>
                                        <p className="mt-4 font-semibold text-emerald-700">ส่งสำเร็จ!</p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                                        <div className="grid gap-5 sm:grid-cols-2">
                                            <div>
                                                <label className="mb-1.5 block text-sm font-medium text-neutral-700">ชื่อ-นามสกุล</label>
                                                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="ชื่อของคุณ" className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400" />
                                            </div>
                                            <div>
                                                <label className="mb-1.5 block text-sm font-medium text-neutral-700">อีเมล</label>
                                                <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="email@example.com" className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400" />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="mb-1.5 block text-sm font-medium text-neutral-700">หัวข้อ</label>
                                            <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400">
                                                <option value="">เลือกหัวข้อ</option>
                                                <option value="general">สอบถามทั่วไป</option>
                                                <option value="order">เกี่ยวกับคำสั่งซื้อ</option>
                                                <option value="return">การคืนสินค้า</option>
                                                <option value="collab">ความร่วมมือทางธุรกิจ</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="mb-1.5 block text-sm font-medium text-neutral-700">ข้อความ</label>
                                            <textarea required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={5} placeholder="พิมพ์ข้อความ..." className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400 resize-none" />
                                        </div>
                                        <button type="submit" className="w-full rounded-full bg-neutral-900 py-3.5 text-sm font-semibold text-white hover:bg-neutral-800 active:scale-[0.98] transition-all">ส่งข้อความ</button>
                                    </form>
                                )}
                            </div>
                        </RevealOnScroll>
                        <RevealOnScroll delay={200}>
                            <div className="space-y-6">
                                <div className="overflow-hidden rounded-2xl border border-neutral-200">
                                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.6!2d100.56!3d13.72!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z!5e0!3m2!1sth!2sth" width="100%" height="320" style={{ border: 0 }} allowFullScreen loading="lazy" title="VELURA Location" />
                                </div>
                                <div className="rounded-2xl border border-neutral-200 bg-white p-6">
                                    <h3 className="font-semibold text-neutral-900">ติดตามเราได้ที่</h3>
                                    <div className="mt-4 flex gap-3">
                                        {[{ name: "Facebook", c: "bg-blue-50 text-blue-600 hover:bg-blue-100" }, { name: "Instagram", c: "bg-pink-50 text-pink-600 hover:bg-pink-100" }, { name: "LINE", c: "bg-green-50 text-green-600 hover:bg-green-100" }, { name: "TikTok", c: "bg-neutral-100 text-neutral-700 hover:bg-neutral-200" }].map((s) => (
                                            <button key={s.name} className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${s.c}`}>{s.name}</button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </RevealOnScroll>
                    </div>
                </div>
            </section>
        </div>
    );
}
