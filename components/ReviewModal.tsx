"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { useLanguage } from "@/context/LanguageContext";

interface ReviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (rating: number, title: string, text: string) => void;
}

export default function ReviewModal({ isOpen, onClose, onSubmit }: ReviewModalProps) {
    const { isAuthenticated, user } = useAuth();
    const { showToast } = useToast();
    const { t } = useLanguage();

    const [rating, setRating] = useState(5);
    const [title, setTitle] = useState("");
    const [text, setText] = useState("");

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!isAuthenticated || !user) {
            showToast("กรุณาเข้าสู่ระบบก่อนรีวิวสินค้า", "error");
            return;
        }
        if (!title.trim() || !text.trim()) {
            showToast("กรุณากรอกข้อมูลให้ครบถ้วน", "error");
            return;
        }

        onSubmit(rating, title, text);
        setTitle("");
        setText("");
        setRating(5);
        onClose();
        showToast("รีวิวของคุณถูกส่งเรียบร้อยแล้ว ขอบคุณที่ร่วมแชร์ประสบการณ์!");
    };

    return (
        <div className="fixed inset-0 z-[100] flex animate-fade-in items-center justify-center bg-neutral-900/60 p-4 backdrop-blur-sm">
            <div className="animate-scale-in w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl sm:p-8 relative">
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 rounded-full p-2 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
                >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <h2 className="font-display text-2xl font-bold text-neutral-900 mb-6">เขียนรีวิวของคุณ</h2>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    {/* Rating */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-neutral-700">ให้คะแนนสินค้า</label>
                        <div className="flex gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    onClick={() => setRating(star)}
                                    className={`text-2xl transition-transform hover:scale-110 ${rating >= star ? "text-amber-400" : "text-neutral-200"}`}
                                >
                                    ★
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Title */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-neutral-700">หัวข้อรีวิว</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="เช่น ใส่สบายมาก, สวยตรงปก"
                            maxLength={50}
                            className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                        />
                    </div>

                    {/* Detail */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-neutral-700">รายละเอียด</label>
                        <textarea
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            placeholder="บอกเล่าประสบการณ์ของคุณกับสินค้านี้..."
                            rows={4}
                            className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 resize-none"
                        />
                    </div>

                    <p className="text-xs text-neutral-500 mt-2">
                        รีวิวนี้จะแสดงในนาม: <span className="font-semibold text-neutral-900">{user?.name || "ผู้เข้าชม"}</span>
                    </p>

                    <button
                        type="submit"
                        className="mt-4 w-full rounded-full bg-neutral-900 py-4 text-sm font-bold text-white transition-all hover:bg-neutral-800"
                    >
                        ส่งรีวิว
                    </button>
                </form>
            </div>
        </div>
    );
}
