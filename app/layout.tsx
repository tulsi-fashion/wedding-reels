import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Hind_Vadodara } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const hind = Hind_Vadodara({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
});

export const metadata: Metadata = {
  title: "Krish Wedding Reels — Sample Website",
  description:
    "Trending, share-worthy reels of your Haldi, Mehendi, Sangeet and Wedding.",
  icons: { icon: "data:," },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${hind.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
