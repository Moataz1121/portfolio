import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Moataz Ibrahim — Full Stack & Backend Engineer",
  description:
    "Moataz Ibrahim — Full Stack & Backend Engineer specializing in PHP and Laravel. SaaS platforms, REST APIs and third-party integrations.",
  openGraph: {
    title: "Moataz Ibrahim — Full Stack & Backend Engineer",
    description: "PHP / Laravel engineer building scalable SaaS platforms, APIs and integrations.",
    type: "website",
  },
};

const themeInit = `try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
