"use client";

import { TrendingUp, TrendingDown } from "lucide-react";

export default function CurrencyRates() {
    return (
        <div className="flex gap-3 mb-6 overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-3 bg-[#F5F5F7] px-4 py-3 rounded-2xl min-w-max">
                <div className="w-8 h-8 rounded-full bg-[#B8F32E]/20 flex items-center justify-center text-xs font-bold">
                    $
                </div>
                <div>
                    <div className="text-[10px] text-black/50 font-bold">USD/RUB</div>
                    <div className="font-mono font-bold text-sm flex items-center gap-1">
                        92.45
                        <TrendingUp size={12} className="text-green-500" />
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-3 bg-[#F5F5F7] px-4 py-3 rounded-2xl min-w-max">
                <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-xs font-bold">
                    €
                </div>
                <div>
                    <div className="text-[10px] text-black/50 font-bold">EUR/RUB</div>
                    <div className="font-mono font-bold text-sm flex items-center gap-1">
                        101.20
                        <TrendingDown size={12} className="text-red-500" />
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-3 bg-[#F5F5F7] px-4 py-3 rounded-2xl min-w-max">
                <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center text-xs font-bold">
                    ₿
                </div>
                <div>
                    <div className="text-[10px] text-black/50 font-bold">BTC/USD</div>
                    <div className="font-mono font-bold text-sm flex items-center gap-1">
                        44,203
                        <TrendingUp size={12} className="text-green-500" />
                    </div>
                </div>
            </div>
        </div>
    );
}
