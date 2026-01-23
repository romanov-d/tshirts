"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
    CreditCardIcon,
    BellIcon,
    GlobeAltIcon,
    QuestionMarkCircleIcon,
    InformationCircleIcon,
    ChevronRightIcon
} from "@heroicons/react/24/outline";
import { useTelegram } from "@/hooks/useTelegram";

export default function ProfilePage() {
    const { user } = useTelegram();
    const username = user?.username || "Guest";
    const [activeModal, setActiveModal] = useState<string | null>(null);

    const menuItems = [
        {
            id: "payment",
            label: "Способы оплаты",
            icon: CreditCardIcon,
            content: (
                <div className="space-y-4">
                    <h3 className="font-bold text-lg">Способы оплаты</h3>
                    <div className="bg-[#1C1C1E] p-4 rounded-2xl">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-12 h-8 bg-[#1D1346] rounded flex items-center justify-center">
                                <span className="text-xs font-bold text-white">СБП</span>
                            </div>
                            <div>
                                <div className="font-medium text-sm">Система быстрых платежей</div>
                                <div className="text-xs text-white/50">Основной способ</div>
                            </div>
                        </div>
                        <p className="text-sm text-white/60">
                            Все платежи проходят через защищенную систему СБП. Комиссия 0%.
                        </p>
                    </div>
                </div>
            )
        },
        {
            id: "language",
            label: "Язык",
            icon: GlobeAltIcon,
            value: "Русский",
            content: (
                <div className="space-y-4">
                    <h3 className="font-bold text-lg">Выбор языка</h3>
                    {["Русский", "English", "Українська"].map((lang) => (
                        <button
                            key={lang}
                            className="w-full p-4 bg-[#1C1C1E] rounded-2xl text-left hover:bg-white/5 transition-colors"
                        >
                            <div className="font-medium">{lang}</div>
                        </button>
                    ))}
                </div>
            )
        },
        {
            id: "notifications",
            label: "Уведомления",
            icon: BellIcon,
            content: (
                <div className="space-y-4">
                    <h3 className="font-bold text-lg">Настройки уведомлений</h3>
                    {[
                        { title: "Статус заказа", desc: "Уведомления об изменении статуса" },
                        { title: "Акции и скидки", desc: "Специальные предложения" },
                        { title: "Новые сервисы", desc: "Информация о новинках" }
                    ].map((item, i) => (
                        <div key={i} className="bg-[#1C1C1E] p-4 rounded-2xl flex items-center justify-between">
                            <div>
                                <div className="font-medium text-sm">{item.title}</div>
                                <div className="text-xs text-white/50">{item.desc}</div>
                            </div>
                            <div className="w-12 h-6 bg-[#FF6B00] rounded-full relative">
                                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                            </div>
                        </div>
                    ))}
                </div>
            )
        },
        {
            id: "support",
            label: "Поддержка",
            icon: QuestionMarkCircleIcon,
            content: (
                <div className="space-y-4">
                    <h3 className="font-bold text-lg">Служба поддержки</h3>
                    <div className="bg-[#1C1C1E] p-4 rounded-2xl space-y-3">
                        <div>
                            <div className="text-xs text-white/50 mb-1">Telegram</div>
                            <div className="font-medium">@atoms_support</div>
                        </div>
                        <div>
                            <div className="text-xs text-white/50 mb-1">Время работы</div>
                            <div className="font-medium">Ежедневно, 9:00 - 21:00 МСК</div>
                        </div>
                        <div>
                            <div className="text-xs text-white/50 mb-1">Среднее время ответа</div>
                            <div className="font-medium">15 минут</div>
                        </div>
                    </div>
                </div>
            )
        },
        {
            id: "about",
            label: "О приложении",
            icon: InformationCircleIcon,
            content: (
                <div className="space-y-4">
                    <h3 className="font-bold text-lg">О приложении</h3>
                    <div className="bg-[#1C1C1E] p-4 rounded-2xl space-y-3">
                        <div>
                            <div className="text-xs text-white/50 mb-1">Версия</div>
                            <div className="font-medium">1.0.0</div>
                        </div>
                        <div>
                            <div className="text-xs text-white/50 mb-1">Разработчик</div>
                            <div className="font-medium">Atoms Team</div>
                        </div>
                        <div className="pt-3 border-t border-white/5">
                            <p className="text-sm text-white/60">
                                Atoms Pay - сервис подписок на популярные платформы.
                                Быстро, безопасно, выгодно.
                            </p>
                        </div>
                    </div>
                </div>
            )
        },
    ];

    return (
        <div className="min-h-screen bg-black text-white pb-32 pt-4 overflow-x-hidden">
            {/* Header - Centered */}
            <div className="flex flex-col items-center mb-6 mt-2">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#FF6B00] via-[#404040] to-[#202020] p-[2px] mb-4">
                    {user?.photo_url ? (
                        <div className="w-full h-full rounded-full overflow-hidden relative">
                            {/* Use img tag for external URLs to avoid some Next.js optimization issues with dynamic URLs, or configure Image properly */}
                            <img
                                src={user.photo_url}
                                alt={username}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    ) : (
                        <div className="w-full h-full rounded-full bg-black flex items-center justify-center text-3xl font-bold">
                            {username.charAt(0).toUpperCase()}
                        </div>
                    )}
                </div>
                <h1 className="text-2xl font-bold">@{username}</h1>
                <p className="text-sm text-white/50">Участник с 2024</p>
            </div>

            {/* Settings Menu - Single Block */}
            <div className="space-y-3">
                <h2 className="text-sm font-bold text-white/50 uppercase tracking-wider mb-4">Настройки</h2>

                <div className="bg-[#1C1C1E] rounded-3xl overflow-hidden divide-y divide-white/5">
                    {menuItems.map((item, i) => (
                        <motion.button
                            key={item.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            onClick={() => setActiveModal(item.id)}
                            className="w-full p-4 flex justify-between items-center hover:bg-white/5 transition-colors group"
                        >
                            <div className="flex items-center gap-3">
                                <item.icon className="w-[22px] h-[22px] text-white/40" strokeWidth={2.5} />
                                <span className="font-bold text-sm">{item.label}</span>
                            </div>
                            <div className="flex items-center gap-2 text-white/40 group-hover:text-white transition-colors">
                                {item.value && <span className="text-xs">{item.value}</span>}
                                <ChevronRightIcon className="w-5 h-5" strokeWidth={2.5} />
                            </div>
                        </motion.button>
                    ))}
                </div>
            </div>

            {/* Modal */}
            {activeModal && (
                <div
                    className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end"
                    onClick={() => setActiveModal(null)}
                >
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ type: "spring", damping: 25 }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full bg-[#1C1C1E] rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto"
                    >
                        {menuItems.find(item => item.id === activeModal)?.content}
                        <button
                            onClick={() => setActiveModal(null)}
                            className="w-full mt-6 bg-white/10 text-white py-4 rounded-2xl font-bold hover:bg-white/20 transition-colors"
                        >
                            Закрыть
                        </button>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
