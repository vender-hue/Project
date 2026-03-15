"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Product } from "@/types";

interface WishlistContextType {
    items: Product[];
    addItem: (product: Product) => void;
    removeItem: (id: number) => void;
    isInWishlist: (id: number) => boolean;
    toggleItem: (product: Product) => void;
    totalItems: number;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<Product[]>([]);

    useEffect(() => {
        const saved = localStorage.getItem("velura-wishlist");
        if (saved) {
            try { setItems(JSON.parse(saved)); } catch { }
        }
    }, []);

    useEffect(() => {
        if (items.length > 0) localStorage.setItem("velura-wishlist", JSON.stringify(items));
        else localStorage.removeItem("velura-wishlist");
    }, [items]);

    const addItem = (product: Product) => {
        setItems((prev) => prev.find((p) => p.id === product.id) ? prev : [...prev, product]);
    };

    const removeItem = (id: number) => {
        setItems((prev) => prev.filter((p) => p.id !== id));
    };

    const isInWishlist = (id: number) => items.some((p) => p.id === id);

    const toggleItem = (product: Product) => {
        if (isInWishlist(product.id)) removeItem(product.id);
        else addItem(product);
    };

    return (
        <WishlistContext.Provider value={{ items, addItem, removeItem, isInWishlist, toggleItem, totalItems: items.length }}>
            {children}
        </WishlistContext.Provider>
    );
}

export function useWishlist() {
    const context = useContext(WishlistContext);
    if (!context) throw new Error("useWishlist must be used within WishlistProvider");
    return context;
}
