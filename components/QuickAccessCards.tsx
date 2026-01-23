"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Service } from "@/lib/data";
import { useTelegram } from "@/hooks/useTelegram";
import Image from "next/image";
import { ShoppingBag } from "@gravity-ui/icons";

const logoMap: Record<string, string> = {
    "chatgpt-plus": "/ChatGPT logo.png",
    "claude": "/Claude logo.png",
};

const priceMap: Record<string, string> = {
    "chatgpt-plus": "1,699 ₽",
    "claude": "1,699 ₽",
};

export default function QuickAccessCards({ services }: { services: Service[] }) {
    const { hapticFeedback } = useTelegram();

    // Filter for ChatGPT and Claude
    const featuredServices = services.filter(s =>
        s.id === "chatgpt-plus" || s.id === "claude"
    );

    return (
        <div className="grid grid-cols-2 gap-3 mb-6">
            {featuredServices.map((service, index) => {
                const logoSrc = logoMap[service.id];
                const price = priceMap[service.id];

                return (
                    <Link
                        key={service.id}
                        href={`/service/${service.id}`}
                        onClick={() => hapticFeedback("light")}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="bg-white p-4 rounded-3xl aspect-square flex flex-col justify-between relative overflow-hidden group"
                        >
                            {/* Content */}
                            <div className="relative z-10">
                                {/* Logo */}
                                <div className="w-12 h-12 rounded-2xl bg-black/5 flex items-center justify-center p-2 mb-2">
                                    <Image
                                        src={logoSrc}
                                        alt={service.name}
                                        width={48}
                                        height={48}
                                        className="object-contain"
                                    />
                                </div>

                                {/* Name */}
                                <h3 className="font-bold text-sm text-black mb-1 leading-tight">
                                    {service.name}
                                </h3>

                                {/* Tags */}
                                {service.tags && service.tags.map(tag => (
                                    <span key={tag} className="inline-block text-[8px] font-bold px-1.5 py-0.5 rounded-full bg-[#FF6B00]/20 text-[#FF6B00]">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* Bottom section */}
                            <div className="relative z-10">
                                {/* Orders count & Period context */}
                                <div className="space-y-0.5">
                                    {service.ordersCount && (
                                        <div className="flex items-center gap-1.5 text-xs text-black/50 font-medium">
                                            <ShoppingBag className="w-3.5 h-3.5" />
                                            <span>{service.ordersCount} заказов за месяц</span>
                                        </div>
                                    )}

                                    {/* Price */}
                                    <div className="flex items-baseline justify-between">
                                        <span className="text-xs text-black/40">Цена</span>
                                        <span className="text-base font-bold text-black">{price}</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </Link>
                );
            })}
        </div>
    );
}
