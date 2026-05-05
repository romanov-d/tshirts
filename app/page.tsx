"use client";

import { useState, useMemo } from "react";
import { categories, Category } from "@/lib/data";
import { useGlobal } from "@/context/GlobalContext";
import ProductCard from "@/components/ProductCard";
import HomeHeader from "@/components/HomeHeader";
import { Magnifier } from "@gravity-ui/icons";
import { useTelegram } from "@/hooks/useTelegram";

export default function Home() {
  const { products } = useGlobal();
  const [selectedCategory, setSelectedCategory] = useState<Category>("Все");
  const [searchQuery, setSearchQuery] = useState("");
  const { hapticFeedback } = useTelegram();

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = selectedCategory === "Все" || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery, products]);

  return (
    <main className="min-h-screen p-0 safe-area-content bg-black text-white font-sans overflow-x-hidden pb-32">

      {/* Header */}
      <div className="px-3">
        <HomeHeader />
      </div>

      {/* Search */}
      <div className="relative mb-6 px-3">
        <div className="absolute inset-y-0 left-3 pl-3 flex items-center pointer-events-none">
          <Magnifier className="w-5 h-5 text-white/40" />
        </div>
        <input
          type="text"
          placeholder="Поиск моделей..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-[#1C1C1E] rounded-[2rem] py-4 pl-10 pr-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-white/10 transition-all font-medium border border-white/5"
        />
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto mb-6 pb-2 no-scrollbar px-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCategory(cat);
              hapticFeedback("light");
            }}
            className={`px-6 py-3 rounded-full text-sm font-bold whitespace-nowrap transition-all border ${selectedCategory === cat
              ? "bg-white text-black border-white"
              : "bg-transparent text-white/40 border-white/10 hover:border-white/30"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products List */}
      <div className="flex flex-col gap-3 px-3">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}

