"use client";

import React, { useState } from "react";
import RevealOnScroll from "@/components/RevealOnScroll";

const mockOrders: Record<string, { status: number; items: string[]; total: string; date: string }> = {
    "VLR-2026001": { status: 3, items: ["แจ็คเก็ตบอมเบอร์ผ้าซาติน x1", "กางเกงขากว้างผ้าลินิน x1"], total: "฿6,980.00", date: "15 มี.ค. 2026" },
    "VLR-2026002": { status: 1, items: ["เดรสยาวผ้าไหมสีแดง x1"], total: "฿4,590.00", date: "18 มี.ค. 2026" },
    "VLR-2026003": { status: 4, items: ["เสื้อเชิ้ตโอเวอร์ไซส์ x2"], total: "฿3,580.00", date: "10 มี.ค. 2026" },
};

const steps = [
    { label: "สั่งซื้อสำเร็จ", icon: "📋", desc: "ได้รับคำสั่งซื้อเรียบร้อยแล้ว" },
    { label: "กำลังเตรียมสินค้า", icon: "📦", desc: "ทีมงานกำลังจัดเตรียมสินค้าของคุณ" },
    { label: "จัดส่งแล้ว", icon: "🚚", desc: "พัสดุออกจากคลังสินค้าแล้ว" },
    { label: "ถึงผู้รับแล้ว", icon: "✅", desc: "สินค้าถูกจัดส่งถึงมือคุณเรียบร้อย" },
];

export default function TrackPage() {
    const [orderId, setOrderId] = useState("");
    const [result, setResult] = useState<null | { found: boolean; id: string }>(null);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = orderId.trim().toUpperCase();
        setResult({ found: !!mockOrders[trimmed], id: trimmed });
    };

    const order = result?.found ? mockOrders[result.id] : null;

    return (
        <div className="overflow-hidden">
            <section className="bg-neutral-950 noise-overlay py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-300">ติดตามสถานะ</p>
                    <h1 className="mt-4 font-display text-5xl font-extrabold text-white">ติดตาม<span className="gradient-text">คำสั่งซื้อ</span></h1>
                    <p className="mt-5 max-w-xl text-lg text-neutral-400">กรอกหมายเลขคำสั่งซื้อเพื่อตรวจสอบสถานะการจัดส่งของคุณ</p>
                </div>
            </section>

            <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
                <RevealOnScroll>
                    <form onSubmit={handleSearch} className="flex gap-3">
                        <input value={orderId} onChange={(e) => setOrderId(e.target.value)} placeholder="เช่น VLR-2026001" required className="flex-1 rounded-full border border-neutral-200 px-6 py-4 text-sm focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400" />
                        <button type="submit" className="rounded-full bg-neutral-900 px-8 py-4 text-sm font-semibold text-white hover:bg-neutral-800 active:scale-[0.98] transition-all">ค้นหา</button>
                    </form>
                    <div className="mt-4 flex flex-wrap gap-2">
                        <span className="text-xs text-neutral-400">ลองค้นหา:</span>
                        {Object.keys(mockOrders).map((id) => (
                            <button key={id} onClick={() => { setOrderId(id); setResult({ found: true, id }); }} className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-600 hover:bg-neutral-200 transition-colors">{id}</button>
                        ))}
                    </div>
                </RevealOnScroll>

                {result && !result.found && (
                    <RevealOnScroll>
                        <div className="mt-10 rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
                            <span className="text-4xl">❌</span>
                            <p className="mt-3 font-semibold text-red-700">ไม่พบคำสั่งซื้อ &ldquo;{result.id}&rdquo;</p>
                            <p className="mt-1 text-sm text-red-500">กรุณาตรวจสอบหมายเลขอีกครั้ง</p>
                        </div>
                    </RevealOnScroll>
                )}

                {order && (
                    <RevealOnScroll>
                        <div className="mt-10 space-y-8">
                            <div className="rounded-2xl border border-neutral-200 p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-xs text-neutral-400">หมายเลขคำสั่งซื้อ</p>
                                        <p className="mt-1 font-display text-xl font-bold text-neutral-900">{result!.id}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-neutral-400">วันที่สั่งซื้อ</p>
                                        <p className="mt-1 text-sm font-medium text-neutral-700">{order.date}</p>
                                    </div>
                                </div>
                                <div className="mt-4 border-t border-neutral-100 pt-4">
                                    <p className="text-xs font-medium text-neutral-500">รายการสินค้า</p>
                                    {order.items.map((item, i) => (<p key={i} className="mt-1 text-sm text-neutral-700">{item}</p>))}
                                    <p className="mt-3 text-lg font-bold text-neutral-900">รวม: {order.total}</p>
                                </div>
                            </div>

                            {/* Timeline */}
                            <div className="rounded-2xl border border-neutral-200 p-6">
                                <h3 className="font-semibold text-neutral-900 mb-6">สถานะการจัดส่ง</h3>
                                <div className="relative">
                                    {steps.map((step, i) => {
                                        const isCompleted = i < order.status;
                                        const isCurrent = i === order.status - 1;
                                        return (
                                            <div key={i} className="relative flex gap-4 pb-8 last:pb-0">
                                                {i < steps.length - 1 && (
                                                    <div className={`absolute left-5 top-10 w-0.5 h-full ${isCompleted ? "bg-brand-400" : "bg-neutral-200"}`} />
                                                )}
                                                <div className={`relative z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-lg ${isCompleted ? "bg-brand-100 ring-2 ring-brand-400" : "bg-neutral-100 ring-2 ring-neutral-200"} ${isCurrent ? "ring-4 ring-brand-300 animate-pulse" : ""}`}>
                                                    {step.icon}
                                                </div>
                                                <div className="pt-1.5">
                                                    <p className={`text-sm font-semibold ${isCompleted ? "text-neutral-900" : "text-neutral-400"}`}>{step.label}</p>
                                                    <p className={`mt-0.5 text-xs ${isCompleted ? "text-neutral-500" : "text-neutral-300"}`}>{step.desc}</p>
                                                    {isCurrent && <span className="mt-1 inline-block rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-bold text-brand-700">สถานะปัจจุบัน</span>}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </RevealOnScroll>
                )}
            </section>
        </div>
    );
}
