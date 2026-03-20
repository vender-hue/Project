"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useProducts } from "@/context/ProductContext";
import { useToast } from "@/context/ToastContext";
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";

const salesData = [
    { month: "ม.ค.", revenue: 45000, orders: 32 },
    { month: "ก.พ.", revenue: 52000, orders: 41 },
    { month: "มี.ค.", revenue: 48000, orders: 38 },
    { month: "เม.ย.", revenue: 61000, orders: 55 },
    { month: "พ.ค.", revenue: 55000, orders: 48 },
    { month: "มิ.ย.", revenue: 67000, orders: 62 },
    { month: "ก.ค.", revenue: 72000, orders: 70 },
    { month: "ส.ค.", revenue: 69000, orders: 65 },
    { month: "ก.ย.", revenue: 78000, orders: 80 },
    { month: "ต.ค.", revenue: 85000, orders: 88 },
    { month: "พ.ย.", revenue: 92000, orders: 95 },
    { month: "ธ.ค.", revenue: 105000, orders: 110 },
];

const trafficData = [
    { day: "จ.", visitors: 320 },
    { day: "อ.", visitors: 450 },
    { day: "พ.", visitors: 280 },
    { day: "พฤ.", visitors: 510 },
    { day: "ศ.", visitors: 620 },
    { day: "ส.", visitors: 750 },
    { day: "อา.", visitors: 680 },
];

const categoryData = [
    { name: "เสื้อคลุม", value: 35 },
    { name: "เดรส", value: 20 },
    { name: "เสื้อ", value: 25 },
    { name: "กางเกง", value: 12 },
    { name: "เสื้อถัก", value: 8 },
];

const PIE_COLORS = ["#c8a97e", "#a0845c", "#8b6f47", "#d4b896", "#e2cdb0"];

