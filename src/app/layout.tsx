import type { Metadata } from "next";
import { Inter, Amiri } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const amiri = Amiri({
  variable: "--font-amiri",
  weight: ["400", "700"],
  subsets: ["arabic"],
});

export const metadata: Metadata = {
  title: "Hidayatul Mustafid — Ilmu Tajwid",
  description: "Aplikasi pembelajaran ilmu tajwid digital kitab klasik-modern.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover" as const,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${amiri.variable} h-full antialiased`}
    >
      <body className="bg-[#090909] min-h-full font-sans text-white pt-safe">
        <main className="w-full max-w-lg sm:max-w-xl md:max-w-2xl mx-auto min-h-screen bg-[#0F0F0F] relative shadow-2xl flex flex-col overflow-x-hidden md:border-x md:border-[#1A1A1A]">
          {children}
        </main>
      </body>
    </html>
  );
}

