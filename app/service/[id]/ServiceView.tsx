"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Info, ShoppingBag, Check, Shield, ChevronDown, ChevronRight } from "lucide-react";
import Image from "next/image";
import { Service } from "@/lib/data";
import { useTelegram } from "@/hooks/useTelegram";
import { useGlobal } from "@/context/GlobalContext";
import Link from "next/link";

// Logo mapping
const logoMap: Record<string, string> = {
    "creator-pack": "/Frame.png",
    "chatgpt-plus": "/ChatGPT logo.png",
    "claude": "/Claude logo.png",
    "copilot": "/Copilot logo.png",
    "gemini": "/Gemini logo.png",
    "grok": "/Grok logo.png",
    "perplexity": "/Perplexity logo.png",
    "adobe": "/Adobe/Glyph.png",
    "canva": "/Canva/Wordmark.png",
    "figma": "/Figma/Glyph.png",
    "notion": "/Avo/Notion/Glyph.png",
    "clickup": "/ClickUp/Glyph.png",
    "asana": "/Asana/Framer/Glyph.png",
    "discord": "/Discord/Glyph.png",
    "supabase": "/Supabase/Glyph.png",
};

// Service details data
const serviceDetails: Record<string, {
    features: string[];
    faqs: { question: string; answer: string }[];
    relatedIds: string[];
}> = {
    "chatgpt-plus": {
        features: [
            "Доступ к GPT-4 Turbo с улучшенной скоростью",
            "Приоритетный доступ даже в часы пик",
            "Ранний доступ к новым функциям",
            "Расширенные возможности генерации изображений",
        ],
        faqs: [
            {
                question: "Как быстро активируется подписка?",
                answer: "Подписка активируется автоматически в течение 5-15 минут после оплаты."
            },
            {
                question: "Можно ли использовать на нескольких устройствах?",
                answer: "Да, вы можете использовать аккаунт на любых устройствах одновременно."
            },
            {
                question: "Что делать если подписка не активировалась?",
                answer: "Свяжитесь с поддержкой через бот, мы решим проблему в течение часа."
            }
        ],
        relatedIds: ["claude", "gemini", "copilot"]
    },
    "claude": {
        features: [
            "Расширенный контекст до 200K токенов",
            "Улучшенное понимание сложных задач",
            "Приоритетный доступ к Claude 3 Opus",
            "Безопасная обработка данных",
        ],
        faqs: [
            {
                question: "В чем отличие от ChatGPT?",
                answer: "Claude лучше справляется с длинными текстами и имеет больший контекст."
            },
            {
                question: "Есть ли API доступ?",
                answer: "Нет, это подписка на веб-версию Claude Pro."
            }
        ],
        relatedIds: ["chatgpt-plus", "perplexity"]
    },
    // Default for other services
    "default": {
        features: [
            "Полный доступ ко всем функциям",
            "Приоритетная поддержка",
            "Регулярные обновления",
            "Безопасное хранение данных",
        ],
        faqs: [
            {
                question: "Как активируется подписка?",
                answer: "После оплаты вы получите данные для входа в течение 15 минут."
            },
            {
                question: "Можно ли вернуть деньги?",
                answer: "Да, если подписка не активировалась в течение 24 часов."
            }
        ],
        relatedIds: []
    }
};

const periods = [
    { months: 1, label: "1 мес", discount: 0 },
    { months: 3, label: "3 мес", discount: 5 },
    { months: 6, label: "6 мес", discount: 10 },
    { months: 12, label: "12 мес", discount: 20 }
];

