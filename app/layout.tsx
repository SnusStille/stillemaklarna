import { siteUrl } from "./config/site";
import type { Metadata, Viewport } from "next";
import { editorial, montreal } from "./fonts";
import { Navbar } from "@/components/Navbar";
import "./globals.css";


export const metadata: Metadata = {
  title: "Julia Stille – Fastighetsmäklare i Helsingborg",
  description:
    "Lär känna Julia Stille, fastighetsmäklare i Helsingborg och nordvästra Skåne. Läs kundomdömen, upptäck tidigare försäljningar och kontakta Julia.",
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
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
  themeColor: "#162621",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sv" className={`${editorial.variable} ${montreal.variable}`}>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
