import type { Metadata } from "next";
import { Figtree, Newsreader } from "next/font/google";
import "./globals.css";
const sans = Figtree({ variable: "--font-sans-var", subsets: ["latin"] });
const serif = Newsreader({ variable: "--font-serif-var", subsets: ["latin"] });
export const metadata: Metadata = { title: "ScaleScribe — Win AI discovery", description: "ScaleScribe helps brands get recommended by AI answer engines." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={`${sans.variable} ${serif.variable}`}><body className="min-h-screen">{children}</body></html>);
}
