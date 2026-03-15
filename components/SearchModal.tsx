"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useProducts } from "@/context/ProductContext";

export default function SearchModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const { products } = useProducts();
    const [query, setQuery] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 100);
        } else {
            setQuery("");
        }
    }, [isOpen]);

    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, [onClose]);

    const results = query.trim().length > 0
        ? products.filter(
            (p) =>
                p.name.toLowerCase().includes(query.toLowerCase()) ||
                p.category.toLowerCase().includes(query.toLowerCase()) ||
                p.description.toLowerCase().includes(query.toLowerCase())
        )
        : [];

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100]" onClick={onClose}>
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in" />

            {/* Modal */}
            <div
                className="relative mx-auto mt-20 max-w-2xl px-4 animate-slide-up"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="overflow-hidden rounded-2xl bg-white shadow-2xl">
                    {/* Search Input */}
                    <div className="flex items-center gap-3 border-b border-neutral-100 px-5 py-4">
                        <svg className="h-5 w-5 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                        </svg>
                        <input
                            ref={inputRef}
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="ค้นหาสินค้า..."
                            className="flex-1 text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
                        />
                        <button onClick={onClose} className="rounded-lg p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600">
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Results */}
                    <div className="max-h-[60vh] overflow-y-auto">
                        {query.trim().length === 0 ? (
                            <div className="px-5 py-10 text-center">
                                <p className="text-sm text-neutral-400">พิมพ์ชื่อสินค้า หมวดหมู่ หรือคำอธิบาย</p>
                                <div className="mt-4 flex flex-wrap justify-center gap-2">
                                    {["เสื้อคลุม", "เดรส", "เสื้อ", "กางเกง"].map((cat) => (
                                        <button
                                            key={cat}
                                            onClick={() => setQuery(cat)}
                                            className="rounded-full bg-neutral-100 px-3 py-1.5 text-xs font-medium text-neutral-600 hover:bg-neutral-200"
                                        >
                                            {cat}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : results.length === 0 ? (
                            <div className="px-5 py-10 text-center">
                                <p className="text-sm text-neutral-500">ไม่พบสินค้าที่ตรงกับ &ldquo;{query}&rdquo;</p>
                            </div>
                        ) : (
                            <div className="divide-y divide-neutral-50">
                                {results.map((product) => (
                                    <Link
                                        key={product.id}
                                        href={`/product/${product.id}`}
                                        onClick={onClose}
                                        className="flex items-center gap-4 px-5 py-3 transition-colors hover:bg-neutral-50"
                                    >
                                        <div className="relative h-14 w-12 flex-shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                                            <Image src={product.image} alt={product.name} fill className="object-cover" sizes="48px" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="truncate text-sm font-medium text-neutral-900">{product.name}</p>
                                            <p className="text-xs text-neutral-400">{product.category}</p>
                                        </div>
                                        <p className="text-sm font-semibold text-brand-600">
                                            ฿{product.price.toLocaleString("th-TH", { minimumFractionDigits: 2 })}
                                        </p>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="border-t border-neutral-100 px-5 py-3">
                        <p className="text-xs text-neutral-400 text-center">
                            กด <kbd className="rounded bg-neutral-100 px-1.5 py-0.5 text-[10px] font-semibold text-neutral-600">ESC</kbd> เพื่อปิด
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
