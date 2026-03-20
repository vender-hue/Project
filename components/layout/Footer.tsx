import React from "react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="relative border-t border-neutral-800 bg-neutral-950 text-neutral-400 noise-overlay">
            {/* Ambient glow */}
            <div className="absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-brand-500/40 to-transparent" />

            <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Brand */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <h3 className="font-display text-3xl font-extrabold">
                            <span className="gradient-text">VELURA</span>
                        </h3>
                        <p className="mt-4 max-w-xs text-sm leading-relaxed">
                            แฟชั่นร่วมสมัยสำหรับคนรุ่นใหม่ คัดสรรอย่างตั้งใจ ผลิตด้วยความใส่ใจ
                        </p>
                        {/* Social icons */}
                        <div className="mt-6 flex gap-3">
                            {["instagram", "facebook", "twitter"].map((social) => (
                                <div key={social} className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-800 text-neutral-500 transition-all duration-300 hover:border-brand-500/50 hover:text-brand-400 cursor-pointer">
                                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                                        {social === "instagram" && <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />}
                                        {social === "facebook" && <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />}
                                        {social === "twitter" && <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />}
                                    </svg>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Shop */}
                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-300">ช้อปปิ้ง</h4>
                        <ul className="mt-5 space-y-3">
                            {["สินค้าทั้งหมด", "สินค้ามาใหม่", "สินค้าขายดี", "สินค้าลดราคา"].map((item) => (
                                <li key={item}>
                                    <Link href="/shop" className="text-sm transition-colors duration-300 hover:text-white">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-300">เกี่ยวกับเรา</h4>
                        <ul className="mt-5 space-y-3">
                            <li><Link href="/about" className="text-sm transition-colors duration-300 hover:text-white">เกี่ยวกับ VELURA</Link></li>
                            <li><Link href="/contact" className="text-sm transition-colors duration-300 hover:text-white">ติดต่อเรา</Link></li>
                            <li><Link href="/track" className="text-sm transition-colors duration-300 hover:text-white">ติดตามคำสั่งซื้อ</Link></li>
                            <li><Link href="/lookbook" className="text-sm transition-colors duration-300 hover:text-white">ลุคบุ๊ค</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-300">ติดตามข่าวสาร</h4>
                        <p className="mt-5 text-sm">สมัครรับข่าวสารเพื่อรับสิทธิ์พิเศษก่อนใคร</p>
                        <div className="mt-4 flex gap-2">
                            <input
                                type="email"
                                placeholder="อีเมลของคุณ"
                                className="flex-1 rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-2.5 text-sm text-white placeholder:text-neutral-600 transition-all duration-300 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                            />
                            <button className="btn-shine rounded-xl bg-brand-500 px-6 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:bg-brand-600 whitespace-nowrap flex-shrink-0">
                                สมัคร
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-neutral-800/60 pt-8 sm:flex-row">
                    <p className="text-xs">&copy; {new Date().getFullYear()} VELURA สงวนลิขสิทธิ์</p>
                    <div className="flex gap-6">
                        {["นโยบายความเป็นส่วนตัว", "ข้อกำหนดการใช้งาน", "คุกกี้"].map((link) => (
                            <span key={link} className="text-xs cursor-pointer transition-colors duration-300 hover:text-white">{link}</span>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
