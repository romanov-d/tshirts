import { useEffect, useState } from 'react';
import WebApp from '@twa-dev/sdk';

export function useTelegram() {
    const [mounted, setMounted] = useState(false);
    // Initialize with direct access if possible to avoid delay
    const [user, setUser] = useState<any>(
        typeof window !== 'undefined' ? (window as any).Telegram?.WebApp?.initDataUnsafe?.user : undefined
    );

    useEffect(() => {
        setMounted(true);
        if (typeof window !== 'undefined') {
            // Try to get user data immediately
            const telegramUser = (window as any).Telegram?.WebApp?.initDataUnsafe?.user;
            if (telegramUser) {
                setUser(telegramUser);
            }
        }
    }, []);

    const safeWebApp = mounted && typeof window !== 'undefined' ? WebApp : null;

    const hapticFeedback = (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => {
        safeWebApp?.HapticFeedback.impactOccurred(style);
    };

    const notification = (type: 'error' | 'success' | 'warning') => {
        safeWebApp?.HapticFeedback.notificationOccurred(type);
    };

    return {
        user: user || safeWebApp?.initDataUnsafe?.user, // Fallback to live SDK data
        webApp: safeWebApp,
        hapticFeedback,
        notification,
        mounted
    };
}
