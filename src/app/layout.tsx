import type { Metadata } from "next";
import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Ravion IT Solutions | Enterprise Cloud, Security & AI",
    template: "%s | Ravion IT Solutions",
  },
  description: "Ravion IT Solutions is a premier technology partner helping organizations modernize infrastructure, strengthen cybersecurity, and unlock operational efficiency with Data, AI, and Managed IT Services.",
  keywords: [
    "IT Consulting", 
    "Cloud Transformation", 
    "Cybersecurity", 
    "Data & AI", 
    "Managed IT Services", 
    "Modern Workplace", 
    "Ravion IT Solutions"
  ],
  authors: [{ name: "Ravion IT Solutions" }],
  creator: "Ravion IT Solutions",
  publisher: "Ravion IT Solutions",
  icons: {
    icon: [
      { url: "/favicon-ravion.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon-ravion.png",
    apple: "/favicon-ravion.png",
  },
  openGraph: {
    title: "Ravion IT Solutions | Enterprise Cloud, Security & AI",
    description: "Transforming businesses through intelligent technology solutions. We help organizations modernize infrastructure, strengthen security, and unlock operational efficiency.",
    url: "https://ravioncloud.com",
    siteName: "Ravion IT Solutions",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "Ravion IT Solutions Logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ravion IT Solutions | Enterprise Cloud, Security & AI",
    description: "Transforming businesses through intelligent technology solutions.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${interTight.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/favicon-ravion.png?v=2" type="image/png" sizes="512x512" />
        <link rel="shortcut icon" href="/favicon-ravion.png?v=2" type="image/png" />
        <link rel="apple-touch-icon" href="/favicon-ravion.png?v=2" />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
