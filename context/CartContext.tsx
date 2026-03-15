"use client";

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from "react";
import { Product, CartItem } from "@/types";

interface CartState {
    items: CartItem[];
    isOpen: boolean;
}

type CartAction =
    | { type: "ADD_ITEM"; payload: { product: Product; size: string } }
    | { type: "REMOVE_ITEM"; payload: { productId: number; size: string } }
    | { type: "UPDATE_QUANTITY"; payload: { productId: number; size: string; quantity: number } }
    | { type: "CLEAR_CART" }
    | { type: "SET_CART"; payload: CartItem[] }
    | { type: "OPEN_CART" }
    | { type: "CLOSE_CART" }
    | { type: "TOGGLE_CART" };

interface CartContextType {
    items: CartItem[];
    isOpen: boolean;
    addItem: (product: Product, size: string) => void;
    removeItem: (productId: number, size: string) => void;
    updateQuantity: (productId: number, size: string, quantity: number) => void;
    clearCart: () => void;
    openCart: () => void;
    closeCart: () => void;
    toggleCart: () => void;
    totalItems: number;
    totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

function cartReducer(state: CartState, action: CartAction): CartState {
    switch (action.type) {
        case "ADD_ITEM": {
            const existingIndex = state.items.findIndex(
                (item) =>
                    item.product.id === action.payload.product.id &&
                    item.size === action.payload.size
            );
            if (existingIndex > -1) {
                const newItems = [...state.items];
                newItems[existingIndex] = {
                    ...newItems[existingIndex],
                    quantity: newItems[existingIndex].quantity + 1,
                };
                return { ...state, items: newItems };
            }
            return {
                ...state,
                items: [...state.items, { product: action.payload.product, quantity: 1, size: action.payload.size }],
            };
        }
        case "REMOVE_ITEM":
            return {
                ...state,
                items: state.items.filter(
                    (item) =>
                        !(item.product.id === action.payload.productId && item.size === action.payload.size)
                ),
            };
        case "UPDATE_QUANTITY": {
            if (action.payload.quantity <= 0) {
                return {
                    ...state,
                    items: state.items.filter(
                        (item) =>
                            !(item.product.id === action.payload.productId && item.size === action.payload.size)
                    ),
                };
            }
            return {
                ...state,
                items: state.items.map((item) =>
                    item.product.id === action.payload.productId && item.size === action.payload.size
                        ? { ...item, quantity: action.payload.quantity }
                        : item
                ),
            };
        }
        case "CLEAR_CART":
            return { ...state, items: [] };
        case "SET_CART":
            return { ...state, items: action.payload };
        case "OPEN_CART":
            return { ...state, isOpen: true };
        case "CLOSE_CART":
            return { ...state, isOpen: false };
        case "TOGGLE_CART":
            return { ...state, isOpen: !state.isOpen };
        default:
            return state;
    }
}

export function CartProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(cartReducer, { items: [], isOpen: false });

    useEffect(() => {
        const saved = localStorage.getItem("velura-cart");
        if (saved) {
            try {
                dispatch({ type: "SET_CART", payload: JSON.parse(saved) });
            } catch { }
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("velura-cart", JSON.stringify(state.items));
    }, [state.items]);

    const addItem = (product: Product, size: string) =>
        dispatch({ type: "ADD_ITEM", payload: { product, size } });
    const removeItem = (productId: number, size: string) =>
        dispatch({ type: "REMOVE_ITEM", payload: { productId, size } });
    const updateQuantity = (productId: number, size: string, quantity: number) =>
        dispatch({ type: "UPDATE_QUANTITY", payload: { productId, size, quantity } });
    const clearCart = () => dispatch({ type: "CLEAR_CART" });
    const openCart = () => dispatch({ type: "OPEN_CART" });
    const closeCart = () => dispatch({ type: "CLOSE_CART" });
    const toggleCart = () => dispatch({ type: "TOGGLE_CART" });

    const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = state.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    return (
        <CartContext.Provider
            value={{ items: state.items, isOpen: state.isOpen, addItem, removeItem, updateQuantity, clearCart, openCart, closeCart, toggleCart, totalItems, totalPrice }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) throw new Error("useCart must be used within CartProvider");
    return context;
}
