"use client";

import { ArrowUpRight, ArrowDownLeft, Plus } from "lucide-react";

export default function ActionButtons() {
    return (
        <div className="flex gap-4 mb-8">
            <button className="flex-1 bg-white border border-black/5 shadow-sm rounded-2xl py-4 flex items-center justify-center gap-2 font-medium active:scale-95 transition-transform">
                <div className="bg-black/5 p-1.5 rounded-full">
                    <ArrowUpRight size={16} />
                </div>
                Отправить
            </button>
            <button className="flex-1 bg-white border border-black/5 shadow-sm rounded-2xl py-4 flex items-center justify-center gap-2 font-medium active:scale-95 transition-transform">
                <div className="bg-black/5 p-1.5 rounded-full">
                    <ArrowDownLeft size={16} />
                </div>
                Получить
            </button>
        </div>
    );
}
