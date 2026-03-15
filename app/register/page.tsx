"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";

export default function RegisterPage() {
    const { register, isAuthenticated } = useAuth();
    const { showToast } = useToast();
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");

    if (isAuthenticated) {
        router.push("/profile");
        return null;
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (password.length < 6) {
            setError("รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร");
            return;
        }

        if (password !== confirmPassword) {
            setError("รหัสผ่านไม่ตรงกัน");
            return;
        }

        const result = register(name, email, password);
        if (result.success) {
            showToast("สมัครสมาชิกสำเร็จ! 🎉");
            router.push("/profile");
        } else {
            setError(result.error || "เกิดข้อผิดพลาด");
        }
    };

    return (
        <div className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-16">
            <div className="w-full animate-fade-in">
                <div className="text-center">
                    <h1 className="font-display text-3xl font-bold text-neutral-900">สมัครสมาชิก</h1>
                    <p className="mt-2 text-sm text-neutral-500">สร้างบัญชี VELURA เพื่อรับสิทธิพิเศษ</p>
                </div>

                <form onSubmit={handleSubmit} className="mt-10 space-y-5">
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-neutral-700">ชื่อ-นามสกุล</label>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => { setName(e.target.value); setError(""); }}
                            placeholder="เช่น สมศักดิ์ ใจดี"
                            className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400"
                        />
                    </div>
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-neutral-700">อีเมล</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => { setEmail(e.target.value); setError(""); }}
                            placeholder="you@example.com"
                            className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400"
                        />
                    </div>
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-neutral-700">รหัสผ่าน</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => { setPassword(e.target.value); setError(""); }}
                            placeholder="อย่างน้อย 6 ตัวอักษร"
                            className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400"
                        />
                    </div>
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-neutral-700">ยืนยันรหัสผ่าน</label>
                        <input
                            type="password"
                            required
                            value={confirmPassword}
                            onChange={(e) => { setConfirmPassword(e.target.value); setError(""); }}
                            placeholder="กรอกรหัสผ่านอีกครั้ง"
                            className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400"
                        />
                    </div>

                    {error && (
                        <div className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                            <svg className="h-4 w-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                            </svg>
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full rounded-full bg-neutral-900 py-3.5 text-sm font-semibold text-white transition-all hover:bg-neutral-800 active:scale-[0.98]"
                    >
                        สมัครสมาชิก
                    </button>
                </form>

                <p className="mt-8 text-center text-sm text-neutral-500">
                    มีบัญชีอยู่แล้ว?{" "}
                    <Link href="/login" className="font-semibold text-neutral-900 hover:underline">
                        เข้าสู่ระบบ
                    </Link>
                </p>
            </div>
        </div>
    );
}
