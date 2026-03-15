"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function MiniCart() {
    const { items, isOpen, closeCart, updateQuantity, removeItem, totalPrice } = useCart();

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => { document.body.style.overflow = "unset"; };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm transition-opacity animate-fade-in"
                onClick={closeCart}
            />

            {/* Drawer */}
            <div className="fixed inset-y-0 right-0 z-[100] w-full max-w-md bg-white shadow-2xl animate-slide-left flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-neutral-100 px-6 py-4">
                    <h2 className="font-display text-xl font-bold text-neutral-900">ตะกร้าสินค้า ({items.length})</h2>
                    <button
                        onClick={closeCart}
                        className="rounded-full p-2 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600 transition-colors"
                    >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto px-6 py-4">
                    {items.length === 0 ? (
                        <div className="flex h-full flex-col items-center justify-center text-center">
                            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-neutral-50 text-neutral-300">
                                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                                </svg>
                            </div>
                            <p className="text-neutral-500 font-medium">ตะกร้าของคุณยังว่างเปล่า</p>
                            <button
                                onClick={closeCart}
                                className="mt-4 text-sm font-semibold text-brand-600 underline underline-offset-4 hover:text-brand-700"
                            >
                                เลือกช้อปสินค้าต่อ
                            </button>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-6">
                            {items.map((item) => (
                                <div key={`${item.product.id}-${item.size}`} className="flex gap-4">
                                    <div className="relative h-24 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                                        <Image src={item.product.image} alt={item.product.name} fill className="object-cover" sizes="80px" />
                                    </div>
                                    <div className="flex flex-1 flex-col justify-between">
                                        <div>
                                            <div className="flex justify-between">
                                                <Link
                                                    href={`/product/${item.product.id}`}
                                                    onClick={closeCart}
                                                    className="font-medium text-neutral-900 hover:text-brand-600 transition-colors line-clamp-1"
                                                >
                                                    {item.product.name}
                                                </Link>
                                                <button
                                                    onClick={() => removeItem(item.product.id, item.size)}
                                                    className="text-neutral-400 hover:text-rose-500 transition-colors ml-2"
                                                >
                                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                                                    </svg>
                                                </button>
                                            </div>
                                            <p className="mt-1 text-xs text-neutral-500">ไซส์: {item.size}</p>
                                        </div>

                                        <div className="flex items-center justify-between mt-2">
                                            <div className="flex items-center rounded-md border border-neutral-200 bg-white">
                                                <button
                                                    onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                                                    className="flex h-7 w-7 items-center justify-center text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900"
                                                >
                                                    -
                                                </button>
                                                <span className="w-8 text-center text-xs font-semibold text-neutral-900">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                                                    className="flex h-7 w-7 items-center justify-center text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900"
                                                >
                                                    +
                                                </button>
                                            </div>
                                            <p className="font-semibold text-brand-600">
                                                ฿{(item.product.price * item.quantity).toLocaleString("th-TH")}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                {items.length > 0 && (
                    <div className="border-t border-neutral-100 bg-neutral-50 px-6 py-6">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-base font-medium text-neutral-900">ยอดรวมทั้งหมด</span>
                            <span className="text-xl font-bold text-neutral-900">
                                ฿{totalPrice.toLocaleString("th-TH", { minimumFractionDigits: 2 })}
                            </span>
                        </div>
                        <p className="mb-6 text-xs text-neutral-500 text-center">
                            ค่าจัดส่งและภาษีจะคำนวณในขั้นตอนถัดไป
                        </p>
                        <div className="grid grid-cols-2 gap-3">
                            <Link
                                href="/cart"
                                onClick={closeCart}
                                className="flex items-center justify-center rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-neutral-900 transition-colors hover:bg-neutral-50"
                            >
                                ดูตะกร้าสินค้า
                            </Link>
                            <Link
                                href="/checkout"
                                onClick={closeCart}
                                className="flex items-center justify-center rounded-xl bg-neutral-900 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-neutral-900/20 transition-all hover:bg-neutral-800"
                            >
                                ชำระเงิน
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
