import type { Metadata } from "next";
import { Jost } from "next/font/google";
import "./globals.css";

const jost = Jost({ subsets: ["latin"], variable: "--font-jost", display: "swap" });

export const metadata: Metadata = {
  title: { default: "One Agenda Perfumery", template: "%s | One Agenda Perfumery" },
  description: "Discover Your Signature. Define Your Presence. Perfumes, colognes, facials and body wash for women and men.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jost.variable}>
      <body>
        {children}
      </body>
    </html>
  );
}
