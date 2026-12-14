import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { portfolio } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${portfolio.name} | Data Science & AI Engineer`,
  description: portfolio.resumeSummary,
  keywords: [
    "S. Manik Rathnam",
    "Data Science",
    "Machine Learning",
    "Artificial Intelligence",
    "Computer Vision",
    "NLP",
    "Python",
    "Portfolio",
  ],
  authors: [{ name: portfolio.name }],
  openGraph: {
    title: `${portfolio.name} | Data Science & AI Engineer`,
    description: portfolio.resumeSummary,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolio.name} | Data Science & AI Engineer`,
    description: portfolio.resumeSummary,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} dark`}>
      <body>{children}</body>
    </html>
  );
}
