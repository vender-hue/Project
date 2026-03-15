"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useToast } from "@/context/ToastContext";

interface QuickViewModalProps {
    product: Product | null;
    isOpen: boolean;
    onClose: () => void;
}

const sizes = ["XS", "S", "M", "L", "XL"];

export default function QuickViewModal({ product, isOpen, onClose }: QuickViewModalProps) {
    const { addItem } = useCart();
    const { isInWishlist, toggleItem } = useWishlist();
    const { showToast } = useToast();
    const [selectedSize, setSelectedSize] = useState("M");
    const [imageLoaded, setImageLoaded] = useState(false);

    useEffect(() => {
        if (isOpen) document.body.style.overflow = "hidden";
        else document.body.style.overflow = "unset";
        return () => { document.body.style.overflow = "unset"; };
    }, [isOpen]);

    // Reset state when product changes
    useEffect(() => {
        if (product) {
            setSelectedSize("M");
            setImageLoaded(false);
        }
    }, [product]);

    if (!isOpen || !product) return null;

    const handleAddToCart = () => {
        addItem(product, selectedSize);
        showToast(`เพิ่ม ${product.name} (${selectedSize}) ลงตะกร้าแล้ว`);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6" onClick={onClose}>
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in" />

            <div
                className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl animate-scale-in sm:flex-row max-h-[90vh]"
                onClick={e => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-neutral-500 backdrop-blur-sm transition-colors hover:bg-neutral-100 hover:text-neutral-900"
                >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {/* Image Side */}
                <div className="relative h-64 w-full bg-neutral-100 sm:h-auto sm:w-1/2">
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className={`object-cover transition-opacity duration-500 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
                        onLoad={() => setImageLoaded(true)}
                        sizes="(max-width: 640px) 100vw, 50vw"
                    />
                </div>

                {/* Details Side */}
                <div className="flex w-full flex-col p-6 sm:w-1/2 sm:p-8 lg:p-10 overflow-y-auto">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-500">
                        {product.category}
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-bold text-neutral-900 line-clamp-2">
                        {product.name}
                    </h2>
                    <div className="mt-4 flex items-center justify-between">
                        <p className="text-xl font-semibold text-neutral-900">
                            ฿{product.price.toLocaleString("th-TH")}
                        </p>
                        <div className="flex items-center gap-1 text-xs text-amber-400">
                            <span>★</span><span>★</span><span>★</span><span>★</span><span className="text-neutral-300">★</span>
                            <span className="ml-1 text-neutral-500">(12)</span>
                        </div>
                    </div>

                    <p className="mt-6 text-sm leading-relaxed text-neutral-600 line-clamp-3">
                        {product.description}
                    </p>

                    <div className="mt-8">
                        <p className="mb-3 text-sm font-medium text-neutral-700">
                            ไซส์: <span className="font-semibold">{selectedSize}</span>
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {sizes.map((size) => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`flex h-10 w-10 items-center justify-center rounded-lg border text-sm font-medium transition-all ${selectedSize === size
                                            ? "border-neutral-900 bg-neutral-900 text-white"
                                            : "border-neutral-200 text-neutral-700 hover:border-neutral-400 hover:bg-neutral-50"
                                        }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="mt-auto pt-8 flex gap-3">
                        <button
                            onClick={handleAddToCart}
                            className="flex-1 rounded-full bg-neutral-900 py-3.5 text-sm font-semibold text-white shadow-lg shadow-neutral-900/20 transition-all hover:bg-neutral-800 active:scale-[0.98]"
                        >
                            เพิ่มลงตะกร้า
                        </button>
                        <button
                            onClick={() => {
                                toggleItem(product);
                                showToast(isInWishlist(product.id) ? "นำออกจากรายการโปรดแล้ว" : "เพิ่มลงรายการโปรดแล้ว 💖");
                            }}
                            className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-neutral-200 text-neutral-400 transition-all hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500"
                        >
                            <svg className="h-5 w-5" fill={isInWishlist(product.id) ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={isInWishlist(product.id) ? 0 : 1.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                            </svg>
                        </button>
                    </div>

                    <Link
                        href={`/product/${product.id}`}
                        onClick={onClose}
                        className="mt-4 text-center text-sm font-medium text-neutral-500 underline underline-offset-4 hover:text-neutral-900"
                    >
                        ดูรายละเอียดแบบเต็ม
                    </Link>
                </div>
            </div>
        </div>
    );
}
