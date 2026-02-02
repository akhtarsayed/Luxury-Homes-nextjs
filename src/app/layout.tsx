import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header, Footer } from "@/components/layout";
import { FavoritesProvider } from "@/context/FavoritesContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Luxury Homes Realty | Premium Real Estate Services",
  description: "Discover exceptional properties with Luxury Homes Realty. Expert real estate services for buying, selling, and renting premium homes.",
  keywords: ["real estate", "luxury homes", "property", "buy home", "sell home", "rent", "apartments", "houses"],
  authors: [{ name: "Codertechno" }],
  creator: "Codertechno",
  metadataBase: new URL("https://luxuryhomesrealty.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://luxuryhomesrealty.com",
    siteName: "Luxury Homes Realty",
    title: "Luxury Homes Realty | Premium Real Estate Services",
    description: "Discover exceptional properties with Luxury Homes Realty.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Luxury Homes Realty",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Luxury Homes Realty | Premium Real Estate Services",
    description: "Discover exceptional properties with Luxury Homes Realty.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#d4a853" />
      </head>
      <body className="min-h-screen bg-slate-50 dark:bg-slate-950 antialiased font-sans">
        <FavoritesProvider>
          <Header />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </FavoritesProvider>
      </body>
    </html>
  );
}
