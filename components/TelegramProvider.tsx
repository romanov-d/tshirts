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
        // Notify Telegram that the Mini App is ready
        WebApp.default.ready();
        
        // Expand to full screen
        WebApp.default.expand();

        // Optional: Set header color to black to match design
        try {
            WebApp.default.setHeaderColor('#000000');
            WebApp.default.setBackgroundColor('#000000');
        } catch (e) {
            console.error("Failed to set colors", e);
        }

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
