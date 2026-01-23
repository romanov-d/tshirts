"use client";

import { GrainGradient, grainGradientPresets } from '@paper-design/shaders-react';
import Image from 'next/image';

export default function LogoGeneratorPage() {
    // Custom colors for grain gradient (gray/orange/black theme)
    const customGradient = {
        ...grainGradientPresets[0],
        colors: ['#202020', '#FF6B00', '#000000', '#404040', '#FF8A50']
    };

    return (
        <div className="min-h-screen w-full bg-black flex items-center justify-center p-10">
            {/* Logo Container - Square */}
            <div className="relative w-[500px] h-[500px] rounded-[60px] overflow-hidden shadow-2xl">
                {/* Background Animation */}
                <div className="absolute inset-0 z-0">
                    <GrainGradient
                        {...customGradient}
                        style={{ position: "absolute", inset: 0 }}
                    />
                </div>

                {/* Logo Center */}
                <div className="relative z-10 w-full h-full flex items-center justify-center">
                    <Image
                        src="/logo.png"
                        alt="Atoms Logo"
                        width={250}
                        height={250}
                        className="object-contain drop-shadow-2xl"
                        priority
                    />
                </div>
            </div>
        </div>
    );
}
