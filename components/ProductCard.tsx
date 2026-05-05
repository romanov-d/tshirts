"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "@gravity-ui/icons";
import { Product } from "@/lib/data";
import { useTelegram } from "@/hooks/useTelegram";
import Image from "next/image";

export default function ProductCard({ product }: { product: Product }) {
    const { hapticFeedback } = useTelegram();

    return (
        <Link href={`/product/${product.id}`} onClick={() => hapticFeedback("light")}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="bg-[#1C1C1E] p-3 rounded-[2.5rem] flex items-center gap-4 relative group overflow-hidden border border-white/5"
            >
                {/* Image Container */}
                <div className="w-24 h-24 rounded-3xl overflow-hidden flex-shrink-0 bg-white/5 relative">
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                    />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0 py-1">
                    <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-lg text-white truncate">{product.name}</h3>
                        {product.isOversize && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-black">
                                OVERSIZE
                            </span>
                        )}
                    </div>
                    <p className="text-xs text-white/50 line-clamp-2 leading-relaxed pr-2">
                        {product.description}
                    </p>
                </div>

                {/* Price and Action */}
                <div className="flex flex-col items-end gap-2 pr-2">
                    <div className="bg-white/10 p-2 rounded-full">
                        <ChevronRight className="w-5 h-5 text-white/80 group-hover:text-white transition-colors" />
                    </div>
                    <div className="font-black text-white text-right">
                        {product.price.toLocaleString()} ₽
                    </div>
                </div>
            </motion.div>
        </Link>
    );
}
