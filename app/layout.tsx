import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import TelegramProvider from "@/components/TelegramProvider";
import Navigation from "@/components/Navigation";
import { GlobalProvider } from "@/context/GlobalContext";
import { PageTransition } from "@/components/PageTransition";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Atoms Pay",
  description: "Seamless payments for international services.",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans bg-black text-white antialiased`}>
        <TelegramProvider>
          <GlobalProvider>
            <PageTransition>
              {children}
            </PageTransition>
            <Navigation />
          </GlobalProvider>
        </TelegramProvider>
      </body>
    </html>
  );
}
