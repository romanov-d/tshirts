"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Product, products as initialProducts } from "@/lib/data";

export interface Order {
    id: string;
    productId: string;
    productName: string;
    color: string;
    size: string;
    slogan: string;
    price: number;
    status: "pending" | "processing" | "ready" | "completed";
    date: string;
}

interface GlobalContextType {
    products: Product[];
    orders: Order[];
    isAdmin: boolean;
    addOrder: (productId: string, color: string, size: string, slogan: string) => void;
    updateOrderStatus: (orderId: string, status: Order["status"]) => void;
    loginAdmin: (pin: string) => boolean;
    toggleProductStock: (productId: string) => void;
    updateProductPrice: (productId: string, price: number) => void;
}

const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

export function GlobalProvider({ children }: { children: React.ReactNode }) {
    const [products, setProducts] = useState<Product[]>(initialProducts);
    const [orders, setOrders] = useState<Order[]>([]);
    const [isAdmin, setIsAdmin] = useState(false);

    // Load state from local storage on mount
    useEffect(() => {
        const savedOrders = localStorage.getItem("orders_tshirts");
        if (savedOrders) setOrders(JSON.parse(savedOrders));

        const savedAdmin = localStorage.getItem("admin_session");
        if (savedAdmin === "true") setIsAdmin(true);
    }, []);

    // Save state updates
    useEffect(() => {
        localStorage.setItem("orders_tshirts", JSON.stringify(orders));
    }, [orders]);

    const loginAdmin = (pin: string) => {
        if (pin === "2026") { // Example PIN
            setIsAdmin(true);
            localStorage.setItem("admin_session", "true");
            return true;
        }
        return false;
    };

    const addOrder = (productId: string, color: string, size: string, slogan: string) => {
        const product = products.find((p) => p.id === productId);
        if (!product) return;

        const newOrder: Order = {
            id: Math.floor(1000 + Math.random() * 9000).toString(),
            productId: product.id,
            productName: product.name,
            color,
            size,
            slogan,
            price: product.price,
            status: "pending",
            date: new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }),
        };

        setOrders((prev) => [newOrder, ...prev]);

        // Send notification to admin (mock for MVP)
        console.log('Order created:', newOrder);
    };

    const updateOrderStatus = (orderId: string, status: Order["status"]) => {
        setOrders((prev) =>
            prev.map((o) => (o.id === orderId ? { ...o, status } : o))
        );
    };

    const toggleProductStock = (productId: string) => {
        setProducts(prev => prev.map(p => 
            p.id === productId ? { ...p, isOutOfStock: !p.isOutOfStock } : p
        ));
    };

    const updateProductPrice = (productId: string, price: number) => {
        setProducts(prev => prev.map(p => 
            p.id === productId ? { ...p, price } : p
        ));
    };

    return (
        <GlobalContext.Provider
            value={{
                products,
                orders,
                isAdmin,
                addOrder,
                updateOrderStatus,
                loginAdmin,
                toggleProductStock,
                updateProductPrice,
            }}
        >
            {children}
        </GlobalContext.Provider>
    );
}

export function useGlobal() {
    const context = useContext(GlobalContext);
    if (context === undefined) {
        throw new Error("useGlobal must be used within a GlobalProvider");
    }
    return context;
}

