import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import { CartProvider } from "@/contexts/CartContext";
import { AirdropProvider } from "@/contexts/AirdropContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Square - Curated Marketplace Demo",
  description: "Experience the future of e-commerce with Square's curated marketplace. Invite-only for entrepreneurs, built for the modern Nigerian market.",
  keywords: "marketplace, e-commerce, Nigeria, curated, entrepreneurs, Square",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <AuthProvider>
          <CartProvider>
            <AirdropProvider>
              {children}
            </AirdropProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
