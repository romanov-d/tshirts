"use client";

import { useState, useEffect } from "react";
import { useTelegram } from "@/hooks/useTelegram";

export default function HomeHeader() {
    const { user } = useTelegram();
    const [usdRate, setUsdRate] = useState({ buy: 0, sell: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch real USD/RUB rate
        const fetchRate = async () => {
            try {
                const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
                const data = await response.json();
                const rubRate = data.rates.RUB;

                // Simulate buy/sell spread (typically 1-2% difference)
                const buy = rubRate;
                const sell = rubRate * 1.015; // 1.5% spread

                setUsdRate({
                    buy: Math.round(buy * 100) / 100,
                    sell: Math.round(sell * 100) / 100
                });
                setLoading(false);
            } catch (error) {
                console.error('Failed to fetch USD rate:', error);
                // Fallback to approximate values
                setUsdRate({ buy: 95.50, sell: 96.94 });
                setLoading(false);
            }
        };

        fetchRate();

        // Auto-refresh every 5 minutes
        const interval = setInterval(fetchRate, 5 * 60 * 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <header className="flex justify-between items-center mb-8 pt-4 px-1">
            {/* Left: Currency Rate Widget */}
            <div className="bg-[#1C1C1E] rounded-[24px] pl-2.5 pr-4 py-2.5 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#2C2C2E] flex items-center justify-center text-white/50">
                    <span className="font-bold text-sm">$</span>
                </div>
                <div className="flex flex-col justify-center">
                    <div className="text-[9px] text-white/40 font-medium uppercase leading-none mb-1">
                        Курс доллара
                    </div>
                    <div className="text-white font-bold text-sm leading-none flex items-baseline gap-1">
                        {loading ? (
                            <span className="text-white/60">Загрузка...</span>
                        ) : (
                            <>
                                {usdRate.buy.toFixed(2)}
                                <span className="text-white/30 font-normal">/</span>
                                <span className="text-white/60">{usdRate.sell.toFixed(2)}</span>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Right: User Info + Profile Photo */}
            <div className="flex items-center gap-3">
                {/* User Name and Username */}
                <div className="text-right">
                    <div className="text-sm font-bold text-white leading-tight">
                        {user?.first_name || "Guest"}
                    </div>
                    <div className="text-xs text-white/50">
                        @{user?.username || "guest"}
                    </div>
                </div>

                {/* Profile Photo with Gradient Border */}
                <div className="relative p-[2px] rounded-[20px] bg-gradient-to-br from-[#FF6B00] via-[#404040] to-[#202020]">
                    <div className="w-12 h-12 rounded-[18px] bg-gray-800 overflow-hidden border-[3px] border-black flex items-center justify-center">
                        {user?.photo_url ? (
                            <img
                                src={user.photo_url}
                                alt="Profile"
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <span className="text-xl font-bold text-white">
                                {user?.first_name?.charAt(0) || "?"}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
