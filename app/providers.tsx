"use client";

import React from "react";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import { ProductProvider } from "@/context/ProductContext";
import { ToastProvider } from "@/context/ToastContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { RecentlyViewedProvider } from "@/context/RecentlyViewedContext";
import { LanguageProvider } from "@/context/LanguageContext";
import BackToTop from "@/components/BackToTop";

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <LanguageProvider>
            <AuthProvider>
                <ProductProvider>
                    <WishlistProvider>
                        <RecentlyViewedProvider>
                            <CartProvider>
                                <ToastProvider>
                                    {children}
                                    <BackToTop />
                                </ToastProvider>
                            </CartProvider>
                        </RecentlyViewedProvider>
                    </WishlistProvider>
                </ProductProvider>
            </AuthProvider>
        </LanguageProvider>
    );
}
