"use client";

import React, { useState } from "react";
import { useProducts } from "@/context/ProductContext";
import ProductGrid from "@/components/ProductGrid";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function ShopPage() {
    const { products, getCategories } = useProducts();
    const categories = getCategories();
    const [activeCategory, setActiveCategory] = useState<string>("ทั้งหมด");
    const [sortBy, setSortBy] = useState<string>("default");

    let filtered = activeCategory === "ทั้งหมด" ? products : products.filter((p) => p.category === activeCategory);

    if (sortBy === "price-low") filtered = [...filtered].sort((a, b) => a.price - b.price);
    else if (sortBy === "price-high") filtered = [...filtered].sort((a, b) => b.price - a.price);
    else if (sortBy === "name") filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));

    return (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <RevealOnScroll>
                <div className="mb-10">
                    <h1 className="font-display text-4xl font-bold text-neutral-900">สินค้าทั้งหมด</h1>
                    <p className="mt-2 text-neutral-500">
                        ค้นพบคอลเลกชันทั้งหมดของเรา — {products.length} ชิ้นที่คัดสรรมาอย่างตั้งใจ
                    </p>
                </div>
            </RevealOnScroll>

            {/* Filters */}
            <RevealOnScroll delay={100} animation="fade-in">
                <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap gap-2">
                        {["ทั้งหมด", ...categories].map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wider transition-all ${activeCategory === cat
                                    ? "bg-neutral-900 text-white"
                                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm text-neutral-700 focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400"
                    >
                        <option value="default">เรียงตาม: ค่าเริ่มต้น</option>
                        <option value="price-low">ราคา: ต่ำไปสูง</option>
                        <option value="price-high">ราคา: สูงไปต่ำ</option>
                        <option value="name">ชื่อ: ก-ฮ</option>
                    </select>
                </div>
            </RevealOnScroll>

            <RevealOnScroll delay={200}>
                {filtered.length > 0 ? (
                    <ProductGrid products={filtered} />
                ) : (
                    <div className="py-20 text-center">
                        <p className="text-lg text-neutral-400">ไม่พบสินค้าในหมวดหมู่นี้</p>
                    </div>
                )}
            </RevealOnScroll>
        </div>
    );
}
