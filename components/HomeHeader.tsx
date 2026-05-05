"use client";

import { useTelegram } from "@/hooks/useTelegram";

export default function HomeHeader() {
    const { user } = useTelegram();

    return (
        <header className="flex justify-between items-center mb-8 pt-4 px-1">
            {/* Left: Brand Title */}
            <div className="flex flex-col">
                <h1 className="text-2xl font-black text-white leading-none tracking-tight">STATION</h1>
                <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#FF6B00] animate-pulse" />
                    <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Print & Style</span>
                </div>
            </div>

            {/* Right: User Info + Profile Photo */}
            <div className="flex items-center gap-3">
                <div className="text-right">
                    <div className="text-sm font-bold text-white leading-tight">
                        {user?.first_name || "Guest"}
                    </div>
                    <div className="text-xs text-white/50">
                        @{user?.username || "guest"}
                    </div>
                </div>

                <div className="relative p-[2px] rounded-[20px] bg-gradient-to-br from-[#FF6B00] via-[#404040] to-[#202020]">
                    <div className="w-11 h-11 rounded-[18px] bg-gray-800 overflow-hidden border-[3px] border-black flex items-center justify-center">
                        {user?.photo_url ? (
                            <img
                                src={user.photo_url}
                                alt="Profile"
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <span className="text-lg font-bold text-white">
                                {user?.first_name?.charAt(0) || "?"}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}

