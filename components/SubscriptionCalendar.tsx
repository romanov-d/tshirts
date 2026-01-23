"use client";

import { motion } from "framer-motion";

const upcomingCharges = [
    { id: 1, name: "Netflix", date: "25 Янв", amount: "$15.00", icon: "N", color: "bg-red-500" },
    { id: 2, name: "Spotify", date: "28 Янв", amount: "$10.00", icon: "S", color: "bg-green-500" },
    { id: 3, name: "ChatGPT", date: "02 Фев", amount: "$20.00", icon: "AI", color: "bg-black" },
    { id: 4, name: "Notion", date: "10 Фев", amount: "$8.00", icon: "N", color: "bg-gray-800" },
];

export default function SubscriptionCalendar() {
    return (
        <div className="mb-6">
            <div className="flex justify-between items-center mb-3 px-2">
                <h3 className="font-bold text-base text-white tracking-tight">Календарь списаний</h3>
                <button className="text-xs text-blue-500 font-medium">Все</button>
            </div>

            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                {upcomingCharges.map((charge, i) => (
                    <motion.div
                        key={charge.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="min-w-[140px] bg-[#1C1C1E] p-4 rounded-2xl flex flex-col gap-3"
                    >
                        <div className="flex justify-between items-start">
                            <div className={`w-8 h-8 rounded-full ${charge.color} text-white flex items-center justify-center font-bold text-xs`}>
                                {charge.icon}
                            </div>
                            <span className="text-[10px] font-bold bg-white/10 px-2 py-1 rounded text-white/50">{charge.date}</span>
                        </div>
                        <div>
                            <div className="font-bold text-sm text-white">{charge.name}</div>
                            <div className="text-xs text-white/40 font-mono mt-0.5">{charge.amount}</div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
