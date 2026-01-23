"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import SlideToPay from "./SlideToPay";

interface PaymentBottomSheetProps {
    isOpen: boolean;
    onClose: () => void;
    onPay: () => void;
    isLoading: boolean;
    serviceName: string;
    amount: string;
    fee: string;
    total: string;
    fromSource?: string;
}

export default function PaymentBottomSheet({
    isOpen,
    onClose,
    onPay,
    isLoading,
    serviceName,
    amount,
    fee,
    total,
    fromSource = "Main Card •••• 1234"
}: PaymentBottomSheetProps) {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50"
                    />

                    {/* Sheet */}
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 z-50 pb-safe"
                    >
                        {/* Header */}
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-lg font-bold">Подтверждение</h2>
                            <button
                                onClick={onClose}
                                className="w-8 h-8 rounded-full bg-[#F5F5F7] flex items-center justify-center text-black/50"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Details */}
                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between items-center p-4 bg-[#F5F5F7] rounded-2xl">
                                <div className="text-xs text-black/40 font-medium">Кому</div>
                                <div className="font-bold">{serviceName}</div>
                            </div>

                            <div className="flex justify-between items-center p-4 bg-[#F5F5F7] rounded-2xl">
                                <div className="text-xs text-black/40 font-medium">Откуда</div>
                                <div className="font-bold flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-[#B8F32E]" />
                                    {fromSource}
                                </div>
                            </div>

                            <div className="p-4 bg-[#F5F5F7] rounded-2xl space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-black/40">Сумма</span>
                                    <span className="font-mono">{amount}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-black/40">Комиссия</span>
                                    <span className="font-mono">{fee}</span>
                                </div>
                                <div className="h-px bg-black/5 my-2" />
                                <div className="flex justify-between font-bold text-lg">
                                    <span>Итого</span>
                                    <span>{total}</span>
                                </div>
                            </div>
                        </div>

                        {/* Slide To Pay */}
                        <SlideToPay
                            onConfirm={onPay}
                            isLoading={isLoading}
                            sliderClassName="bg-gradient-to-r from-violet-600 to-indigo-600 shadow-xl shadow-indigo-500/30"
                        />
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