export default function ServiceView({ service }: { service: Service }) {
    const router = useRouter();
    const { hapticFeedback, user, webApp } = useTelegram();
    const { addOrder, services } = useGlobal();
    const logoSrc = logoMap[service.id] || "/logo.png";

    const [inputVal, setInputVal] = useState("");
    const [loading, setLoading] = useState(false);
    const [selectedPeriod, setSelectedPeriod] = useState(periods[0]);
    const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

    // Get service details
    const details = serviceDetails[service.id] || serviceDetails["default"];
    const relatedServices = services.filter(s => details.relatedIds.includes(s.id)).slice(0, 3);

    // Calculate prices
    const basePrice = 10.00;
    const discountedPrice = basePrice * (1 - selectedPeriod.discount / 100);
    const totalBeforeFee = discountedPrice * selectedPeriod.months;
    const fee = totalBeforeFee * 0.1;
    const total = totalBeforeFee + fee;
    const totalRub = Math.round(total * 101.6);

    const handlePay = async () => {
        if (!inputVal) {
            hapticFeedback("rigid");
            webApp?.showAlert("Пожалуйста, введите данные аккаунта");
            return;
        }

        hapticFeedback("heavy");
        setLoading(true);

        setTimeout(() => {
            addOrder(service.id, inputVal);
            setLoading(false);
            hapticFeedback("light");
            router.push("/orders");
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-black text-white p-4 relative safe-area-content">
            {/* Content */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md mx-auto space-y-6 pb-48"
            >
                {/* Service Header */}
                <div className="flex items-center gap-4 bg-[#1C1C1E] p-4 rounded-3xl">
                    <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center p-2.5 flex-shrink-0">
                        <Image
                            src={logoSrc}
                            alt={service.name}
                            width={56}
                            height={56}
                            className="object-contain"
                        />
                    </div>
                    <div className="flex-1">
                        <h1 className="text-xl font-bold">{service.name}</h1>
                        <p className="text-white/50 text-sm mb-2">{service.description}</p>
                        {service.ordersCount && (
                            <div className="flex items-center gap-1.5 text-xs text-white/40 font-medium">
                                <ShoppingBag size={12} strokeWidth={2} />
                                <span>{service.ordersCount} заказов выполнено</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* What's Included */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-[#1C1C1E] p-5 rounded-3xl space-y-4"
                >
                    <h3 className="font-bold text-base">Что входит в подписку</h3>
                    <ul className="space-y-3">
                        {details.features.map((feature, i) => (
                            <motion.li
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.15 + i * 0.05 }}
                                className="flex items-start gap-3"
                            >
                                <div className="p-1 rounded-full bg-[#FF6B00]/20 mt-0.5 flex-shrink-0">
                                    <Check size={12} className="text-[#FF6B00]" />
                                </div>
                                <span className="text-sm text-white/70">{feature}</span>
                            </motion.li>
                        ))}
                    </ul>
                </motion.div>

                {/* Period Selection */}
                <div className="space-y-3">
                    <label className="text-sm font-medium text-white/70 ml-1">Срок подписки</label>
                    <div className="grid grid-cols-4 gap-2">
                        {periods.map((period) => (
                            <button
                                key={period.months}
                                onClick={() => {
                                    setSelectedPeriod(period);
                                    hapticFeedback("light");
                                }}
                                className={`relative p-3 rounded-2xl text-center transition-all ${selectedPeriod.months === period.months
                                    ? "bg-white text-black"
                                    : "bg-transparent text-white/60 hover:bg-white/10 border border-white/10"
                                    }`}
                            >
                                {period.discount > 0 && (
                                    <div className="absolute -top-2 -right-2 bg-[#FF6B00] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                                        -{period.discount}%
                                    </div>
                                )}
                                <div className="text-sm font-bold">{period.label}</div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Account Input */}
                <div className="space-y-2">
                    <label className="text-sm font-medium text-white/70 ml-1">Аккаунт / Ссылка</label>
                    <input
                        type="text"
                        value={inputVal}
                        onChange={(e) => setInputVal(e.target.value)}
                        placeholder="Логин или ссылка на профиль"
                        className="w-full bg-[#1C1C1E] p-4 rounded-full outline-none focus:ring-2 focus:ring-white/10 transition-all placeholder:text-white/30 text-white"
                    />
                </div>

                {/* Price Card */}
                <div className="bg-[#1C1C1E] p-5 rounded-3xl space-y-3">
                    <h3 className="font-bold text-base">Детали оплаты</h3>
                    <div className="flex justify-between text-sm">
                        <span className="text-white/50">
                            Стоимость ({selectedPeriod.months} {selectedPeriod.months === 1 ? 'месяц' : 'мес'})
                        </span>
                        <span className="font-sans font-medium">${totalBeforeFee.toFixed(2)}</span>
                    </div>
                    {selectedPeriod.discount > 0 && (
                        <div className="flex justify-between text-sm text-[#FF6B00]">
                            <span>Скидка {selectedPeriod.discount}%</span>
                            <span className="font-sans font-medium">-${(basePrice * selectedPeriod.months - totalBeforeFee).toFixed(2)}</span>
                        </div>
                    )}
                    <div className="flex justify-between text-sm">
                        <span className="text-white/50">Комиссия (10%)</span>
                        <span className="font-sans font-medium">${fee.toFixed(2)}</span>
                    </div>
                    <div className="border-t border-white/10 pt-3 flex justify-between">
                        <span className="font-bold">Итого</span>
                        <span className="font-bold text-lg">{totalRub.toLocaleString()} ₽</span>
                    </div>
                </div>

                {/* Guarantee */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white/5 p-4 rounded-2xl flex gap-3"
                >
                    <Shield className="text-green-400 flex-shrink-0" size={20} />
                    <div>
                        <div className="font-bold text-sm mb-1 text-white">Гарантия возврата</div>
                        <p className="text-xs text-white/60">
                            Если подписка не активируется в течение 24 часов - полный возврат средств
                        </p>
                    </div>
                </motion.div>

                {/* FAQ Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                    className="bg-[#1C1C1E] p-5 rounded-3xl space-y-3"
                >
                    <h3 className="font-bold text-base mb-4">Частые вопросы</h3>
                    <div className="space-y-2">
                        {details.faqs.map((faq, index) => (
                            <div key={index} className="border-b border-white/5 last:border-0 pb-3 last:pb-0">
                                <button
                                    onClick={() => {
                                        setExpandedFaq(expandedFaq === index ? null : index);
                                        hapticFeedback("light");
                                    }}
                                    className="w-full flex items-center justify-between text-left py-2"
                                >
                                    <span className="font-medium text-sm text-white">{faq.question}</span>
                                    <ChevronDown
                                        size={16}
                                        className={`text-white/40 transition-transform ${expandedFaq === index ? 'rotate-180' : ''
                                            }`}
                                    />
                                </button>
                                <AnimatePresence>
                                    {expandedFaq === index && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                            className="overflow-hidden"
                                        >
                                            <p className="text-sm text-white/60 pt-2">{faq.answer}</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Related Services */}
                {relatedServices.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="space-y-3"
                    >
                        <h3 className="font-bold text-base">Похожие сервисы</h3>
                        <div className="space-y-2">
                            {relatedServices.map((relatedService) => (
                                <Link
                                    key={relatedService.id}
                                    href={`/service/${relatedService.id}`}
                                    onClick={() => hapticFeedback("light")}
                                >
                                    <motion.div
                                        whileHover={{ scale: 1.01 }}
                                        whileTap={{ scale: 0.99 }}
                                        className="bg-[#1C1C1E] p-4 rounded-2xl flex items-center gap-3 group"
                                    >
                                        <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center p-2">
                                            <Image
                                                src={logoMap[relatedService.id] || "/logo.png"}
                                                alt={relatedService.name}
                                                width={40}
                                                height={40}
                                                className="object-contain"
                                            />
                                        </div>
                                        <div className="flex-1">
                                            <div className="font-bold text-sm">{relatedService.name}</div>
                                            <div className="text-xs text-white/50">{relatedService.description}</div>
                                        </div>
                                        <ChevronRight size={16} className="text-white/30 group-hover:text-white/60 transition-colors" />
                                    </motion.div>
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Payment Instruction */}
                <div className="bg-white/5 p-4 rounded-2xl flex gap-3 text-sm text-white/70">
                    <Info className="flex-shrink-0 text-white" size={20} />
                    <div>
                        <div className="font-bold text-white mb-1">Как происходит оплата?</div>
                        <p>После нажатия кнопки вы будете перенаправлены в приложение вашего банка для оплаты через СБП. Доступ к сервису придет моментально после оплаты.</p>
                    </div>
                </div>
            </motion.div>

            {/* Fixed Bottom Action Bar */}
            <div className="fixed bottom-0 left-0 right-0 p-6 bg-[#000000] border-t border-white/10 z-50 safe-area-bottom">
                <div className="max-w-md mx-auto">
                    <div className="flex gap-3">
                        {/* Left: Back Button */}
                        <button
                            onClick={() => router.back()}
                            className="w-16 h-16 bg-[#1C1C1E] rounded-[24px] flex items-center justify-center flex-shrink-0 active:scale-95 transition-all text-white/50 hover:text-white"
                        >
                            <ArrowLeft size={24} />
                        </button>

                        {/* Right: Payment Button */}
                        <button
                            onClick={handlePay}
                            disabled={loading}
                            className="flex-1 bg-white text-black h-16 rounded-[24px] font-bold active:scale-95 transition-all disabled:opacity-50 flex items-center justify-between px-2 relative overflow-hidden"
                        >
                            {/* Shimmer Effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent translate-x-[-200%] animate-[shimmer_2s_infinite]" />

                            {/* Left: SPB Logo */}
                            <div className="w-14 h-12 bg-[#1D1346] rounded-xl flex items-center justify-center ml-1">
                                <Image
                                    src="/sbp-logo.png"
                                    alt="СБП"
                                    width={32}
                                    height={32}
                                    className="object-contain"
                                />
                            </div>

                            {/* Center: Action Text */}
                            <div className="flex flex-col items-start mr-auto ml-4">
                                <span className="text-xs text-black/50 font-medium">Оплатить через СБП</span>
                                <span className="text-lg font-bold leading-none">{totalRub.toLocaleString()} ₽</span>
                            </div>

                            {/* Right: Chevron/Arrow */}
                            <div className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center mr-2">
                                <ArrowLeft size={20} className="rotate-180 text-black" />
                            </div>
                        </button>
                    </div>
                    <div className="text-center mt-3 text-[10px] text-white/30 font-medium">
                        Нажимая кнопку, вы соглашаетесь с условиями сервиса
                    </div>
                </div>
            </div>
        </div>
    );
}
