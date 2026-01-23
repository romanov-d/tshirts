"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRightIcon, ShoppingBagIcon } from "@heroicons/react/24/outline";
import { Service } from "@/lib/data";
import { useTelegram } from "@/hooks/useTelegram";
import Image from "next/image";

// Logo mapping for services - ONLY REAL LOGOS
const logoMap: Record<string, string> = {
    "creator-pack": "/Frame.png",
    // AI
    "chatgpt-plus": "/ChatGPT logo.png",
    "claude": "/Claude logo.png",
    "copilot": "/Copilot logo.png",
    "gemini": "/Gemini logo.png",
    "grok": "/Grok logo.png",
    "perplexity": "/Perplexity logo.png",
    // Design
    "adobe": "/Adobe/Glyph.png",
    "canva": "/Canva/Wordmark.png",
    "figma": "/Figma/Glyph.png",
    // Productivity
    "notion": "/Avo/Notion/Glyph.png",
    "clickup": "/ClickUp/Glyph.png",
    "asana": "/Asana/Framer/Glyph.png",
    // Communication & Dev
    "discord": "/Discord/Glyph.png",
    "supabase": "/Supabase/Glyph.png",
};

// Price mapping for services (monthly subscription)
const priceMap: Record<string, string> = {
    "creator-pack": "1,299 ₽",
    // AI
    "chatgpt-plus": "1,699 ₽",
    "claude": "1,699 ₽",
    "copilot": "849 ₽",
    "gemini": "1,499 ₽",
    "grok": "1,399 ₽",
    "perplexity": "1,399 ₽",
    // Design
    "adobe": "2,499 ₽",
    "canva": "899 ₽",
    "figma": "1,099 ₽",
    // Productivity
    "notion": "599 ₽",
    "clickup": "699 ₽",
    "asana": "799 ₽",
    // Communication & Dev
    "discord": "349 ₽",
    "supabase": "1,699 ₽",
};

export default function ServiceCard({ service }: { service: Service }) {
    const { hapticFeedback } = useTelegram();
    const isSoldOut = service.tags?.includes("SOLD OUT");
    const monthlyPrice = priceMap[service.id] || "499 ₽";
    const logoSrc = logoMap[service.id] || "/logo.png";

    return (
        <Link href={isSoldOut ? "#" : `/service/${service.id}`} onClick={(e) => isSoldOut ? e.preventDefault() : hapticFeedback("light")}>
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ scale: isSoldOut ? 1 : 1.01 }}
                whileTap={{ scale: isSoldOut ? 1 : 0.99 }}
                className={`bg-[#1C1C1E] p-4 rounded-3xl flex items-center gap-4 relative group ${service.isBundle ? 'bg-gradient-to-r from-[#1C1C1E] to-[#2C2C2E]' : ''
                    } ${isSoldOut ? 'opacity-50 grayscale cursor-not-allowed' : ''}`}
            >
                {/* Logo */}
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center flex-shrink-0 p-2">
                    <Image
                        src={logoSrc}
                        alt={service.name}
                        width={48}
                        height={48}
                        className="object-contain"
                    />
                </div>

                {/* Service Info */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                        <h3 className="font-bold text-base text-white truncate">{service.name}</h3>
                        {service.tags && service.tags.map(tag => (
                            <span key={tag} className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-[#FF6B00]/20 text-[#FF6B00]">
                                {tag}
                            </span>
                        ))}
                    </div>
                    <p className="text-xs text-white/50 line-clamp-1 mb-1.5">{service.description}</p>
                    {service.ordersCount && (
                        <div className="flex items-center gap-1.5 text-[10px] text-white/40 font-medium">
                            <ShoppingBagIcon className="w-3 h-3" strokeWidth={2.5} />
                            <span>{service.ordersCount.toLocaleString()} заказов</span>
                        </div>
                    )}
                </div>

                {/* Price and Arrow */}
                <div className="flex items-center gap-3 flex-shrink-0">
                    <div className="text-right">
                        <div className="text-xs text-white/40 leading-none mb-1">за месяц</div>
                        <div className="font-bold text-white">{monthlyPrice}</div>
                    </div>
                    <ChevronRightIcon className="w-5 h-5 text-white/30 group-hover:text-white/60 transition-colors" strokeWidth={2.5} />
                </div>
            </motion.div>
        </Link>
    );
}
