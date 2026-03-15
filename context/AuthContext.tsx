"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { User } from "@/types";

interface StoredUser {
    name: string;
    email: string;
    password: string;
}

interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => { success: boolean; error?: string };
    register: (name: string, email: string, password: string) => { success: boolean; error?: string };
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function getStoredUsers(): StoredUser[] {
    if (typeof window === "undefined") return [];
    const data = localStorage.getItem("velura-users");
    if (!data) return [];
    try {
        return JSON.parse(data);
    } catch {
        return [];
    }
}

function saveStoredUsers(users: StoredUser[]) {
    localStorage.setItem("velura-users", JSON.stringify(users));
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const saved = localStorage.getItem("velura-user");
        if (saved) {
            try {
                setUser(JSON.parse(saved));
            } catch { }
        }
    }, []);

    const login = (email: string, password: string): { success: boolean; error?: string } => {
        const users = getStoredUsers();
        const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

        if (!found) {
            return { success: false, error: "ไม่พบบัญชีนี้ กรุณาสมัครสมาชิกก่อน" };
        }

        if (found.password !== password) {
            return { success: false, error: "รหัสผ่านไม่ถูกต้อง" };
        }

        const loggedInUser: User = { name: found.name, email: found.email };
        setUser(loggedInUser);
        localStorage.setItem("velura-user", JSON.stringify(loggedInUser));
        return { success: true };
    };

    const register = (name: string, email: string, password: string): { success: boolean; error?: string } => {
        const users = getStoredUsers();
        const exists = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

        if (exists) {
            return { success: false, error: "อีเมลนี้ถูกใช้งานแล้ว กรุณาใช้อีเมลอื่น" };
        }

        const newUser: StoredUser = { name, email, password };
        saveStoredUsers([...users, newUser]);

        const loggedInUser: User = { name, email };
        setUser(loggedInUser);
        localStorage.setItem("velura-user", JSON.stringify(loggedInUser));
        return { success: true };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("velura-user");
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within AuthProvider");
    return context;
}
