import type { Metadata } from "next";
import localFont from "next/font/local";
import { sitePath } from "@/lib/site-path";
import "./globals.css";

const manrope = localFont({
  src: "../public/fonts/manrope.woff2",
  variable: "--font-manrope",
  weight: "400 800",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mohammad Faisal Kader | Mechanical Engineering & Automation",
  description: "Mechanical engineering, femtosecond laser processing, practical prototyping, and n8n workflow automation. Explore the work of Mohammad Faisal Kader.",
  icons: { icon: sitePath("/favicon.svg"), shortcut: sitePath("/favicon.svg") },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={manrope.variable}>{children}</body></html>;
}
