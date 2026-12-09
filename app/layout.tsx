import type { Metadata, Viewport } from "next";
import { editorial, montreal } from "./fonts";
import { Navbar } from "@/components/Navbar";
import { Cursor } from "@/components/Cursor";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  title: "Julia Stille – Fastighetsmäklare i Helsingborg",
  description:
    "Lär känna Julia Stille, fastighetsmäklare i Helsingborg och nordvästra Skåne. Läs kundomdömen, upptäck tidigare försäljningar och kontakta Julia.",
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL), alternates: { canonical: "/" } } : {}),
  openGraph: {
    title: "Julia Stille – Fastighetsmäklare i Helsingborg",
    description:
      "Lär känna Julia Stille, fastighetsmäklare verksam i Helsingborg och nordvästra Skåne.",
    siteName: "Julia Stille",
    type: "website",
    locale: "sv_SE",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Julia Stille – fastighetsmäklare i Helsingborg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Julia Stille – Fastighetsmäklare i Helsingborg",
    description: "Lär känna Julia Stille och kontakta henne om din bostadsaffär.",
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#111110",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sv" className={`${editorial.variable} ${montreal.variable}`}>
      <body>
        <Cursor />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
