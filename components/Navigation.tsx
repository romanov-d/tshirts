"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    HouseFill,
    FileDollar
} from "@gravity-ui/icons";

export default function Navigation() {
    const pathname = usePathname();

    // Hide on detail pages to give more space for product configuration
    if (pathname.includes("/product/")) return null;

    const isActive = (path: string) => pathname === path;

    return (
        <div className="fixed bottom-[calc(2rem+env(safe-area-inset-bottom))] left-0 right-0 flex justify-center z-50 pointer-events-none">
            <nav className="bg-white rounded-full px-8 py-4 flex gap-12 items-center shadow-2xl pointer-events-auto">
                <Link href="/" className={`transition-all ${isActive('/') ? 'text-black' : 'text-black/40 hover:text-black/60'}`}>
                    <div className="flex flex-col items-center gap-1">
                        <HouseFill className="w-7 h-7" />
                        <span className="text-[10px] font-bold uppercase tracking-tighter">Каталог</span>
                    </div>
                </Link>
                <Link href="/orders" className={`transition-all ${isActive('/orders') ? 'text-black' : 'text-black/40 hover:text-black/60'}`}>
                    <div className="flex flex-col items-center gap-1">
                        <FileDollar className="w-7 h-7" />
                        <span className="text-[10px] font-bold uppercase tracking-tighter">Заказы</span>
                    </div>
                </Link>
            </nav>
        </div>
    );
}

