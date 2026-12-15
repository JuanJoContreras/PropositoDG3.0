import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ThemeProvider, ThemeScript } from "@/components/theme/ThemeProvider";
import { organizationSchema, siteConfig } from "@/lib/seo";

// next/font: carga optimizada de Inter, sin layout shift (self-hosted por Next).
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Digital Growth AI | Propósito 180 — Crecimiento digital para pymes en Chile",
    template: "%s | Propósito 180",
  },
  description: siteConfig.description,
  keywords: [
    "crecimiento digital pymes",
    "marketing con IA Chile",
    "transformación digital pymes Chile",
    "consultoría digital Santiago",
  ],
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Digital Growth AI | Propósito 180",
    description: siteConfig.description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Propósito 180 — Digital Growth AI" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Growth AI | Propósito 180",
    description: siteConfig.description,
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={inter.variable} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        {/* Schema.org Organization — SEO técnico, no visible */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }}
        />
        <ThemeProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
