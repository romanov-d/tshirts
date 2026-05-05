"use client";

import { motion } from "framer-motion";
import { Clock, CircleCheck, Box, LayoutCellsLarge } from "@gravity-ui/icons";

import { useGlobal } from "@/context/GlobalContext";
import { EmptyState } from "@/components/UIComponents";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function OrdersPage() {
    const { orders, products } = useGlobal();
    const router = useRouter();

    const getStatusInfo = (status: string) => {
        switch (status) {
            case 'ready': return { label: 'Готов к выдаче', color: 'text-green-400 bg-green-400/10 border-green-400/20' };
            case 'processing': return { label: 'Печатается', color: 'text-amber-400 bg-amber-400/10 border-amber-400/20' };
            case 'pending': return { label: 'Заказ принят', color: 'text-blue-400 bg-blue-400/10 border-blue-400/20' };
            case 'completed': return { label: 'Выдан', color: 'text-white/20 bg-white/5 border-white/10' };
            default: return { label: status, color: 'text-gray-400 bg-white/5 border-white/10' };
        }
    };

    return (
        <div className="min-h-screen p-6 pb-40 bg-black text-white safe-area-content">
            <header className="mb-10 mt-4">
                <h1 className="text-4xl font-black tracking-tight">Заказы</h1>
                <p className="text-white/40 text-sm mt-1">Отслеживайте статус печати ваших футболок</p>
            </header>

            <div className="space-y-6">
                {orders.length === 0 && (
                    <EmptyState
                        icon={LayoutCellsLarge}
                        title="Заказов пока нет"
                        description="Выберите модель в каталоге и создайте свою уникальную футболку"
                        actionLabel="В каталог"
                        onAction={() => router.push('/')}
                    />
                )}

                {orders.map((order, i) => {
                    const statusInfo = getStatusInfo(order.status);
                    const product = products.find(p => p.id === order.productId);

                    return (
                        <motion.div
                            key={order.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-[#1C1C1E] p-5 rounded-[2.5rem] border border-white/5 space-y-4"
                        >
                            <div className="flex gap-4">
                                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-white/5 relative flex-shrink-0">
                                    {product && <Image src={product.image} alt={order.productName} fill className="object-cover" />}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start">
                                        <h3 className="font-bold text-lg text-white truncate">{order.productName}</h3>
                                        <span className="font-black text-white">{order.price.toLocaleString()} ₽</span>
                                    </div>
                                    <p className="text-xs text-white/30 font-bold uppercase tracking-widest mt-0.5">№{order.id} • {order.date}</p>
                                    
                                    <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar">
                                        <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-white/60 whitespace-nowrap">
                                            {order.color}
                                        </span>
                                        <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-white/60 whitespace-nowrap">
                                            РАЗМЕР {order.size}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white/5 p-4 rounded-2xl">
                                <div className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-1">Слоган</div>
                                <p className="font-bold text-sm italic">«{order.slogan}»</p>
                            </div>

                            <div className="flex items-center justify-between pt-2">
                                <span className={`px-4 py-1.5 rounded-full text-xs font-black border flex items-center gap-2 ${statusInfo.color}`}>
                                    {order.status === 'ready' && <Box className="w-3.5 h-3.5" />}
                                    {order.status === 'processing' && <Clock className="animate-pulse w-3.5 h-3.5" />}
                                    {order.status === 'pending' && <Clock className="w-3.5 h-3.5" />}
                                    {order.status === 'completed' && <CircleCheck className="w-3.5 h-3.5" />}
                                    {statusInfo.label.toUpperCase()}
                                </span>
                                
                                {order.status === 'ready' && (
                                    <div className="text-[10px] font-bold text-[#FF6B00] animate-bounce">
                                        ЗАБЕРИТЕ НА СТАНЦИИ
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {orders.length > 0 && (
                <div className="mt-12 text-center">
                    <p className="text-white/20 text-[10px] font-bold uppercase tracking-[0.2em]">Мы пришлем уведомление, когда заказ будет готов</p>
                </div>
            )}
        </div>
    );
}

