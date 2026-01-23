"use client";

import { GrainGradient, grainGradientPresets } from '@paper-design/shaders-react';
import { useRouter } from 'next/navigation';

export default function AtomsBanner() {
    const router = useRouter();

    // Custom colors for grain gradient (gray/orange/black theme)
    const customGradient = {
        ...grainGradientPresets[0],
        colors: ['#202020', '#FF6B00', '#000000', '#404040', '#FF8A50']
    };

    return (
        <div
            onClick={() => router.push('/cards')}
            className="relative w-full h-40 rounded-[32px] overflow-visible p-6 mb-4 mt-8 z-0 cursor-pointer group/banner"
        >
            {/* Grain Gradient Background */}
            <div className="absolute inset-0 rounded-[32px] overflow-hidden bg-black">
                <GrainGradient
                    {...customGradient}
                    style={{ position: "absolute", inset: 0 }}
                />
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-center text-black pb-0">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-white mix-blend-overlay">Atoms card</h2>
                    <p className="text-sm font-bold text-white/70 mt-1 max-w-[50%] leading-tight relative z-10">
                        Откройте карту для оплаты за границей
                    </p>
                </div>
            </div>

            {/* Floating Glass Card Visual - Rotated Left Up */}
            <div className="absolute -top-3 -right-4 w-44 h-28 bg-black/40 backdrop-blur-xl rounded-2xl p-4 flex flex-col justify-between shadow-2xl rotate-[6deg] z-20 overflow-hidden group border border-white/20">
                {/* Glossy reflection effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-50 pointer-events-none" />

                {/* Background "Atoms" Text - Scaled for banner */}
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                    <div className="text-[60px] font-black text-white/5 select-none">
                        Atoms
                    </div>
                </div>

                {/* Top Row: Logo (Left) & "Atoms" (Right) */}
                <div className="flex justify-between items-start relative z-10">
                    <img src="/logo.png" alt="Atoms" className="w-3 h-3 object-contain" />
                    <span className="text-[10px] font-bold text-white/90 tracking-wide">Atoms</span>
                </div>

                {/* Bottom Row: Full Numbers - Medium readable size */}
                <div className="relative z-10 mt-auto pt-1 text-center w-full">
                    <div className="text-white/90 text-[10px] font-mono tracking-widest overflow-hidden whitespace-nowrap">
                        5300 0000 0000 0000
                    </div>
                </div>
            </div>
        </div>
    );
}
