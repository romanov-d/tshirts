"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function CreatorPackBanner() {
    const router = useRouter();

    const logos = [
        "/Frame.png", // Midjourney
        "/ChatGPT logo.png", // ChatGPT
        "/Adobe/Glyph.png" // Adobe
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative w-full rounded-[32px] overflow-hidden mb-8 cursor-pointer group h-40"
            onClick={() => router.push('/service/creator-pack')}
        >
            {/* Background Image */}
            <Image
                src="/creator-banner-bg-v2.png"
                alt="Creator Pack Background"
                fill
                className="object-cover"
            />

            {/* Content Container */}
            <div className="relative z-10 p-6 h-full flex flex-col justify-between">

                {/* Text */}
                <div className="ml-1 mt-1">
                    <h2 className="text-2xl font-bold text-white mb-1 leading-none">Пак Креатора</h2>
                    <p className="text-sm text-white/70 font-medium">
                        Всё необходимое в одной подписке
                    </p>
                </div>

                {/* Logos Row - Below Text */}
                <div className="flex items-center -space-x-3 ml-1 mb-1">
                    {logos.map((src, i) => (
                        <div
                            key={i}
                            className="w-10 h-10 rounded-xl bg-white flex items-center justify-center p-2 shadow-lg ring-2 ring-black/10 z-10 first:z-30 last:z-10 nth-child(2):z-20"
                            style={{ zIndex: 10 - i }}
                        >
                            <Image
                                src={src}
                                alt="Logo"
                                width={24}
                                height={24}
                                className="object-contain"
                            />
                        </div>
                    ))}
                    <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-xs font-bold text-white shadow-lg ring-1 ring-white/20 z-0 pl-2">
                        +5
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
