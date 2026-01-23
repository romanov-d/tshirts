"use client";

import { useState } from "react";
import { useGlobal, Order } from "@/context/GlobalContext";
import { Lock, Package, Check, X, Ban, DollarSign } from "lucide-react";

export default function AdminPage() {
    const { isAdmin, loginAdmin, orders, updateOrderStatus, services, toggleServiceStock, updateServicePrice } = useGlobal();
    const [pin, setPin] = useState("");
    const [activeTab, setActiveTab] = useState<"orders" | "services">("orders");

    if (!isAdmin) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
                <Lock size={48} className="text-white/20 mb-4" />
                <h1 className="text-2xl font-bold mb-2">Admin Access</h1>
                <p className="text-white/50 mb-6">Enter secure PIN to continue</p>
                <input
                    type="password"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    className="bg-white/10 border border-white/5 rounded-xl px-4 py-3 text-center text-xl tracking-widest w-40 outline-none focus:bg-white/20 transition-all mb-4"
                    maxLength={4}
                />
                <button
                    onClick={() => {
                        if (!loginAdmin(pin)) alert("Invalid PIN");
                    }}
                    className="bg-white text-black font-bold px-8 py-3 rounded-xl"
                >
                    Login
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen p-4 pb-24 safe-area-content">
            <header className="mb-6 flex justify-between items-center">
                <h1 className="text-2xl font-bold">Admin Dashboard</h1>
                <div className="bg-white/10 rounded-lg p-1 flex gap-1">
                    <button
                        onClick={() => setActiveTab("orders")}
                        className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${activeTab === 'orders' ? 'bg-white text-black' : 'text-white/50'}`}
                    >
                        Orders
                    </button>
                    <button
                        onClick={() => setActiveTab("services")}
                        className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${activeTab === 'services' ? 'bg-white text-black' : 'text-white/50'}`}
                    >
                        Services
                    </button>
                </div>
            </header>

            {activeTab === "orders" ? (
                <div className="space-y-4">
                    <h2 className="text-sm font-bold opacity-50 uppercase tracking-widest">Active Orders ({orders.filter(o => o.status === 'pending' || o.status === 'processing').length})</h2>
                    {orders.length === 0 && <p className="text-white/30 text-center py-10">No orders yet.</p>}

                    {orders.map((order) => (
                        <div key={order.id} className="glass p-4 rounded-xl border border-white/5">
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h3 className="font-bold text-white flex items-center gap-2">
                                        {order.serviceName}
                                        <span className={`text-[10px] px-1.5 py-0.5 rounded border ${order.status === 'pending' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' : ''} ${order.status === 'active' ? 'bg-green-500/20 text-green-400 border-green-500/30' : ''}`}>
                                            {order.status}
                                        </span>
                                    </h3>
                                    <p className="text-xs text-white/50 mt-1">User: {order.details}</p>
                                    <p className="text-xs text-white/40">{order.date} • {order.id}</p>
                                </div>
                                <span className="font-mono text-white/90">{order.amount}</span>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-2 mt-4 pt-4 border-t border-white/5">
                                {order.status === 'pending' && (
                                    <>
                                        <button
                                            onClick={() => updateOrderStatus(order.id, 'processing')}
                                            className="flex-1 bg-blue-500/20 text-blue-400 py-2 rounded-lg text-xs font-bold hover:bg-blue-500/30 transition-colors"
                                        >
                                            Process
                                        </button>
                                        <button
                                            onClick={() => updateOrderStatus(order.id, 'rejected')}
                                            className="px-3 bg-red-500/20 text-red-400 rounded-lg"
                                        >
                                            <Ban size={16} />
                                        </button>
                                    </>
                                )}
                                {order.status === 'processing' && (
                                    <button
                                        onClick={() => updateOrderStatus(order.id, 'active')}
                                        className="flex-1 bg-green-500/20 text-green-400 py-2 rounded-lg text-xs font-bold hover:bg-green-500/30 transition-colors flex items-center justify-center gap-2"
                                    >
                                        <Check size={14} /> Mark Active
                                    </button>
                                )}
                                {order.status === 'active' && (
                                    <p className="w-full text-center text-xs text-green-500 font-medium py-2">Completed</p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="space-y-4">
                    <h2 className="text-sm font-bold opacity-50 uppercase tracking-widest">Manage Catalog</h2>
                    {services.map(service => {
                        const isSoldOut = service.tags?.includes("SOLD OUT");
                        return (
                            <div key={service.id} className="glass p-4 rounded-xl flex items-center justify-between">
                                <div>
                                    <h3 className="font-bold text-sm">{service.name}</h3>
                                    <p className="text-xs text-white/40">{service.category}</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="flex items-center bg-white/5 rounded-lg border border-white/5 px-2 py-1">
                                        <DollarSign size={12} className="text-white/40" />
                                        <input
                                            defaultValue={service.price || "10.00"}
                                            onBlur={(e) => updateServicePrice(service.id, e.target.value)}
                                            className="w-12 bg-transparent text-xs text-right outline-none"
                                        />
                                    </div>
                                    <button
                                        onClick={() => toggleServiceStock(service.id)}
                                        className={`px-3 py-1.5 rounded-lg text-[10px] font-bold border transition-colors ${isSoldOut ? 'bg-red-500/20 border-red-500/30 text-red-400' : 'bg-green-500/20 border-green-500/30 text-green-400'}`}
                                    >
                                        {isSoldOut ? "SOLD OUT" : "IN STOCK"}
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
