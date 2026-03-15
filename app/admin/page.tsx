"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useProducts } from "@/context/ProductContext";
import { useToast } from "@/context/ToastContext";

export default function AdminPage() {
    const { products, addProduct, getCategories } = useProducts();
    const { showToast } = useToast();
    const categories = getCategories();

    const [formData, setFormData] = useState({
        name: "",
        price: "",
        description: "",
        image: "",
        category: "",
        featured: false,
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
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

    return (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <div className="mb-10">
                <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                    แผงควบคุมแอดมิน
                </div>
                <h1 className="mt-3 font-display text-3xl font-bold text-neutral-900">จัดการสินค้า</h1>
                <p className="mt-1 text-neutral-500">เพิ่มสินค้าใหม่ลงในแค็ตตาล็อก การเปลี่ยนแปลงจะถูกเก็บในหน่วยความจำ</p>
            </div>

            <div className="grid gap-10 lg:grid-cols-5">
                {/* Form */}
                <div className="lg:col-span-2">
                    <div className="sticky top-24 rounded-2xl border border-neutral-200 p-6">
                        <h2 className="text-lg font-semibold text-neutral-900">เพิ่มสินค้าใหม่</h2>
                        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-neutral-700">ชื่อสินค้า</label>
                                <input
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="เช่น เสื้อสเวตเตอร์แคชเมียร์"
                                    className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400"
                                />
                            </div>
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-neutral-700">ราคา (฿)</label>
                                <input
                                    name="price"
                                    type="number"
                                    step="0.01"
                                    required
                                    value={formData.price}
                                    onChange={handleChange}
                                    placeholder="0.00"
                                    className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400"
                                />
                            </div>
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-neutral-700">หมวดหมู่</label>
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400"
                                >
                                    <option value="">เลือกหมวดหมู่</option>
                                    {categories.map((cat) => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                    <option value="เครื่องประดับ">เครื่องประดับ</option>
                                </select>
                            </div>
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-neutral-700">รายละเอียดสินค้า</label>
                                <textarea
                                    name="description"
                                    required
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows={3}
                                    placeholder="อธิบายสินค้าของคุณ..."
                                    className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400 resize-none"
                                />
                            </div>
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-neutral-700">URL รูปภาพ</label>
                                <input
                                    name="image"
                                    value={formData.image}
                                    onChange={handleChange}
                                    placeholder="https://images.unsplash.com/..."
                                    className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400"
                                />
                            </div>
                            <div className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    id="featured"
                                    checked={formData.featured}
                                    onChange={(e) => setFormData((prev) => ({ ...prev, featured: e.target.checked }))}
                                    className="h-4 w-4 rounded border-neutral-300 text-neutral-900 focus:ring-neutral-400"
                                />
                                <label htmlFor="featured" className="text-sm font-medium text-neutral-700">
                                    สินค้าแนะนำ
                                </label>
                            </div>
                            <button
                                type="submit"
                                className="w-full rounded-full bg-neutral-900 py-3.5 text-sm font-semibold text-white transition-all hover:bg-neutral-800 active:scale-[0.98]"
                            >
                                เพิ่มสินค้า
                            </button>
                        </form>
                    </div>
                </div>

                {/* Products Table */}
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
        </div>
    );
}
