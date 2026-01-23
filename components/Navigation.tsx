"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    HomeIcon,
    QueueListIcon,
    UserIcon,
    CreditCardIcon
} from "@heroicons/react/24/outline";
import { useGlobal } from "@/context/GlobalContext";

export default function Navigation() {
    const pathname = usePathname();
    const { isAdmin } = useGlobal();

    // Hide on detail pages if needed, but keeping consistent is better for Pesse style
    if (pathname.includes("/service/")) return null;

    const isActive = (path: string) => pathname === path;

    return (
        <>
            {/* Support Widget - Rewards style top right? Or keep bottom right. Pesse has rewards top right. Let's keep support floating for now. */}

            {/* Floating Bottom Pill - White Background - using safe area for bottom spacing */}
            <div className="fixed bottom-[calc(2rem+env(safe-area-inset-bottom))] left-0 right-0 flex justify-center z-50 pointer-events-none">
                <nav className="bg-white rounded-full px-6 py-4 flex gap-8 items-center shadow-2xl pointer-events-auto">
                    <Link href="/" className={`transition-all ${isActive('/') ? 'text-black' : 'text-black/40 hover:text-black/60'}`}>
                        <HomeIcon className="w-7 h-7" strokeWidth={2.5} />
                    </Link>
                    <Link href="/cards" className={`transition-all ${isActive('/cards') ? 'text-black' : 'text-black/40 hover:text-black/60'}`}>
                        <CreditCardIcon className="w-7 h-7" strokeWidth={2.5} />
                    </Link>
                    <Link href="/orders" className={`transition-all ${isActive('/orders') ? 'text-black' : 'text-black/40 hover:text-black/60'}`}>
                        <QueueListIcon className="w-7 h-7" strokeWidth={2.5} />
                    </Link>
                    <Link href="/profile" className={`transition-all ${isActive('/profile') ? 'text-black' : 'text-black/40 hover:text-black/60'}`}>
                        <UserIcon className="w-7 h-7" strokeWidth={2.5} />
                    </Link>
                    {/* Admin Link if Admin */}
                    {isAdmin && (
                        <Link href="/admin" className={`transition-all ${isActive('/admin') ? 'text-black' : 'text-black/40 hover:text-black/60'}`}>
                            <span className="font-bold text-xs rounded px-1">A</span>
                        </Link>
                    )}
                </nav>
            </div>
        </>
    );
}
