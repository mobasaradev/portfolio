import type { Metadata } from "next";
import { Jersey_20, Stack_Sans_Notch, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// Same type system as ollyo.com:
// Jersey 20 (pixel display), Stack Sans Notch (secondary headings), Plus Jakarta Sans (body)
const display = Jersey_20({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
});

const heading = Stack_Sans_Notch({
  variable: "--font-heading",
  subsets: ["latin"],
  adjustFontFallback: false, // Next has no metric overrides for this font yet
});

const body = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mobasara Khatun — Flutter Developer",
  description:
    "Software Engineer building production Flutter apps for Android and iOS: multi-vendor eCommerce, ride-sharing and mobile banking.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${heading.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
