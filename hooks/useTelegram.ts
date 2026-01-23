import { useEffect, useState } from 'react';
import WebApp from '@twa-dev/sdk';

export function useTelegram() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const safeWebApp = mounted && typeof window !== 'undefined' ? WebApp : null;

    const hapticFeedback = (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => {
        safeWebApp?.HapticFeedback.impactOccurred(style);
    };

    const notification = (type: 'error' | 'success' | 'warning') => {
        safeWebApp?.HapticFeedback.notificationOccurred(type);
    };

    return {
        user: safeWebApp?.initDataUnsafe?.user,
        webApp: safeWebApp,
        hapticFeedback,
        notification,
        mounted
    };
}
