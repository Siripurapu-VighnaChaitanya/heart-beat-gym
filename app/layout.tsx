import type { Metadata } from "next";
import { Inter, Bebas_Neue, Syne } from "next/font/google";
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

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HEART BEAT GYM | Train Hard. Stay Strong.",
  description: "Experience premium fitness at Heart Beat Gym, Yelahanka. Modern equipment, expert trainers, and cinematic vibes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${bebasNeue.variable} ${syne.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
