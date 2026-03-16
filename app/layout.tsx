import type { Metadata } from "next";
import { Inter, Bebas_Neue, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HEART BEAT GYM | Luxury Fitness Collection",
  description: "Experience the ultimate in premium fitness. Heart Beat Gym, Yelahanka. Master educators, prestige equipment, and curated vibes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${bebasNeue.variable} ${outfit.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
