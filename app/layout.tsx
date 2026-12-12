import type { Metadata, Viewport } from "next";
import { Great_Vibes, Cormorant_Garamond, Jost } from "next/font/google";
import { wedding } from "@/data/wedding";
import "./globals.css";

const script = Great_Vibes({ weight: "400", subsets: ["latin"], variable: "--font-script" });
const serif = Cormorant_Garamond({
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
});
const sans = Jost({ weight: ["300", "400", "500"], subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: `${wedding.groom} & ${wedding.bride} — Wedding Invitation`,
  description: `You are invited · ${wedding.date.day} ${wedding.date.month} ${wedding.date.year}`,
  openGraph: {
    title: `${wedding.groom} & ${wedding.bride} are getting married`,
    description: "Tap to open your invitation 💌",
    // add /public/og.jpg (1200×630) for a WhatsApp preview image
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7e3e8",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${script.variable} ${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
