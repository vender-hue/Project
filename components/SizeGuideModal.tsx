"use client";

import React, { useState } from "react";

interface SizeGuideModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const sizeData = [
    { size: "XS", chest: "80-84", waist: "62-66", hip: "86-90" },
    { size: "S", chest: "84-88", waist: "66-70", hip: "90-94" },
    { size: "M", chest: "88-92", waist: "70-74", hip: "94-98" },
    { size: "L", chest: "92-96", waist: "74-78", hip: "98-102" },
    { size: "XL", chest: "96-100", waist: "78-82", hip: "102-106" },
];

export default function SizeGuideModal({ isOpen, onClose }: SizeGuideModalProps) {
    const [unit, setUnit] = useState<"cm" | "inch">("cm");

    if (!isOpen) return null;

    const convert = (val: string) => {
        if (unit === "cm") return val;
        const parts = val.split("-").map((v) => Math.round(parseInt(v) / 2.54));
        return parts.join("-");
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center" onClick={onClose}>
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in" />
            <div
                className="relative mx-4 w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl animate-scale-in"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between">
                    <h2 className="font-display text-xl font-bold text-neutral-900">📏 คู่มือไซส์</h2>
                    <button onClick={onClose} className="rounded-lg p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Unit Toggle */}
                <div className="mt-4 flex gap-1 rounded-lg bg-neutral-100 p-1 w-fit">
                    {(["cm", "inch"] as const).map((u) => (
                        <button
                            key={u}
                            onClick={() => setUnit(u)}
                            className={`rounded-md px-4 py-1.5 text-xs font-semibold transition-all ${unit === u ? "bg-white text-neutral-900 shadow-sm" : "text-neutral-500"
                                }`}
                        >
                            {u === "cm" ? "เซนติเมตร" : "นิ้ว"}
                        </button>
                    ))}
                </div>

                {/* Table */}
                <div className="mt-4 overflow-hidden rounded-xl border border-neutral-200">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="bg-neutral-50 text-left">
                                <th className="px-4 py-3 font-semibold text-neutral-700">ไซส์</th>
                                <th className="px-4 py-3 font-semibold text-neutral-700">รอบอก ({unit})</th>
                                <th className="px-4 py-3 font-semibold text-neutral-700">รอบเอว ({unit})</th>
                                <th className="px-4 py-3 font-semibold text-neutral-700">รอบสะโพก ({unit})</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-100">
                            {sizeData.map((row) => (
                                <tr key={row.size} className="hover:bg-neutral-50 transition-colors">
                                    <td className="px-4 py-3 font-bold text-neutral-900">{row.size}</td>
                                    <td className="px-4 py-3 text-neutral-600">{convert(row.chest)}</td>
                                    <td className="px-4 py-3 text-neutral-600">{convert(row.waist)}</td>
                                    <td className="px-4 py-3 text-neutral-600">{convert(row.hip)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <p className="mt-4 text-xs text-neutral-400 text-center">
                    💡 หากอยู่ระหว่างไซส์ แนะนำเลือกไซส์ที่ใหญ่กว่า
                </p>
            </div>
        </div>
    );
}
