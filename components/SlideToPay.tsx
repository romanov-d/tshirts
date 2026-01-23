"use client";

import { motion, useMotionValue, useTransform, useAnimation } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { useState, useEffect } from "react";

interface SlideToPayProps {
    onConfirm: () => void;
    isLoading?: boolean;
    className?: string;
    sliderClassName?: string;
}

export default function SlideToPay({ onConfirm, isLoading = false, className = "", sliderClassName = "bg-black" }: SlideToPayProps) {
    const x = useMotionValue(0);
    const controls = useAnimation();
    const [confirmed, setConfirmed] = useState(false);

    // Width of the container (approx) - padding
    const containerWidth = 300;
    const dragConstraints = { left: 0, right: containerWidth - 56 };

    const handleDragEnd = async () => {
        const currentX = x.get();
        if (currentX > containerWidth - 100) {
            // Success
            setConfirmed(true);
            controls.start({ x: containerWidth - 56 });
            onConfirm();
        } else {
            // Reset
            controls.start({ x: 0 });
        }
    };

    const backgroundOpacity = useTransform(x, [0, containerWidth - 56], [1, 0]);

    if (isLoading) {
        return (
            <div className={`w-full h-14 rounded-full flex items-center justify-center ${sliderClassName}`}>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <div className={`relative h-14 bg-[#F2F2F7] rounded-full p-1 overflow-hidden select-none ${className}`}>
            {/* Text Label */}
            <motion.div
                style={{ opacity: backgroundOpacity }}
                className="absolute inset-0 flex items-center justify-center text-sm font-bold text-black/30 pointer-events-none"
            >
                Сдвиньте для оплаты
            </motion.div>

            {/* Slider Button */}
            <motion.div
                drag="x"
                dragConstraints={dragConstraints}
                dragElastic={0.1}
                dragMomentum={false}
                onDragEnd={handleDragEnd}
                animate={controls}
                style={{ x }}
                className={`w-12 h-12 rounded-full flex items-center justify-center cursor-grab active:cursor-grabbing relative z-10 shadow-md ${sliderClassName}`}
            >
                {confirmed ? <Check size={20} className="text-white" /> : <ArrowRight size={20} className="text-white" />}
            </motion.div>
        </div>
    );
}
