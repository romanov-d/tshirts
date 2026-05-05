import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import TelegramProvider from "@/components/TelegramProvider";
import Navigation from "@/components/Navigation";
import { GlobalProvider } from "@/context/GlobalContext";
import { PageTransition } from "@/components/PageTransition";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "STATION | Print & Style",
  description: "Закажи свою уникальную футболку на мероприятии.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: "no",
  viewportFit: "cover",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans bg-black text-white antialiased`}>
        <TelegramProvider>
          <GlobalProvider>
            <PageTransition>
              {children}
            </PageTransition>
            <Navigation />
            {/* Extended Bottom Orange Glow */}
            <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[120%] h-[35vh] bg-[#FF6B00] opacity-20 blur-[120px] pointer-events-none z-0" />
          </GlobalProvider>
        </TelegramProvider>
      </body>
    </html>
  );
}
