import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "The Firm of the Future: Compounding Human Capital and Token Capital",
    template: "%s | The Firm of the Future",
  },
  description:
    "A premium executive microsite on token capital, AI capital, and governed learning loops for financial services firms of the future.",
  keywords: [
    "token capital",
    "AI capital",
    "financial services AI",
    "governed learning loops",
    "enterprise AI operating model",
    "risk and compliance",
  ],
  openGraph: {
    title: "The Firm of the Future: Compounding Human Capital and Token Capital",
    description:
      "How financial institutions turn work into reusable institutional capability through governed AI ecosystems.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Firm of the Future: Compounding Human Capital and Token Capital",
    description:
      "How firms compound human capital and token capital through governed AI ecosystems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#04050a] text-zinc-100">
        {children}
      </body>
    </html>
  );
}
