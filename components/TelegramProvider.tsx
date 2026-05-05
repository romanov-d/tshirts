"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

export default function TelegramProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Only run on client
    if (typeof window !== "undefined") {
      // Dynamic import to avoid SSR issues with window.Telegram
      import("@twa-dev/sdk").then((WebApp) => {
        const app = WebApp.default;

        // Notify Telegram that the Mini App is ready
        app.ready();

        // Expand to full screen immediately
        app.expand();

        // Disable scrolling on the body to prevent the "jumping" bounce effect in Telegram
        // This is often what causes the fluctuating position
        app.isVerticalSwipesEnabled = false;

        // Specifically request full screen (essential for Mini Apps)
        try {
          if (app.isVersionAtLeast('7.0')) {
            // @ts-ignore
            if (app.requestFullscreen) {
              // @ts-ignore
              app.requestFullscreen();
            }
          }
        } catch (e) {
          console.error("Full screen request failed", e);
        }

        // Optional: Set header color to black to match design
        try {
          if (app.isVersionAtLeast('6.0')) {
            app.setHeaderColor('#000000');
            app.setBackgroundColor('#000000');
          }
          // Check if version supports enabling closing confirmation
          if (app.isVersionAtLeast('6.2')) {
            app.enableClosingConfirmation();
          }
        } catch (e) {
          console.error("Failed to configure app appearance", e);
        }

        // Global Haptic Feedback for ALL clicks
        document.addEventListener('click', () => {
          // Use light impact for general interactions
          app.HapticFeedback.impactOccurred('light');
        });

        setIsLoaded(true);
      });
    }
  }, []);

  return (
    <>
      <Script
        src="https://telegram.org/js/telegram-web-app.js"
        strategy="beforeInteractive"
      />
      {children}
    </>
  );
}
