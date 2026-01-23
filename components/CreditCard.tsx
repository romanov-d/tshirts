"use client";

import { motion } from "framer-motion";

type CardVariant = "green" | "black" | "white";

interface CreditCardProps {
    variant?: CardVariant;
    balance: string;
    holder: string;
    number: string;
    className?: string;
}

export default function CreditCard({ variant = "green", balance, holder, number, className = "" }: CreditCardProps) {
    const bgClass = {
        green: "bg-[#B8F32E] text-black",
        black: "bg-black text-white",
        white: "bg-[#F5F5F7] text-black border-none"
    }[variant];

    const logoColor = variant === "black" ? "text-white" : "text-black";
    const mastercardOpacity = variant === "black" ? "opacity-100" : "opacity-80";

    return (
        <div className={`relative w-full aspect-[1.586] rounded-3xl p-6 flex flex-col justify-between overflow-hidden ${bgClass} ${className}`}>
            {/* Watermark / Decoration */}
            <div className="absolute -bottom-12 -right-12 text-[120px] font-bold opacity-5 pointer-events-none select-none tracking-tighter leading-none">
                Atoms
            </div>

            {/* Top Row */}
            <div className="flex justify-between items-start z-10">
                <div>
                    <p className="text-xs font-medium opacity-60 mb-1">{holder}</p>
                    <p className="text-2xl font-bold tracking-tight">{balance}</p>
                </div>
                <div className={`font-bold italic text-lg ${logoColor}`}>VISA</div>
            </div>

            {/* Bottom Row */}
            <div className="flex justify-between items-end z-10">
                <div className="font-mono text-lg tracking-widest opacity-80">
                    •••• {number}
                </div>
                {variant === 'green' && (
                    <div className="bg-black text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-white" /> Main card
                    </div>
                )}
            </div>
        </div>
    );
}
