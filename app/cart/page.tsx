"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
    const { items, removeItem, updateQuantity, totalPrice } = useCart();

    if (items.length === 0) {
        return (
            <div className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-4">
                <div className="text-center">
                    <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-neutral-100">
                        <svg className="h-8 w-8 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                            />
                        </svg>
                    </div>
                    <h1 className="font-display text-2xl font-bold text-neutral-900">ตะกร้าของคุณว่างเปล่า</h1>
                    <p className="mt-2 text-neutral-500">ดูเหมือนว่าคุณยังไม่ได้เพิ่มสินค้าเลย</p>
                    <Link
                        href="/shop"
                        className="mt-8 inline-flex rounded-full bg-neutral-900 px-8 py-3 text-sm font-semibold text-white transition-all hover:bg-neutral-800"
                    >
                        ช้อปสินค้าต่อ
                    </Link>
                </div>
            </div>
        );
    }

    const shipping = totalPrice >= 5000 ? 0 : 150;
    const total = totalPrice + shipping;

    return (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <h1 className="font-display text-3xl font-bold text-neutral-900">ตะกร้าสินค้า</h1>
            <p className="mt-1 text-sm text-neutral-500">{items.length} รายการ</p>

            <div className="mt-10 grid gap-10 lg:grid-cols-3">
                {/* Items */}
                <div className="lg:col-span-2">
                    <div className="divide-y divide-neutral-100">
                        {items.map((item) => (
                            <div key={`${item.product.id}-${item.size}`} className="flex gap-5 py-6">
                                <div className="relative h-28 w-24 flex-shrink-0 overflow-hidden rounded-xl bg-neutral-100">
                                    <Image src={item.product.image} alt={item.product.name} fill className="object-cover" sizes="96px" />
                                </div>
                                <div className="flex flex-1 flex-col justify-between">
                                    <div className="flex justify-between">
                                        <div>
                                            <Link href={`/product/${item.product.id}`} className="text-sm font-medium text-neutral-900 hover:underline">
                                                {item.product.name}
                                            </Link>
                                            <p className="mt-0.5 text-xs text-neutral-500">ไซส์: {item.size}</p>
                                        </div>
                                        <p className="text-sm font-semibold text-neutral-900">
                                            ฿{(item.product.price * item.quantity).toLocaleString("th-TH", { minimumFractionDigits: 2 })}
                                        </p>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center rounded-lg border border-neutral-200">
                                            <button
                                                onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                                                className="flex h-8 w-8 items-center justify-center text-neutral-500 transition-colors hover:text-neutral-900"
                                            >
                                                −
                                            </button>
                                            <span className="flex h-8 w-8 items-center justify-center text-sm font-medium">
                                                {item.quantity}
                                            </span>
                                            <button
                                                onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                                                className="flex h-8 w-8 items-center justify-center text-neutral-500 transition-colors hover:text-neutral-900"
                                            >
                                                +
                                            </button>
                                        </div>
                                        <button
                                            onClick={() => removeItem(item.product.id, item.size)}
                                            className="text-xs font-medium text-neutral-400 transition-colors hover:text-red-500"
                                        >
                                            ลบ
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Summary */}
                <div>
                    <div className="rounded-2xl bg-neutral-50 p-6">
                        <h2 className="text-lg font-semibold text-neutral-900">สรุปคำสั่งซื้อ</h2>
                        <div className="mt-4 space-y-3 text-sm">
                            <div className="flex justify-between text-neutral-600">
                                <span>ยอดรวมสินค้า</span>
                                <span>฿{totalPrice.toLocaleString("th-TH", { minimumFractionDigits: 2 })}</span>
                            </div>
                            <div className="flex justify-between text-neutral-600">
                                <span>ค่าจัดส่ง</span>
                                <span>{shipping === 0 ? "ฟรี" : `฿${shipping.toLocaleString("th-TH", { minimumFractionDigits: 2 })}`}</span>
                            </div>
                            {shipping > 0 && (
                                <p className="text-xs text-brand-600">ส่งฟรีเมื่อสั่งซื้อครบ ฿5,000</p>
                            )}
                            <div className="border-t border-neutral-200 pt-3">
                                <div className="flex justify-between text-base font-semibold text-neutral-900">
                                    <span>ยอดรวมทั้งหมด</span>
                                    <span>฿{total.toLocaleString("th-TH", { minimumFractionDigits: 2 })}</span>
                                </div>
                            </div>
                        </div>
                        <Link
                            href="/checkout"
                            className="mt-6 flex w-full items-center justify-center rounded-full bg-neutral-900 py-3.5 text-sm font-semibold text-white transition-all hover:bg-neutral-800"
                        >
                            ดำเนินการชำระเงิน
                        </Link>
                        <Link
                            href="/shop"
                            className="mt-3 flex w-full items-center justify-center rounded-full border border-neutral-200 py-3.5 text-sm font-medium text-neutral-700 transition-all hover:bg-neutral-100"
                        >
                            ช้อปสินค้าต่อ
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
