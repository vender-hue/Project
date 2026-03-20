"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";
import { useLanguage } from "@/context/LanguageContext";
import SearchModal from "@/components/SearchModal";
import MiniCart from "@/components/MiniCart";

export default function Header() {
    const { totalItems, openCart } = useCart();
    const { isAuthenticated, user } = useAuth();
    const { totalItems: wishlistCount } = useWishlist();
    const { language, toggleLanguage, t } = useLanguage();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            className={`sticky top-0 z-50 transition-all duration-500 ${scrolled
                ? "border-b border-neutral-200/60 bg-white/85 shadow-sm shadow-neutral-200/30 backdrop-blur-2xl"
                : "bg-transparent"
                }`}
        >
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Logo */}
                <Link href="/" className="font-display text-2xl font-extrabold tracking-tight text-neutral-900">
                    <span className="bg-gradient-to-r from-neutral-900 to-neutral-600 bg-clip-text text-transparent">
                        VELURA
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden items-center gap-1 md:flex">
                    {[
                        { href: "/", label: t("nav.home", "หน้าแรก") },
                        { href: "/shop", label: t("nav.shop", "สินค้าทั้งหมด") },
                        { href: "/lookbook", label: t("nav.lookbook", "ลุคบุ๊ค") },
                        { href: "/about", label: t("nav.about", "เกี่ยวกับเรา") },
                        { href: "/contact", label: t("nav.contact", "ติดต่อเรา") },
                    ].map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="relative rounded-full px-4 py-2 text-sm font-medium text-neutral-600 transition-all duration-300 hover:bg-neutral-100 hover:text-neutral-900"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Right Actions */}
                <div className="flex items-center gap-2">
                    {/* Language Toggle */}
                    <button
                        onClick={toggleLanguage}
                        className="flex h-8 items-center justify-center rounded-full border border-neutral-200 bg-white px-3 text-[11px] font-bold tracking-widest text-neutral-900 transition-all hover:bg-neutral-50"
                    >
                        {language.toUpperCase()}
                    </button>

                    {/* Search */}
                    <button
                        onClick={() => setSearchOpen(true)}
                        className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-700 transition-all hover:bg-neutral-100"
                    >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                        </svg>
                    </button>

                    {/* User */}
                    <Link
                        href={isAuthenticated ? "/profile" : "/login"}
                        className="hidden items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-neutral-600 transition-all duration-300 hover:bg-neutral-100 hover:text-neutral-900 sm:flex"
                    >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                        </svg>
                        {isAuthenticated ? user?.name : t("nav.login", "เข้าสู่ระบบ")}
                    </Link>

                    {/* Wishlist */}
                    <Link
                        href="/wishlist"
                        className="relative hidden h-10 w-10 items-center justify-center rounded-full text-neutral-700 transition-all hover:bg-neutral-100 sm:flex"
                    >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                        </svg>
                        {wishlistCount > 0 && (
                            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold text-white shadow-sm animate-scale-in">
                                {wishlistCount}
                            </span>
                        )}
                    </Link>

                    {/* Cart */}
                    <button
                        onClick={openCart}
                        className="relative flex h-10 w-10 items-center justify-center rounded-full text-neutral-700 transition-all duration-300 hover:bg-neutral-100"
                    >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                            />
                        </svg>
                        {totalItems > 0 && (
                            <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand-500 text-[10px] font-bold text-white shadow-md shadow-brand-500/30 animate-scale-in">
                                {totalItems}
                            </span>
                        )}
                    </button>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-700 transition-all duration-300 hover:bg-neutral-100 md:hidden"
                    >
                        {mobileOpen ? (
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Nav */}
            {mobileOpen && (
                <div className="animate-slide-down border-t border-neutral-100 bg-white/95 backdrop-blur-xl md:hidden">
                    <nav className="flex flex-col gap-1 px-4 py-4">
                        {[
                            { href: "/", label: t("nav.home", "หน้าแรก") },
                            { href: "/shop", label: t("nav.shop", "สินค้าทั้งหมด") },
                            { href: "/lookbook", label: t("nav.lookbook", "ลุคบุ๊ค") },
                            { href: "/about", label: t("nav.about", "เกี่ยวกับเรา") },
                            { href: "/contact", label: t("nav.contact", "ติดต่อเรา") },
                            { href: "/track", label: t("nav.track", "ติดตามคำสั่งซื้อ") },
                            { href: "/wishlist", label: t("nav.wishlist", "รายการโปรด") },
                            { href: isAuthenticated ? "/profile" : "/login", label: isAuthenticated ? t("nav.profile", "โปรไฟล์") : t("nav.login", "เข้าสู่ระบบ") },
                        ].map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                onClick={() => setMobileOpen(false)}
                                className="rounded-xl px-4 py-3 text-sm font-medium text-neutral-700 transition-all hover:bg-neutral-50"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>
            )}

            {/* Search Modal */}
            <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

            {/* Mini Cart Drawer */}
            <MiniCart />
        </header>
    );
}
