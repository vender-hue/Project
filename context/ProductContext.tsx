"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { Product } from "@/types";
import initialProducts from "@/data/products.json";

interface ProductContextType {
    products: Product[];
    addProduct: (product: Omit<Product, "id">) => void;
    getProduct: (id: number) => Product | undefined;
    getFeatured: () => Product[];
    getCategories: () => string[];
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export function ProductProvider({ children }: { children: ReactNode }) {
    const [products, setProducts] = useState<Product[]>(initialProducts as Product[]);

    const addProduct = (product: Omit<Product, "id">) => {
        const newId = Math.max(...products.map((p) => p.id), 0) + 1;
        setProducts((prev) => [...prev, { ...product, id: newId }]);
    };

    const getProduct = (id: number) => products.find((p) => p.id === id);

    const getFeatured = () => products.filter((p) => p.featured);

    const getCategories = () => Array.from(new Set(products.map((p) => p.category)));

    return (
        <ProductContext.Provider value={{ products, addProduct, getProduct, getFeatured, getCategories }}>
            {children}
        </ProductContext.Provider>
    );
}

export function useProducts() {
    const context = useContext(ProductContext);
    if (!context) throw new Error("useProducts must be used within ProductProvider");
    return context;
}
