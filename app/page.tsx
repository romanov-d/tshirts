"use client";

import { useState, useMemo } from "react";
import { categories, Category } from "@/lib/data";
import { useGlobal } from "@/context/GlobalContext";
import ServiceCard from "@/components/ServiceCard";
import HomeHeader from "@/components/HomeHeader";
import AtomsBanner from "@/components/AtomsBanner";
import CreatorPackBanner from "@/components/CreatorPackBanner";
import QuickAccessCards from "@/components/QuickAccessCards";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { useTelegram } from "@/hooks/useTelegram";

export default function Home() {
  const { services } = useGlobal();
  const [selectedCategory, setSelectedCategory] = useState<Category>("Все");
  const [searchQuery, setSearchQuery] = useState("");
  const { hapticFeedback } = useTelegram();

  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      // Hide ChatGPT and Claude from main list (they're in quick access)
      if (service.id === "chatgpt-plus" || service.id === "claude") {
        return false;
      }

      const matchesCategory = selectedCategory === "Все" || service.category === selectedCategory;
      const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery, services]);

  return (
    <main className="min-h-screen p-0 pt-4 pb-32 bg-black text-white font-sans overflow-x-hidden">

      {/* New Custom Header (USD widget + Profile) */}
      <div className="px-3">
        <HomeHeader />
      </div>

      {/* Orange Gradient Banner */}
      <div className="px-3">
        <AtomsBanner />
      </div>

      {/* Quick Access Cards - ChatGPT & Claude */}
      <div className="px-3">
        <QuickAccessCards services={services} />
      </div>

      {/* Search */}
      <div className="relative mb-6 px-3">
        <div className="absolute inset-y-0 left-3 pl-3 flex items-center pointer-events-none">
          <MagnifyingGlassIcon className="w-5 h-5 text-white/40" strokeWidth={2.5} />
        </div>
        <input
          type="text"
          placeholder="Поиск сервисов..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-[#1C1C1E] rounded-full py-3.5 pl-10 pr-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-white/10 transition-all font-medium"
        />
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto mb-6 pb-2 no-scrollbar mask-gradient-dark px-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCategory(cat);
              hapticFeedback("light");
            }}
            className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${selectedCategory === cat
              ? "bg-white text-black font-bold"
              : "bg-[#1C1C1E] text-white/60 hover:bg-white/10"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Creator Pack Banner */}
      <div className="px-3">
        <CreatorPackBanner />
      </div>

      {/* Services List */}
      <div className="flex flex-col gap-2 px-3">
        {filteredServices.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </main>
  );
}
