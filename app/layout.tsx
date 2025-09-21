// app/layout.tsx

import "./globals.css";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/Header";
import { Metadata } from "next";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DevToolsHub - Professional Developer Tools",
  description:
    "Advanced code diff checker and developer tools suite built with Next.js",
  keywords: [
    "code diff",
    "developer tools",
    "code comparison",
    "syntax highlighting",
  ],
  authors: [{ name: "DevToolsHub" }],
  viewport: "width=device-width, initial-scale=1",
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider>
          <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
            <Header />
            <main className="pb-20">{children}</main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
