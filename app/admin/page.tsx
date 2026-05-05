"use client";

import { useState } from "react";
import { useGlobal, Order } from "@/context/GlobalContext";
import { Lock, Package, Check, X, Ban, DollarSign } from "lucide-react";

export default function AdminPage() {
    const { isAdmin, loginAdmin, orders, updateOrderStatus, products, toggleProductStock, updateProductPrice } = useGlobal();
    const [pin, setPin] = useState("");
    const [activeTab, setActiveTab] = useState<"orders" | "products">("orders");

    if (!isAdmin) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-black text-white">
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
                    className="bg-[#FF6B00] text-white font-bold px-8 py-3 rounded-xl shadow-[0_0_20px_rgba(255,107,0,0.2)]"
                >
                    Login
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white p-4 pb-24 safe-area-content">
            <header className="mb-6 flex justify-between items-center">
                <h1 className="text-2xl font-black italic tracking-tighter">ADMIN</h1>
                <div className="bg-white/10 rounded-2xl p-1 flex gap-1">
                    <button
                        onClick={() => setActiveTab("orders")}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'orders' ? 'bg-white text-black' : 'text-white/50'}`}
                    >
                        Orders
                    </button>
                    <button
                        onClick={() => setActiveTab("products")}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'products' ? 'bg-white text-black' : 'text-white/50'}`}
                    >
                        Inventory
                    </button>
                </div>
            </header>

            {activeTab === "orders" ? (
                <div className="space-y-4">
                    <h2 className="text-[10px] font-bold opacity-30 uppercase tracking-[0.2em]">Active Orders ({orders.filter(o => o.status === 'pending' || o.status === 'processing').length})</h2>
                    {orders.length === 0 && (
                        <div className="py-20 flex flex-col items-center justify-center text-white/20 space-y-4">
                            <Package size={48} strokeWidth={1} />
                            <p className="text-sm font-medium">No orders yet.</p>
                        </div>
                    )}

                    {orders.map((order) => (
                        <div key={order.id} className="bg-[#1C1C1E] p-5 rounded-[2rem] border border-white/5 space-y-4">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-black text-lg flex items-center gap-2">
                                        {order.productName}
                                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-widest ${
                                            order.status === 'pending' ? 'bg-blue-500/10 text-blue-400' : 
                                            order.status === 'processing' ? 'bg-yellow-500/10 text-yellow-400' :
                                            order.status === 'ready' ? 'bg-green-500/10 text-green-400' : 
                                            'bg-white/5 text-white/40'
                                        }`}>
                                            {order.status}
                                        </span>
                                    </h3>
                                    <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2">
                                        <p className="text-[10px] text-white/40 font-bold uppercase tracking-wider">Color: <span className="text-white/80">{order.color}</span></p>
                                        <p className="text-[10px] text-white/40 font-bold uppercase tracking-wider">Size: <span className="text-white/80">{order.size}</span></p>
                                    </div>
                                    <p className="text-xs text-white/60 italic mt-3 border-l-2 border-[#FF6B00] pl-3 py-1 bg-white/5 rounded-r-lg">"{order.slogan}"</p>
                                    <p className="text-[10px] text-white/20 mt-4 font-mono">{order.date} • ID: {order.id}</p>
                                </div>
                                <span className="font-black text-lg text-[#FF6B00]">{order.price.toLocaleString()} ₽</span>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-2 pt-4 border-t border-white/5">
                                {order.status === 'pending' && (
                                    <>
                                        <button
                                            onClick={() => updateOrderStatus(order.id, 'processing')}
                                            className="flex-1 bg-blue-500/10 text-blue-400 py-4 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-blue-500/20 transition-all"
                                        >
                                            Process
                                        </button>
                                        <button
                                            onClick={() => updateOrderStatus(order.id, 'completed')}
                                            className="px-4 bg-white/5 text-white/40 rounded-2xl"
                                        >
                                            <X size={18} />
                                        </button>
                                    </>
                                )}
                                {order.status === 'processing' && (
                                    <button
                                        onClick={() => updateOrderStatus(order.id, 'ready')}
                                        className="flex-1 bg-green-500/10 text-green-400 py-4 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-green-500/20 transition-all flex items-center justify-center gap-2"
                                    >
                                        <Check size={14} /> Ready for Pickup
                                    </button>
                                )}
                                {order.status === 'ready' && (
                                    <button
                                        onClick={() => updateOrderStatus(order.id, 'completed')}
                                        className="flex-1 bg-white/10 text-white py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all"
                                    >
                                        Complete
                                    </button>
                                )}
                                {order.status === 'completed' && (
                                    <p className="w-full text-center text-[10px] text-white/20 font-black uppercase tracking-[0.3em] py-2">ORDER ARCHIVED</p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="space-y-4">
                    <h2 className="text-[10px] font-bold opacity-30 uppercase tracking-[0.2em]">Manage Inventory</h2>
                    {products.map(product => {
                        return (
                            <div key={product.id} className="bg-[#1C1C1E] p-5 rounded-[2rem] border border-white/5 flex items-center justify-between">
                                <div>
                                    <h3 className="font-black text-sm">{product.name}</h3>
                                    <p className="text-[10px] text-white/30 font-bold uppercase tracking-wider">{product.category}</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center bg-black/40 rounded-xl border border-white/5 px-3 py-2">
                                        <span className="text-[10px] text-white/30 font-black mr-2">₽</span>
                                        <input
                                            type="number"
                                            defaultValue={product.price}
                                            onBlur={(e) => updateProductPrice(product.id, parseInt(e.target.value))}
                                            className="w-16 bg-transparent text-xs font-black outline-none"
                                        />
                                    </div>
                                    <button
                                        onClick={() => toggleProductStock(product.id)}
                                        className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${product.isOutOfStock ? 'bg-red-500/10 border-red-500/20 text-red-400' : 'bg-green-500/10 border-green-500/20 text-green-400'}`}
                                    >
                                        {product.isOutOfStock ? "SOLD OUT" : "IN STOCK"}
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
