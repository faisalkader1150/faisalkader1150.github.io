import type { Metadata } from "next";
import localFont from "next/font/local";
import { sitePath } from "@/lib/site-path";
import "./globals.css";
import "./research-refresh.css";
import "./research-case-study.css";

const manrope = localFont({
  src: "../public/fonts/manrope.woff2",
  variable: "--font-manrope",
  weight: "400 800",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mohammad Faisal Kader | Laser Research & Mechanical Engineering",
  description: "MSc research in Mechanical Engineering at Beijing Institute of Technology. Experimental laser joining, COMSOL thermal modelling, Python-assisted analysis and engineering projects.",
  icons: { icon: sitePath("/favicon.svg"), shortcut: sitePath("/favicon.svg") },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={manrope.variable}>{children}</body></html>;
}
