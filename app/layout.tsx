import type { Metadata } from "next";
import { Comfortaa, Nunito } from "next/font/google";
import "./globals.css";

// Rounded display font with full Cyrillic support — children's-book warmth
const comfortaa = Comfortaa({
  variable: "--font-comfortaa",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

// Rounded, highly readable body font with full Cyrillic support
const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "City Paws мал эмнэлэг — Таны тэжээвэр амьтны найдвартай эмнэлэг",
  description:
    "Үзлэг, вакцин, туулга, grooming — бүгдийг нэг дороос, хайр халамжтайгаар. Улаанбаатар хот дахь City Paws мал эмнэлэг. ☎ 9907-8300",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="mn"
      className={`${comfortaa.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
