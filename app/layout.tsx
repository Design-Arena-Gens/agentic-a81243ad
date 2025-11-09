import "./globals.css";
import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import { Providers } from "./providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora"
});

export const metadata: Metadata = {
  title: "ApexFin Capital | Wealth Management for Forward Thinkers",
  description:
    "ApexFin Capital delivers smart wealth management, mutual fund advisory, and insurance planning tailored for ambitious professionals and families.",
  icons: {
    icon: "/favicon.svg"
  },
  openGraph: {
    title: "ApexFin Capital | Wealth Management for Forward Thinkers",
    description:
      "Transform your financial future with bespoke investment strategies, mutual funds, LIC coverage, and wealth planning with ApexFin Capital.",
    url: "https://agentic-a81243ad.vercel.app",
    siteName: "ApexFin Capital",
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "ApexFin Capital | Wealth Management for Forward Thinkers",
    description:
      "Bespoke investment management, insurance advisory, and wealth planning for long-term growth.",
    creator: "@apexfin"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="bg-slate-950 text-slate-50 antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
