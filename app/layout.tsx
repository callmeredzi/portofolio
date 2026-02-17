import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Redzi | Hedwig Adityas",
    template: "%s | Redzi",
  },
  description:
    "Portfolio of Hedwig Adityas (Redzi) - Developer & Economist exploring the intersection of technology, markets, and human behavior. Featuring projects in web development, data science, and economic analysis.",
  keywords: ["developer", "economist", "portfolio", "web development", "data science", "economic analysis"],
  authors: [{ name: "Hedwig Adityas" }],
  creator: "Redzi",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://redzi.dev",
    title: "Redzi | Hedwig Adityas - Developer & Economist",
    description:
      "Portfolio of Hedwig Adityas (Redzi) - Developer & Economist exploring the intersection of technology, markets, and human behavior.",
    siteName: "Redzi",
  },
  twitter: {
    card: "summary_large_image",
    title: "Redzi | Hedwig Adityas - Developer & Economist",
    description:
      "Portfolio of Hedwig Adityas (Redzi) - Developer & Economist exploring the intersection of technology, markets, and human behavior.",
    creator: "@redzi",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
