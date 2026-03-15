"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "th" | "en";

interface Translations {
    [key: string]: {
        th: string;
        en: string;
    };
}

// Minimal dictionary for the main UI elements
const dictionary: Translations = {
    "nav.home": { th: "หน้าแรก", en: "Home" },
    "nav.shop": { th: "สินค้าซ้อป", en: "Shop" },
    "nav.lookbook": { th: "ลุคบุ๊ค", en: "Lookbook" },
    "nav.wishlist": { th: "รายการโปรด", en: "Wishlist" },
    "nav.login": { th: "เข้าสู่ระบบ", en: "Login" },
    "nav.profile": { th: "โปรไฟล์", en: "Profile" },
    "nav.cart": { th: "ตะกร้า", en: "Cart" },
    "search.placeholder": { th: "ค้นหาสินค้า...", en: "Search products..." },
    "promo.free_shipping": { th: "ส่งฟรีทั่วไทยเมื่อสั่งครบ 5,000 บาท", en: "Free shipping in TH over ฿5,000" },
};

interface LanguageContextType {
    language: Language;
    toggleLanguage: () => void;
    t: (key: string, fallback?: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguage] = useState<Language>("th");

    // Load saved language from localStorage on mount
    useEffect(() => {
        const savedLang = localStorage.getItem("velura_language") as Language;
        if (savedLang === "th" || savedLang === "en") {
            setLanguage(savedLang);
        }
    }, []);

    const toggleLanguage = () => {
        setLanguage((prev) => {
            const next = prev === "th" ? "en" : "th";
            localStorage.setItem("velura_language", next);
            return next;
        });
    };

    const t = (key: string, fallback?: string): string => {
        if (!dictionary[key]) return fallback || key;
        return dictionary[key][language];
    };

    return (
        <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error("useLanguage must be used within a LanguageProvider");
    }
    return context;
}
