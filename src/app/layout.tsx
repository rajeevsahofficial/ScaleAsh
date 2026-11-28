import type { Metadata, Viewport } from "next";
import { Geist_Mono, Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

/* ─── Fonts ──────────────────────────────────────────────────────────────── */
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

/* ─── Metadata ───────────────────────────────────────────────────────────── */
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://scaleash.com"
  ),
  title: {
    default: "ScaleAsh — Web Development, SEO & Paid Ads",
    template: "%s | ScaleAsh",
  },
  description:
    "ScaleAsh helps ambitious businesses grow online through high-performance websites, SEO and results-driven paid advertising — delivered by one team with one report.",
  keywords: [
    "web development agency",
    "SEO agency",
    "Google Ads management",
    "Meta Ads agency",
    "digital marketing agency",
    "ScaleAsh",
  ],
  authors: [{ name: "ScaleAsh", url: "https://scaleash.com" }],
  creator: "ScaleAsh",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://scaleash.com",
    siteName: "ScaleAsh",
    title: "ScaleAsh — Web Development, SEO & Paid Ads",
    description:
      "High-performance websites, SEO and paid ads for ambitious businesses. One team. One report.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ScaleAsh — Scale Your Digital Presence",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ScaleAsh — Web Development, SEO & Paid Ads",
    description:
      "High-performance websites, SEO and paid ads for ambitious businesses.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#17171A",
  width: "device-width",
  initialScale: 1,
};

/* ─── Root Layout ────────────────────────────────────────────────────────── */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${manrope.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#ECEAE7] font-sans text-[#17171A]">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
