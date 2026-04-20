import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  verification: {
    google: "uRTAz7j8N8jDW5BzJaGn-wzrFY5C7KNStVLMKlGzo_4",
  },
  title: "Tailwind CSS Converter - CSS to Tailwind & Back | tailwindconvert",
  description:
    "Free online CSS to Tailwind converter. Convert plain CSS to Tailwind utility classes or Tailwind to CSS instantly. 60+ properties, live preview, 100% client-side.",
  keywords: [
    "css to tailwind",
    "tailwind to css",
    "tailwind converter",
    "convert css to tailwind classes",
    "tailwind css converter online",
    "css tailwind converter",
    "tailwind utility classes",
  ],
  openGraph: {
    title: "Tailwind CSS Converter - CSS to Tailwind & Back",
    description:
      "Free online tool to convert between CSS and Tailwind CSS utility classes. Bidirectional, live conversion, runs in your browser.",
    url: "https://tailwindconvert.com",
    siteName: "tailwindconvert",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tailwind CSS Converter - CSS to Tailwind & Back",
    description:
      "Convert CSS to Tailwind classes and back. Free, instant, client-side.",
  },
  alternates: {
    canonical: "https://tailwindconvert.com",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased font-sans">{children}</body>
    </html>
  );
}
