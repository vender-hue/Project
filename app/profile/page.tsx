"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";

export default function ProfilePage() {
    const { user, isAuthenticated, logout } = useAuth();
    const { showToast } = useToast();
    const router = useRouter();

    if (!isAuthenticated) {
        return (
            <div className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-4">
                <div className="text-center animate-fade-in">
                    <h1 className="font-display text-2xl font-bold text-neutral-900">กรุณาเข้าสู่ระบบ</h1>
                    <p className="mt-2 text-neutral-500">คุณต้องเข้าสู่ระบบเพื่อดูโปรไฟล์ของคุณ</p>
                    <Link href="/login" className="mt-6 inline-flex rounded-full bg-neutral-900 px-6 py-3 text-sm font-semibold text-white">
                        เข้าสู่ระบบ
                    </Link>
                </div>
            </div>
        );
    }

    const handleLogout = () => {
        logout();
        showToast("ออกจากระบบสำเร็จ");
        router.push("/");
    };

    const mockOrders = [
        { id: "VLR-2026-001", date: "5 มี.ค. 2026", total: 13400, status: "จัดส่งแล้ว", items: 2 },
        { id: "VLR-2026-002", date: "18 ก.พ. 2026", total: 5900, status: "จัดส่งแล้ว", items: 1 },
        { id: "VLR-2026-003", date: "29 ม.ค. 2026", total: 21800, status: "จัดส่งแล้ว", items: 3 },
    ];

    return (
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
            {/* Profile Header */}
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-5">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 text-xl font-bold text-white">
                        {user?.name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <h1 className="font-display text-2xl font-bold text-neutral-900">{user?.name}</h1>
                        <p className="text-sm text-neutral-500">{user?.email}</p>
                    </div>
                </div>
                <button
                    onClick={handleLogout}
                    className="rounded-full border border-neutral-200 px-5 py-2 text-sm font-medium text-neutral-700 transition-all hover:bg-neutral-100"
                >
                    ออกจากระบบ
                </button>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-4">
                {[
                    { label: "คำสั่งซื้อ", value: "3" },
                    { label: "รายการโปรด", value: "7" },
                    { label: "รีวิว", value: "2" },
                ].map((stat) => (
                    <div key={stat.label} className="rounded-xl bg-neutral-50 p-5 text-center">
                        <p className="font-display text-2xl font-bold text-neutral-900">{stat.value}</p>
                        <p className="mt-1 text-xs font-medium text-neutral-500">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Account Settings */}
            <section className="mt-10">
                <h2 className="text-lg font-semibold text-neutral-900">ตั้งค่าบัญชี</h2>
                <div className="mt-4 divide-y divide-neutral-100 rounded-xl border border-neutral-200">
                    {[
                        { label: "ชื่อ-นามสกุล", value: user?.name || "" },
                        { label: "อีเมล", value: user?.email || "" },
                        { label: "รหัสผ่าน", value: "••••••••" },
                        { label: "ภาษา", value: "ไทย" },
                    ].map((item) => (
                        <div key={item.label} className="flex items-center justify-between px-5 py-4">
                            <div>
                                <p className="text-sm font-medium text-neutral-700">{item.label}</p>
                                <p className="text-sm text-neutral-500">{item.value}</p>
                            </div>
                            <button className="text-xs font-semibold text-brand-600 hover:text-brand-700">แก้ไข</button>
                        </div>
                    ))}
                </div>
            </section>

            {/* Order History */}
            <section className="mt-10">
                <h2 className="text-lg font-semibold text-neutral-900">ประวัติการสั่งซื้อ</h2>
                <div className="mt-4 overflow-hidden rounded-xl border border-neutral-200">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-neutral-100 bg-neutral-50 text-left">
                                <th className="px-5 py-3 font-medium text-neutral-500">เลขคำสั่งซื้อ</th>
                                <th className="hidden px-5 py-3 font-medium text-neutral-500 sm:table-cell">วันที่</th>
                                <th className="px-5 py-3 font-medium text-neutral-500">ยอดรวม</th>
                                <th className="px-5 py-3 font-medium text-neutral-500">สถานะ</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-100">
                            {mockOrders.map((order) => (
                                <tr key={order.id} className="hover:bg-neutral-50 transition-colors">
                                    <td className="px-5 py-4">
                                        <p className="font-medium text-neutral-900">{order.id}</p>
                                        <p className="text-xs text-neutral-400">{order.items} รายการ</p>
                                    </td>
                                    <td className="hidden px-5 py-4 text-neutral-500 sm:table-cell">{order.date}</td>
                                    <td className="px-5 py-4 font-medium text-neutral-900">฿{order.total.toLocaleString("th-TH", { minimumFractionDigits: 2 })}</td>
                                    <td className="px-5 py-4">
                                        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
                                            {order.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}
