"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Product } from "@/types";

interface RecentlyViewedContextType {
    items: Product[];
    addRecentlyViewed: (product: Product) => void;
}

const RecentlyViewedContext = createContext<RecentlyViewedContextType | undefined>(undefined);

export function RecentlyViewedProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<Product[]>([]);

    useEffect(() => {
        const saved = localStorage.getItem("velura-recent");
        if (saved) {
            try { setItems(JSON.parse(saved)); } catch { }
        }
    }, []);

    const addRecentlyViewed = (product: Product) => {
        setItems((prev) => {
            // Remove if already exists and add to top
            const filtered = prev.filter((p) => p.id !== product.id);
            const updated = [product, ...filtered].slice(0, 10); // Keep last 10

            localStorage.setItem("velura-recent", JSON.stringify(updated));
            return updated;
        });
    };

    return (
        <RecentlyViewedContext.Provider value={{ items, addRecentlyViewed }}>
            {children}
        </RecentlyViewedContext.Provider>
    );
}

export function useRecentlyViewed() {
    const context = useContext(RecentlyViewedContext);
    if (!context) throw new Error("useRecentlyViewed must be used within RecentlyViewedProvider");
    return context;
}
