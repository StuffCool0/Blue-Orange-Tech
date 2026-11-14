import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import Header from "@/components/site/header";
import Footer from "@/components/site/footer";
import WhatsAppButton from "@/components/site/whatsapp-button";
import { FloatingQuoteButton, QuoteCartProvider } from "@/components/site/quote-cart";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const viewport: Viewport = {
  themeColor: "#0a1730",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "IT support Bhubaneswar",
    "managed IT services",
    "cybersecurity",
    "software development",
    "cloud solutions",
    "networking",
    "IT consulting",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-white font-sans text-slate-600 antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <QuoteCartProvider>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
          <WhatsAppButton />
          <FloatingQuoteButton />
        </QuoteCartProvider>
      </body>
    </html>
  );
}
