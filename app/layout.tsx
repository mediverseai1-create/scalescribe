import type { Metadata } from "next";
import { Figtree, Newsreader } from "next/font/google";
import "./globals.css";
const sans = Figtree({ variable: "--font-sans-var", subsets: ["latin"] });
const serif = Newsreader({ variable: "--font-serif-var", subsets: ["latin"] });
export const metadata: Metadata = { title: "ScaleScribe: AI visibility platform for B2B teams", description: "AI that checks whether AI answers name your brand and produces the content that closes the gaps." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={`${sans.variable} ${serif.variable}`}><body className="min-h-screen">{children}</body></html>);
}
