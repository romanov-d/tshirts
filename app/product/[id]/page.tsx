"use client";

import { useState, useMemo, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { products, slogans } from "@/lib/data";
import { useGlobal } from "@/context/GlobalContext";
import { useTelegram } from "@/hooks/useTelegram";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, Check, Xmark } from "@gravity-ui/icons";
import Image from "next/image";

export default function ProductPage() {
    const { id } = useParams();
    const router = useRouter();
    const { addOrder } = useGlobal();
    const { hapticFeedback } = useTelegram();


    const product = useMemo(() => {
        const found = products.find(p => p.id === id);
        console.log("Looking for product:", id, "Found:", found);
        return found;
    }, [id]);

    const [selectedColor, setSelectedColor] = useState("");
    const [selectedSize, setSelectedSize] = useState("");
    const [selectedSlogan, setSelectedSlogan] = useState("");
    const [showSizeChart, setShowSizeChart] = useState(false);
    const [step, setStep] = useState(1); // 1: Color, 2: Size, 3: Slogan, 4: Summary, 5: Payment

    // Set initial color when product is found
    useEffect(() => {
        if (product && !selectedColor) {
            setSelectedColor(product.colors[0]);
        }
    }, [product, selectedColor]);

    if (!product) {
        return (
            <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-10 text-center">
                <h1 className="text-2xl font-bold mb-4">Товар не найден</h1>
                <p className="text-white/50 mb-8">К сожалению, мы не смогли найти этот товар в каталоге.</p>
                <button 
                    onClick={() => router.push("/")}
                    className="bg-white text-black px-8 py-3 rounded-xl font-bold"
                >
                    Вернуться в каталог
                </button>
            </div>
        );
    }

    const handleNext = () => {
        hapticFeedback("medium");
        if (step === 1) {
            setShowSizeChart(true);
        } else if (step === 2) {
            setStep(3);
        } else if (step === 3) {
            setStep(4);
        }
    };

    const handleBack = () => {
        hapticFeedback("light");
        if (step === 1) {
            router.push("/");
        } else {
            setStep(step - 1);
        }
    };

    const handleConfirmSizeChart = () => {
        hapticFeedback("heavy");
        setShowSizeChart(false);
        setStep(2);
    };

    const handlePlaceOrder = () => {
        hapticFeedback("heavy");
        setStep(5); // Show fake payment
    };

    const handleFakePaymentComplete = () => {
        hapticFeedback("heavy");
        addOrder(product.id, selectedColor, selectedSize, selectedSlogan);
        router.push("/orders");
    };

    return (
        <div className="min-h-screen bg-black text-white font-sans pb-10">
            {/* Header */}
            <div className="fixed top-0 left-0 right-0 z-40 px-4 pt-6 pb-4 bg-gradient-to-b from-black to-transparent flex items-center justify-between">
                <button 
                    onClick={handleBack}
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md"
                >
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <div className="text-sm font-bold uppercase tracking-widest text-white/40">
                    Шаг {step} из 4
                </div>
                <div className="w-10" />
            </div>

            {/* Content */}
            <div className="pt-24 px-4">
                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-8"
                        >
                            <div className="relative w-full aspect-square rounded-[3rem] overflow-hidden bg-white/5 border border-white/5">
                                <Image src={product.image} alt={product.name} fill className="object-cover" />
                            </div>
                            
                            <div className="space-y-4">
                                <div>
                                    <h1 className="text-3xl font-black">{product.name}</h1>
                                    <p className="text-white/50 text-sm mt-1">{product.description}</p>
                                </div>

                                <div className="space-y-3">
                                    <h3 className="text-xs font-bold uppercase tracking-widest text-white/40">Выберите цвет</h3>
                                    <div className="flex gap-3">
                                        {product.colors.map(color => (
                                            <button
                                                key={color}
                                                onClick={() => { setSelectedColor(color); hapticFeedback("light"); }}
                                                className={`px-6 py-3 rounded-2xl text-sm font-bold transition-all border ${
                                                    selectedColor === color 
                                                    ? "bg-white text-black border-white" 
                                                    : "bg-white/5 text-white/60 border-white/10"
                                                }`}
                                            >
                                                {color}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={handleNext}
                                className="w-full bg-[#FF6B00] py-5 rounded-[2rem] font-black text-lg shadow-[0_0_40px_rgba(255,107,0,0.3)]"
                            >
                                ВЫБРАТЬ РАЗМЕР
                            </button>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-8"
                        >
                            <div className="space-y-4">
                                <h1 className="text-3xl font-black">Размер</h1>
                                <p className="text-white/50 text-sm">Выберите подходящий размер для вашей футболки.</p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                {product.sizes.map(size => (
                                    <button
                                        key={size}
                                        onClick={() => { setSelectedSize(size); hapticFeedback("light"); }}
                                        className={`py-8 rounded-[2rem] text-2xl font-black transition-all border relative overflow-hidden ${
                                            selectedSize === size 
                                            ? "bg-white text-black border-white" 
                                            : "bg-white/5 text-white/60 border-white/10"
                                        }`}
                                    >
                                        {size}
                                        {selectedSize === size && (
                                            <div className="absolute top-4 right-4">
                                                <Check className="w-5 h-5" />
                                            </div>
                                        )}
                                    </button>
                                ))}
                            </div>

                            <button
                                onClick={handleNext}
                                disabled={!selectedSize}
                                className={`w-full py-5 rounded-[2rem] font-black text-lg transition-all ${
                                    selectedSize 
                                    ? "bg-[#FF6B00] text-white shadow-[0_0_40px_rgba(255,107,0,0.3)]" 
                                    : "bg-white/10 text-white/20"
                                }`}
                            >
                                ДАЛЕЕ
                            </button>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-8"
                        >
                            <div className="space-y-4">
                                <h1 className="text-3xl font-black">Слоган</h1>
                                <p className="text-white/50 text-sm">Выберите надпись, которую мы напечатаем на вашей футболке.</p>
                            </div>

                            <div className="flex flex-col gap-3">
                                {slogans.map(slogan => (
                                    <button
                                        key={slogan}
                                        onClick={() => { setSelectedSlogan(slogan); hapticFeedback("light"); }}
                                        className={`px-6 py-4 rounded-3xl text-left font-bold transition-all border flex items-center justify-between ${
                                            selectedSlogan === slogan 
                                            ? "bg-white text-black border-white" 
                                            : "bg-white/5 text-white/60 border-white/10"
                                        }`}
                                    >
                                        <span>{slogan}</span>
                                        {selectedSlogan === slogan && <Check className="w-5 h-5" />}
                                    </button>
                                ))}
                            </div>

                            <button
                                onClick={handleNext}
                                disabled={!selectedSlogan}
                                className={`w-full py-5 rounded-[2rem] font-black text-lg transition-all ${
                                    selectedSlogan 
                                    ? "bg-[#FF6B00] text-white shadow-[0_0_40px_rgba(255,107,0,0.3)]" 
                                    : "bg-white/10 text-white/20"
                                }`}
                            >
                                ПРОВЕРИТЬ ЗАКАЗ
                            </button>
                        </motion.div>
                    )}

                    {step === 4 && (
                        <motion.div
                            key="step4"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-8"
                        >
                            <div className="space-y-4">
                                <h1 className="text-3xl font-black">Ваш заказ</h1>
                                <p className="text-white/50 text-sm">Проверьте детали перед оплатой.</p>
                            </div>

                            <div className="bg-[#1C1C1E] rounded-[2.5rem] p-6 space-y-6 border border-white/5">
                                <div className="flex gap-4">
                                    <div className="w-20 h-20 rounded-2xl overflow-hidden bg-white/5 relative">
                                        <Image src={product.image} alt={product.name} fill className="object-cover" />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-black">{product.name}</h2>
                                        <p className="text-white/40 font-bold uppercase text-[10px] tracking-widest mt-1">{product.category}</p>
                                    </div>
                                </div>

                                <div className="space-y-4 pt-4 border-t border-white/5">
                                    <div className="flex justify-between items-center">
                                        <span className="text-white/40 text-sm">Цвет</span>
                                        <span className="font-bold">{selectedColor}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-white/40 text-sm">Размер</span>
                                        <span className="font-bold">{selectedSize}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-white/40 text-sm">Слоган</span>
                                        <span className="font-bold text-right max-w-[60%]">{selectedSlogan}</span>
                                    </div>
                                    <div className="flex justify-between items-center pt-4 border-t border-white/5">
                                        <span className="text-white/60 font-bold">Итого</span>
                                        <span className="text-2xl font-black text-[#FF6B00]">{product.price.toLocaleString()} ₽</span>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={handlePlaceOrder}
                                className="w-full bg-[#FF6B00] py-5 rounded-[2rem] font-black text-lg shadow-[0_0_40px_rgba(255,107,0,0.3)]"
                            >
                                ОПЛАТИТЬ
                            </button>
                        </motion.div>
                    )}

                    {step === 5 && (
                        <motion.div
                            key="step5"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="fixed inset-0 z-[100] bg-black p-6 flex flex-col items-center justify-center space-y-12"
                        >
                            <div className="text-center space-y-4">
                                <h1 className="text-4xl font-black">Оплата</h1>
                                <p className="text-white/50">Демонстрация платежной системы</p>
                            </div>

                            <div className="w-full max-w-xs space-y-4">
                                <button 
                                    onClick={handleFakePaymentComplete}
                                    className="w-full bg-white text-black py-5 rounded-[2rem] font-black text-lg flex items-center justify-center gap-3"
                                >
                                    <Image src="/sbp-logo.png" alt="SBP" width={40} height={20} />
                                    <span>СБП</span>
                                </button>
                                <button 
                                    onClick={handleFakePaymentComplete}
                                    className="w-full bg-[#1C1C1E] text-white py-5 rounded-[2rem] font-black text-lg border border-white/10"
                                >
                                    Картой (Эквайринг)
                                </button>
                            </div>

                            <button 
                                onClick={() => setStep(4)}
                                className="text-white/40 font-bold uppercase tracking-widest text-xs"
                            >
                                Отмена
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Size Chart Modal */}
            <AnimatePresence>
                {showSizeChart && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className="bg-[#1C1C1E] rounded-[3rem] p-8 w-full max-w-sm space-y-8 border border-white/10"
                        >
                            <div className="space-y-4 text-center">
                                <div className="w-20 h-20 bg-[#FF6B00]/20 rounded-full flex items-center justify-center mx-auto">
                                    <div className="w-10 h-10 border-2 border-[#FF6B00] rounded-lg flex items-center justify-center font-black text-[#FF6B00]">XL</div>
                                </div>
                                <h2 className="text-2xl font-black">Размерная сетка</h2>
                                {product.isOversize && (
                                    <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                                        <p className="text-sm text-white/80 leading-relaxed italic">
                                            «Оверсайз — модель рассчитана на увеличенную посадку, рекомендуем взять на размер меньше обычного».
                                        </p>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-3">
                                <div className="flex justify-between text-xs font-bold uppercase text-white/30 px-2">
                                    <span>Размер</span>
                                    <span>Ширина</span>
                                    <span>Длина</span>
                                </div>
                                <div className="space-y-1">
                                    {['S', 'M', 'L', 'XL', 'XXL'].map(s => (
                                        <div key={s} className="flex justify-between items-center bg-white/5 py-3 px-4 rounded-xl text-sm">
                                            <span className="font-black">{s}</span>
                                            <span className="text-white/60">5{Math.floor(Math.random()*9)} см</span>
                                            <span className="text-white/60">7{Math.floor(Math.random()*9)} см</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <button
                                onClick={handleConfirmSizeChart}
                                className="w-full bg-white text-black py-5 rounded-[2rem] font-black text-lg"
                            >
                                ПОНЯТНО, ВЫБРАТЬ РАЗМЕР
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
