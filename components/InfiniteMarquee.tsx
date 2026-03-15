"use client";

import React from "react";
import Link from "next/link";

interface Announcement {
    id: number;
    text: string;
    href?: string;
    highlight?: boolean;
}

const announcements: Announcement[] = [
    { id: 1, text: "✨ ลดพิเศษสูงสุด 50% คอลเลกชันใหม่ส่งท้ายฤดูกาล", href: "/shop", highlight: true },
    { id: 2, text: "🚚 ส่งฟรีทั่วประเทศเมื่อสั่งซื้อครบ 5,000฿" },
    { id: 3, text: "🔥 สมาชิกใหม่รับส่วนลด 10% สำหรับการสั่งซื้อครั้งแรก", href: "/register" },
    { id: 4, text: "⚡ จัดส่งด่วนพิเศษภายใน 24 ชม. สำหรับพื้นที่กรุงเทพฯ" },
];

export default function InfiniteMarquee() {
    return (
        <div className="relative flex overflow-x-hidden bg-neutral-900 border-b border-neutral-800 text-neutral-200 py-2 group">
            <div className="animate-marquee whitespace-nowrap flex items-center group-hover:[animation-play-state:paused] transition-all duration-300">
                {/* First Set */}
                {announcements.map((item) => (
                    <span key={`first-${item.id}`} className="mx-6 text-xs sm:text-sm font-medium tracking-wide flex items-center">
                        {item.href ? (
                            <Link href={item.href} className="hover:text-white transition-colors flex items-center gap-2">
                                {item.text}
                                <span className="underline underline-offset-4 decoration-neutral-600 hover:decoration-white transition-colors">ดูรายละเอียด</span>
                            </Link>
                        ) : (
                            <span className={item.highlight ? "text-brand-400" : ""}>{item.text}</span>
                        )}
                        <span className="mx-8 text-neutral-700 text-[10px]">•</span>
                    </span>
                ))}

                {/* Second Set (Duplicate for smooth infinite scroll) */}
                {announcements.map((item) => (
                    <span key={`second-${item.id}`} className="mx-6 text-xs sm:text-sm font-medium tracking-wide flex items-center">
                        {item.href ? (
                            <Link href={item.href} className="hover:text-white transition-colors flex items-center gap-2">
                                {item.text}
                                <span className="underline underline-offset-4 decoration-neutral-600 hover:decoration-white transition-colors">ดูรายละเอียด</span>
                            </Link>
                        ) : (
                            <span className={item.highlight ? "text-brand-400" : ""}>{item.text}</span>
                        )}
                        <span className="mx-8 text-neutral-700 text-[10px]">•</span>
                    </span>
                ))}
            </div>

            <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex items-center group-hover:[animation-play-state:paused] transition-all duration-300 left-[100%]">
                {/* Third Set (Duplicate for smooth infinite scroll bridging) */}
                {announcements.map((item) => (
                    <span key={`third-${item.id}`} className="mx-6 text-xs sm:text-sm font-medium tracking-wide flex items-center">
                        {item.href ? (
                            <Link href={item.href} className="hover:text-white transition-colors flex items-center gap-2">
                                {item.text}
                                <span className="underline underline-offset-4 decoration-neutral-600 hover:decoration-white transition-colors">ดูรายละเอียด</span>
                            </Link>
                        ) : (
                            <span className={item.highlight ? "text-brand-400" : ""}>{item.text}</span>
                        )}
                        <span className="mx-8 text-neutral-700 text-[10px]">•</span>
                    </span>
                ))}
            </div>
        </div>
    );
}
