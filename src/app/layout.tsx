import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import WhatsAppBubble from "@/components/WhatsAppBubble";
import NewsletterPopup from "@/components/NewsletterPopup";
import { ToastProvider } from "@/components/ToastProvider";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-serif-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PetNest — Pet Products & Grooming Store India",
  description:
    "PetNest is India's playful pet-care destination for dog & cat food, grooming kits, toys, apparel and accessories. COD available, fast dispatch, secure payments.",
  keywords: [
    "pet store india",
    "dog food online",
    "cat food online",
    "pet grooming kit",
    "dog toys india",
    "pet accessories",
  ],
  openGraph: {
    title: "PetNest — Pet Products & Grooming Store India",
    description: "Everything your pet loves, delivered across India.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${dmSerif.variable}`}>
      <body className="antialiased bg-cream text-charcoal">
        <ToastProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <CartDrawer />
          <WhatsAppBubble />
          <NewsletterPopup />
        </ToastProvider>
      </body>
    </html>
  );
}
