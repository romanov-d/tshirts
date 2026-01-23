"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Check, Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function CardsPage() {
    const router = useRouter();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="min-h-screen bg-black text-white p-6 pb-32 safe-area-content"
        >
            <div className="space-y-6 max-w-md mx-auto">
                {/* Standard Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-[#1C1C1E] p-6 rounded-3xl"
                >
                    {/* Card Visual - Custom Gradient Background */}
                    <div className="relative p-6 rounded-2xl mb-5 overflow-hidden h-52">
                        {/* Background Image */}
                        <Image
                            src="/card-bg.png"
                            alt="Card Background"
                            fill
                            className="object-cover"
                        />

                        {/* Background "Atoms" Text */}
                        <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                            <div className="text-[120px] font-black text-white/10 select-none">
                                Atoms
                            </div>
                        </div>

                        <div className="relative z-10 h-full flex flex-col justify-between">
                            {/* Top Row: Logo and Card Type */}
                            <div className="flex justify-between items-start">
                                <Image
                                    src="/logo.png"
                                    alt="Atoms"
                                    width={32}
                                    height={32}
                                    className="object-contain brightness-0 invert opacity-90"
                                />
                                <div className="text-right">
                                    <div className="text-xs text-white/70 mb-1">Atoms Card</div>
                                    <div className="text-sm font-bold">Standard</div>
                                </div>
                            </div>

                            {/* Bottom Section: Card Details */}
                            <div className="space-y-3">
                                {/* Card Number - Embossed Effect */}
                                <div
                                    className="text-2xl font-mono tracking-wider text-white"
                                    style={{
                                        textShadow: '0 1px 0 rgba(0,0,0,0.3), 0 -1px 0 rgba(255,255,255,0.1)'
                                    }}
                                >
                                    5300 0000 0000 0000
                                </div>

                                {/* Holder Name and Expiry - Embossed Effect */}
                                <div className="flex justify-between items-end">
                                    <div>
                                        <div className="text-[9px] text-white/50 mb-0.5">CARD HOLDER</div>
                                        <div
                                            className="text-sm font-medium tracking-wide"
                                            style={{
                                                textShadow: '0 1px 0 rgba(0,0,0,0.3), 0 -1px 0 rgba(255,255,255,0.1)'
                                            }}
                                        >
                                            ALEXANDER IVANOV
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-[9px] text-white/50 mb-0.5">VALID THRU</div>
                                        <div
                                            className="text-sm font-medium"
                                            style={{
                                                textShadow: '0 1px 0 rgba(0,0,0,0.3), 0 -1px 0 rgba(255,255,255,0.1)'
                                            }}
                                        >
                                            12/28
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Card Info */}
                    <h3 className="text-xl font-bold mb-2">Стандартная карта</h3>
                    <p className="text-white/50 text-sm mb-5">
                        Основная карта для повседневных покупок и накопления кэшбэка
                    </p>

                    {/* Features */}
                    <div className="space-y-3 mb-6">
                        {[
                            { icon: Check, text: "Бесплатное обслуживание" },
                            { icon: Check, text: "До 5% кэшбэка на покупки" },
                            { icon: Check, text: "Мгновенный выпуск" },
                            { icon: Check, text: "Поддержка Apple Pay & Google Pay" }
                        ].map((feature, i) => (
                            <div key={i} className="flex items-center gap-3">
                                <div className="p-1 rounded-full bg-[#FF6B00]/20">
                                    <feature.icon size={14} className="text-[#FF6B00]" />
                                </div>
                                <span className="text-sm text-white/70">{feature.text}</span>
                            </div>
                        ))}
                    </div>

                    {/* Conditions */}
                    <div className="bg-black/30 p-4 rounded-2xl mb-5">
                        <div className="text-xs text-white/50 mb-2">Условия</div>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-white/70">Выпуск</span>
                                <span className="font-bold">Бесплатно</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-white/70">Обслуживание</span>
                                <span className="font-bold">0 ₽/мес</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-white/70">Кэшбэк</span>
                                <span className="font-bold text-[#FF6B00]">До 5%</span>
                            </div>
                        </div>
                    </div>

                    {/* CTA Button - Coming Soon */}
                    <button
                        disabled
                        className="w-full bg-white/20 text-white py-4 rounded-full font-bold opacity-50 cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        <Lock size={18} />
                        Скоро будет доступно
                    </button>
                </motion.div>
            </div>
        </motion.div>
    );
}
