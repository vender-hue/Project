"use client";

import React from "react";
import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";
import ProductCard from "@/components/ProductCard";

export default function WishlistPage() {
    const { items } = useWishlist();

    return (
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            {/* Page Header */}
            <div className="mb-12 border-b border-neutral-100 pb-8">
                <h1 className="font-display text-4xl font-extrabold text-neutral-900">รายการโปรด</h1>
                <p className="mt-2 text-sm text-neutral-500">
                    คุณมีสินค้าที่บันทึกไว้ {items.length} ชิ้น
                </p>
            </div>

            {items.length === 0 ? (
                <div className="flex min-h-[40vh] flex-col items-center justify-center animate-fade-in text-center">
                    <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-neutral-50 text-neutral-300">
                        <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                        </svg>
                    </div>
                    <h2 className="text-xl font-bold text-neutral-900">ยังไม่มีสินค้าในรายการโปรด</h2>
                    <p className="mt-2 text-sm text-neutral-500">
                        ดูเหมือนว่าคุณยังไม่ได้เพิ่มสินค้าใดๆ ในรายการโปรดเลย
                    </p>
                    <Link
                        href="/shop"
                        className="btn-shine mt-8 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-8 py-3.5 text-sm font-semibold text-white shadow-xl shadow-neutral-900/20 transition-all hover:bg-neutral-800"
                    >
                        เลือกช้อปสินค้า
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 animate-slide-up">
                    {items.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
}
