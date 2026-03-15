"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";

export default function CheckoutPage() {
    const { items, totalPrice, clearCart } = useCart();
    const { showToast } = useToast();
    const [orderPlaced, setOrderPlaced] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        firstName: "",
        lastName: "",
        address: "",
        city: "",
        zip: "",
        phone: "",
        cardNumber: "",
        cardExpiry: "",
        cardCvc: "",
    });

    const shipping = totalPrice >= 5000 ? 0 : 150;
    const total = totalPrice + shipping;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        clearCart();
        setOrderPlaced(true);
        showToast("สั่งซื้อสำเร็จ! 🎉");
    };

    if (orderPlaced) {
        return (
            <div className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-4">
                <div className="text-center animate-fade-in">
                    <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50">
                        <svg className="h-10 w-10 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <h1 className="font-display text-3xl font-bold text-neutral-900">ยืนยันคำสั่งซื้อแล้ว!</h1>
                    <p className="mt-3 text-neutral-500">
                        ขอบคุณสำหรับการสั่งซื้อ คำสั่งซื้อ #{Math.floor(Math.random() * 900000 + 100000)} ของคุณได้รับการยืนยันแล้ว
                    </p>
                    <p className="mt-1 text-sm text-neutral-400">อีเมลยืนยันจะถูกส่งไปในไม่ช้า</p>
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

    if (items.length === 0) {
        return (
            <div className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-4">
                <div className="text-center">
                    <h1 className="font-display text-2xl font-bold text-neutral-900">ไม่มีสินค้าในตะกร้า</h1>
                    <p className="mt-2 text-neutral-500">กรุณาเพิ่มสินค้าลงตะกร้าก่อนชำระเงิน</p>
                    <Link href="/shop" className="mt-6 inline-flex rounded-full bg-neutral-900 px-6 py-3 text-sm font-semibold text-white">
                        ช้อปเลย
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <h1 className="font-display text-3xl font-bold text-neutral-900">ชำระเงิน</h1>

            <form onSubmit={handleSubmit} className="mt-10 grid gap-10 lg:grid-cols-5">
                {/* Form */}
                <div className="lg:col-span-3 space-y-8">
                    {/* Contact */}
                    <section>
                        <h2 className="text-lg font-semibold text-neutral-900">ข้อมูลติดต่อ</h2>
                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                            <input
                                type="email"
                                name="email"
                                placeholder="อีเมล"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="rounded-lg border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400 sm:col-span-2"
                            />
                            <input
                                type="tel"
                                name="phone"
                                placeholder="เบอร์โทรศัพท์"
                                required
                                value={formData.phone}
                                onChange={handleChange}
                                className="rounded-lg border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400 sm:col-span-2"
                            />
                        </div>
                    </section>

                    {/* Shipping */}
                    <section>
                        <h2 className="text-lg font-semibold text-neutral-900">ที่อยู่จัดส่ง</h2>
                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                            <input name="firstName" placeholder="ชื่อ" required value={formData.firstName} onChange={handleChange}
                                className="rounded-lg border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400" />
                            <input name="lastName" placeholder="นามสกุล" required value={formData.lastName} onChange={handleChange}
                                className="rounded-lg border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400" />
                            <input name="address" placeholder="ที่อยู่" required value={formData.address} onChange={handleChange}
                                className="rounded-lg border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400 sm:col-span-2" />
                            <input name="city" placeholder="จังหวัด" required value={formData.city} onChange={handleChange}
                                className="rounded-lg border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400" />
                            <input name="zip" placeholder="รหัสไปรษณีย์" required value={formData.zip} onChange={handleChange}
                                className="rounded-lg border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400" />
                        </div>
                    </section>

                    {/* Payment */}
                    <section>
                        <h2 className="text-lg font-semibold text-neutral-900">การชำระเงิน</h2>
                        <div className="mt-4 rounded-xl border border-neutral-200 p-5">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="h-8 w-12 rounded bg-gradient-to-r from-blue-600 to-blue-800" />
                                <div className="h-8 w-12 rounded bg-gradient-to-r from-red-500 to-yellow-500" />
                                <div className="h-8 w-12 rounded bg-gradient-to-r from-neutral-700 to-neutral-900" />
                            </div>
                            <div className="space-y-4">
                                <input name="cardNumber" placeholder="หมายเลขบัตร" required value={formData.cardNumber} onChange={handleChange}
                                    className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400" />
                                <div className="grid grid-cols-2 gap-4">
                                    <input name="cardExpiry" placeholder="MM / YY" required value={formData.cardExpiry} onChange={handleChange}
                                        className="rounded-lg border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400" />
                                    <input name="cardCvc" placeholder="CVC" required value={formData.cardCvc} onChange={handleChange}
                                        className="rounded-lg border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400" />
                                </div>
                            </div>
                        </div>
                    </section>

                    <button
                        type="submit"
                        className="w-full rounded-full bg-neutral-900 py-4 text-sm font-semibold text-white transition-all hover:bg-neutral-800 hover:shadow-lg active:scale-[0.98]"
                    >
                        สั่งซื้อ — ฿{total.toLocaleString("th-TH", { minimumFractionDigits: 2 })}
                    </button>
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-2">
                    <div className="sticky top-24 rounded-2xl bg-neutral-50 p-6">
                        <h2 className="text-lg font-semibold text-neutral-900">สรุปคำสั่งซื้อ</h2>
                        <div className="mt-4 divide-y divide-neutral-200">
                            {items.map((item) => (
                                <div key={`${item.product.id}-${item.size}`} className="flex gap-3 py-4">
                                    <div className="relative h-16 w-14 flex-shrink-0 overflow-hidden rounded-lg bg-neutral-200">
                                        <Image src={item.product.image} alt={item.product.name} fill className="object-cover" sizes="56px" />
                                        <div className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-neutral-900 text-[10px] font-bold text-white">
                                            {item.quantity}
                                        </div>
                                    </div>
                                    <div className="flex flex-1 justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-neutral-900">{item.product.name}</p>
                                            <p className="text-xs text-neutral-500">ไซส์: {item.size}</p>
                                        </div>
                                        <p className="text-sm font-medium">฿{(item.product.price * item.quantity).toLocaleString("th-TH", { minimumFractionDigits: 2 })}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 space-y-2 border-t border-neutral-200 pt-4 text-sm">
                            <div className="flex justify-between text-neutral-600">
                                <span>ยอดรวมสินค้า</span>
                                <span>฿{totalPrice.toLocaleString("th-TH", { minimumFractionDigits: 2 })}</span>
                            </div>
                            <div className="flex justify-between text-neutral-600">
                                <span>ค่าจัดส่ง</span>
                                <span>{shipping === 0 ? "ฟรี" : `฿${shipping.toLocaleString("th-TH", { minimumFractionDigits: 2 })}`}</span>
                            </div>
                            <div className="flex justify-between border-t border-neutral-200 pt-2 text-base font-semibold text-neutral-900">
                                <span>ยอดรวมทั้งหมด</span>
                                <span>฿{total.toLocaleString("th-TH", { minimumFractionDigits: 2 })}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}
