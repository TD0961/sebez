import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/ThemeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sebez Technologies | AI-Powered Commerce & Software Solutions",
  description:
    "We build e-commerce platforms, mobile applications, AI-powered systems, and custom software that help businesses grow, automate operations, and deliver exceptional customer experiences.",
  keywords: [
    "software development",
    "e-commerce",
    "AI solutions",
    "mobile apps",
    "web development",
    "Ethiopia",
  ],
  openGraph: {
    title: "Sebez Technologies",
    description:
      "AI-Powered Commerce & Software Solutions for ambitious businesses.",
    url: "https://sebez.tech",
    siteName: "Sebez Technologies",
    images: [
      {
        url: "/sebez.png",
        width: 1200,
        height: 630,
        alt: "Sebez Technologies",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sebez Technologies",
    description:
      "AI-Powered Commerce & Software Solutions for ambitious businesses.",
    images: ["/sebez.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} antialiased`}>
      <body className="min-h-screen flex flex-col" style={{ background: "var(--bg)", color: "var(--fg)" }}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
