"use client";

import { motion } from "framer-motion";
import { Clock, CheckCircle2, AlertCircle, Inbox } from "lucide-react";
import { useGlobal } from "@/context/GlobalContext";
import { EmptyState } from "@/components/UIComponents";
import { useRouter } from "next/navigation";

export default function OrdersPage() {
    const { orders } = useGlobal();
    const router = useRouter();

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'active': return 'text-green-400 bg-green-400/10 border-green-400/20';
            case 'processing': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
            case 'pending': return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
            case 'rejected': return 'text-red-400 bg-red-400/10 border-red-400/20';
            default: return 'text-gray-400 bg-white/5 border-white/10';
        }
    };

    return (
        <div className="min-h-screen p-6 pb-24 bg-black text-white safe-area-content">
            <header className="mb-8 mt-2">
                <h1 className="text-2xl font-bold">Мои заказы</h1>
            </header>

            <div className="space-y-4">
                {orders.length === 0 && (
                    <EmptyState
                        icon={Inbox}
                        title="Пока нет заказов"
                        description="Выберите сервис и оформите первый заказ"
                        actionLabel="Перейти к сервисам"
                        onAction={() => router.push('/')}
                    />
                )}

                {orders.map((order, i) => (
                    <motion.div
                        key={order.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-[#1C1C1E] p-4 rounded-3xl border border-white/5"
                    >
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h3 className="font-bold text-white">{order.serviceName}</h3>
                                <span className="text-xs text-white/40">{order.id} • {order.date}</span>
                            </div>
                            <span className="font-bold text-sm text-white">{order.amount}</span>
                        </div>

                        <div className="mt-3 flex items-center gap-2">
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border flex items-center gap-1.5 ${getStatusColor(order.status)}`}>
                                {order.status === 'active' && <CheckCircle2 size={10} />}
                                {order.status === 'processing' && <Clock size={10} />}
                                {order.status === 'pending' && <Clock size={10} />}
                                {order.status === 'rejected' && <AlertCircle size={10} />}
                                {order.status === 'active' ? 'Активен' :
                                    order.status === 'processing' ? 'В обработке' :
                                        order.status === 'pending' ? 'Ожидает' :
                                            order.status === 'rejected' ? 'Отклонен' :
                                                order.status}
                            </span>
                        </div>

                        {/* Timeline Visualization */}
                        {order.status === 'processing' && (
                            <div className="mt-4 pt-4 border-t border-white/5">
                                <div className="flex justify-between text-[10px] text-white/30 uppercase tracking-widest mb-1">
                                    <span>Оплачен</span>
                                    <span>Обработка</span>
                                    <span>Активен</span>
                                </div>
                                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                    <div className="h-full w-2/3 bg-blue-500 rounded-full" />
                                </div>
                            </div>
                        )}
                    </motion.div>
                ))}
            </div>

            <div className="mt-8 text-center">
                <p className="text-white/30 text-xs">Заказы обрабатываются вручную нашими агентами.</p>
            </div>
        </div>
    );
}
