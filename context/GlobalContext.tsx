"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Service, services as initialServices } from "@/lib/data";

export interface Order {
    id: string;
    serviceId: string;
    serviceName: string;
    amount: string;
    status: "pending" | "processing" | "active" | "rejected";
    date: string;
    details: string; // User email/login
}

interface GlobalContextType {
    services: Service[];
    orders: Order[];
    isAdmin: boolean;
    loginAdmin: (code: string) => boolean;
    addOrder: (serviceId: string, details: string) => void;
    updateOrderStatus: (orderId: string, status: Order["status"]) => void;
    updateServicePrice: (serviceId: string, newPrice: string) => void;
    toggleServiceStock: (serviceId: string) => void; // Using tags or description to mark stock for now
}

const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

export function GlobalProvider({ children }: { children: React.ReactNode }) {
    const [services, setServices] = useState<Service[]>(initialServices);
    const [orders, setOrders] = useState<Order[]>([]);
    const [isAdmin, setIsAdmin] = useState(false);

    // Load state from local storage on mount
    useEffect(() => {
        const savedOrders = localStorage.getItem("orders");
        if (savedOrders) setOrders(JSON.parse(savedOrders));

        // Disable loading services from localStorage to ensure updates from code are applied immediately
        // const savedServices = localStorage.getItem("services");
        // if (savedServices) setServices(JSON.parse(savedServices));
    }, []);

    // Save state updates
    useEffect(() => {
        localStorage.setItem("orders", JSON.stringify(orders));
    }, [orders]);

    useEffect(() => {
        localStorage.setItem("services", JSON.stringify(services));
    }, [services]);

    const loginAdmin = (code: string) => {
        // Simple mock auth
        if (code === "1234") {
            setIsAdmin(true);
            return true;
        }
        return false;
    };

    const addOrder = (serviceId: string, details: string) => {
        const service = services.find((s) => s.id === serviceId);
        if (!service) return;

        const newOrder: Order = {
            id: Math.floor(1000 + Math.random() * 9000).toString(),
            serviceId: service.id,
            serviceName: service.name,
            amount: "$10.00 / 1,016 ₽",
            status: "pending",
            date: new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }),
            details,
        };

        setOrders((prev) => [newOrder, ...prev]);

        // Send notification to admin
        fetch('/api/notify-order', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                order: newOrder,
                service: service,
                details: details
            }),
        }).catch(err => console.error('Failed to send notification:', err));
    };

    const updateOrderStatus = (orderId: string, status: Order["status"]) => {
        setOrders((prev) =>
            prev.map((o) => (o.id === orderId ? { ...o, status } : o))
        );
    };

    const updateServicePrice = (serviceId: string, newPrice: string) => {
        // Just finding a way to store price in the current simple model
        // In a real DB we would have a price field. For now let's hack it into description or add a transient field
        // We will assume Service interface has optional price, which we added earlier.
        setServices(prev => prev.map(s => s.id === serviceId ? { ...s, price: newPrice } : s));
    };

    const toggleServiceStock = (serviceId: string) => {
        // Toggle a "Sold Out" tag
        setServices(prev => prev.map(s => {
            if (s.id !== serviceId) return s;
            const tags = s.tags || [];
            if (tags.includes("SOLD OUT")) {
                return { ...s, tags: tags.filter(t => t !== "SOLD OUT") };
            } else {
                return { ...s, tags: ["SOLD OUT", ...tags] };
            }
        }));
    };

    return (
        <GlobalContext.Provider
            value={{
                services,
                orders,
                isAdmin,
                loginAdmin,
                addOrder,
                updateOrderStatus,
                updateServicePrice,
                toggleServiceStock,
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