export default function AdminPage() {
    const { products, addProduct, getCategories } = useProducts();
    const { showToast } = useToast();
    const categories = getCategories();
    const [activeTab, setActiveTab] = useState<"dashboard" | "products">("dashboard");

    const [formData, setFormData] = useState({
        name: "", price: "", description: "", image: "", category: "", featured: false,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        addProduct({
            name: formData.name,
            price: parseFloat(formData.price),
            description: formData.description,
            image: formData.image || "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
            category: formData.category || "เสื้อ",
            featured: formData.featured,
        });
        showToast("เพิ่มสินค้าสำเร็จ! ✅");
        setFormData({ name: "", price: "", description: "", image: "", category: "", featured: false });
    };

    const stats = [
        { label: "รายได้รวม", value: "฿819,000", change: "+12.5%", up: true, icon: "💰" },
        { label: "คำสั่งซื้อ", value: "784", change: "+8.2%", up: true, icon: "📦" },
        { label: "ลูกค้าใหม่", value: "1,245", change: "+18.7%", up: true, icon: "👥" },
        { label: "อัตราการแปลงยอด", value: "3.6%", change: "-0.4%", up: false, icon: "📊" },
    ];

    return (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                        แผงควบคุมแอดมิน
                    </div>
                    <h1 className="mt-3 font-display text-3xl font-bold text-neutral-900">ภาพรวมระบบ</h1>
                </div>
                <div className="flex gap-2 rounded-full bg-neutral-100 p-1">
                    <button onClick={() => setActiveTab("dashboard")} className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${activeTab === "dashboard" ? "bg-white text-neutral-900 shadow-sm" : "text-neutral-500 hover:text-neutral-700"}`}>
                        แดชบอร์ด
                    </button>
                    <button onClick={() => setActiveTab("products")} className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${activeTab === "products" ? "bg-white text-neutral-900 shadow-sm" : "text-neutral-500 hover:text-neutral-700"}`}>
                        จัดการสินค้า
                    </button>
                </div>
            </div>

            {activeTab === "dashboard" ? (
                <>
                    {/* Stats Cards */}
                    <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
                        {stats.map((s) => (
                            <div key={s.label} className="rounded-2xl border border-neutral-200 bg-white p-5 transition-all hover:shadow-lg hover:shadow-neutral-100">
                                <div className="flex items-center justify-between">
                                    <span className="text-2xl">{s.icon}</span>
                                    <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${s.up ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"}`}>
                                        {s.change}
                                    </span>
                                </div>
                                <p className="mt-3 text-2xl font-bold text-neutral-900">{s.value}</p>
                                <p className="mt-1 text-xs text-neutral-500">{s.label}</p>
                            </div>
                        ))}
                    </div>

                    {/* Charts */}
                    <div className="grid gap-6 lg:grid-cols-3">
                        {/* Revenue Chart */}
                        <div className="lg:col-span-2 rounded-2xl border border-neutral-200 bg-white p-6">
                            <div className="mb-4 flex items-center justify-between">
                                <h3 className="font-semibold text-neutral-900">รายได้รายเดือน (฿)</h3>
                                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">ปี 2026</span>
                            </div>
                            <ResponsiveContainer width="100%" height={280}>
                                <AreaChart data={salesData}>
                                    <defs>
                                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#c8a97e" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#c8a97e" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#999" }} />
                                    <YAxis tick={{ fontSize: 12, fill: "#999" }} />
                                    <Tooltip formatter={(value: number) => [`฿${value.toLocaleString()}`, "รายได้"]} />
                                    <Area type="monotone" dataKey="revenue" stroke="#c8a97e" strokeWidth={2.5} fill="url(#colorRevenue)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Category Pie Chart */}
                        <div className="rounded-2xl border border-neutral-200 bg-white p-6">
                            <h3 className="mb-4 font-semibold text-neutral-900">สัดส่วนหมวดหมู่</h3>
                            <ResponsiveContainer width="100%" height={200}>
                                <PieChart>
                                    <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                                        {categoryData.map((_, index) => (
                                            <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Traffic Chart */}
                    <div className="mt-6 rounded-2xl border border-neutral-200 bg-white p-6">
                        <h3 className="mb-4 font-semibold text-neutral-900">ผู้เข้าชมรายสัปดาห์</h3>
                        <ResponsiveContainer width="100%" height={220}>
                            <BarChart data={trafficData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#999" }} />
                                <YAxis tick={{ fontSize: 12, fill: "#999" }} />
                                <Tooltip formatter={(value: number) => [`${value} คน`, "ผู้เข้าชม"]} />
                                <Bar dataKey="visitors" fill="#c8a97e" radius={[6, 6, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </>
            ) : (
                /* Products Tab */
                <div className="grid gap-10 lg:grid-cols-5">
                    <div className="lg:col-span-2">
                        <div className="sticky top-24 rounded-2xl border border-neutral-200 p-6">
                            <h2 className="text-lg font-semibold text-neutral-900">เพิ่มสินค้าใหม่</h2>
                            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-neutral-700">ชื่อสินค้า</label>
                                    <input name="name" required value={formData.name} onChange={handleChange} placeholder="เช่น เสื้อสเวตเตอร์แคชเมียร์" className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400" />
                                </div>
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-neutral-700">ราคา (฿)</label>
                                    <input name="price" type="number" step="0.01" required value={formData.price} onChange={handleChange} placeholder="0.00" className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400" />
                                </div>
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-neutral-700">หมวดหมู่</label>
                                    <select name="category" value={formData.category} onChange={handleChange} className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400">
                                        <option value="">เลือกหมวดหมู่</option>
                                        {categories.map((cat) => (<option key={cat} value={cat}>{cat}</option>))}
                                        <option value="เครื่องประดับ">เครื่องประดับ</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-neutral-700">รายละเอียดสินค้า</label>
                                    <textarea name="description" required value={formData.description} onChange={handleChange} rows={3} placeholder="อธิบายสินค้าของคุณ..." className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400 resize-none" />
                                </div>
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-neutral-700">URL รูปภาพ</label>
                                    <input name="image" value={formData.image} onChange={handleChange} placeholder="https://images.unsplash.com/..." className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400" />
                                </div>
                                <div className="flex items-center gap-3">
                                    <input type="checkbox" id="featured" checked={formData.featured} onChange={(e) => setFormData((prev) => ({ ...prev, featured: e.target.checked }))} className="h-4 w-4 rounded border-neutral-300 text-neutral-900 focus:ring-neutral-400" />
                                    <label htmlFor="featured" className="text-sm font-medium text-neutral-700">สินค้าแนะนำ</label>
                                </div>
                                <button type="submit" className="w-full rounded-full bg-neutral-900 py-3.5 text-sm font-semibold text-white transition-all hover:bg-neutral-800 active:scale-[0.98]">
                                    เพิ่มสินค้า
                                </button>
                            </form>
                        </div>
                    </div>

                    <div className="lg:col-span-3">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold text-neutral-900">
                                สินค้าทั้งหมด <span className="text-neutral-400 font-normal">({products.length})</span>
                            </h2>
                        </div>
                        <div className="overflow-hidden rounded-xl border border-neutral-200">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-neutral-100 bg-neutral-50 text-left">
                                        <th className="px-4 py-3 font-medium text-neutral-500">สินค้า</th>
                                        <th className="hidden px-4 py-3 font-medium text-neutral-500 sm:table-cell">หมวดหมู่</th>
                                        <th className="px-4 py-3 font-medium text-neutral-500">ราคา</th>
                                        <th className="px-4 py-3 font-medium text-neutral-500">แนะนำ</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-neutral-100">
                                    {products.map((product) => (
                                        <tr key={product.id} className="hover:bg-neutral-50 transition-colors">
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                                                        <Image src={product.image} alt={product.name} fill className="object-cover" sizes="40px" />
                                                    </div>
                                                    <span className="font-medium text-neutral-900 line-clamp-1">{product.name}</span>
                                                </div>
                                            </td>
                                            <td className="hidden px-4 py-3 text-neutral-500 sm:table-cell">{product.category}</td>
                                            <td className="px-4 py-3 font-medium">฿{product.price.toLocaleString("th-TH", { minimumFractionDigits: 2 })}</td>
                                            <td className="px-4 py-3">
                                                {product.featured ? (
                                                    <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-700">ใช่</span>
                                                ) : (
                                                    <span className="text-xs text-neutral-400">ไม่</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
