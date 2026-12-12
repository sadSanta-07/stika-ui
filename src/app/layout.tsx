import type { Metadata, Viewport } from "next";
import { Caveat, DM_Sans, Geist_Mono } from "next/font/google";
import { ClerkShell } from "@/components/auth/clerk-shell";
import { BottomDock } from "@/components/site/bottom-dock";
import { SiteHeader } from "@/components/site/site-header";
import { FrostMeshBackground } from "@/components/background-gradient/frost-mesh-background";
import { StructuredData } from "@/components/seo/structured-data";
import { cn } from "@/lib/utils";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
  colorScheme: "light",
};

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-hand",
  display: "swap",
});

const siteUrl = "https://stika-ui.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Stika – React Stickers & SVG Sticker Library",
    template: "%s | Stika",
  },

  description:
    "Discover free SVG stickers for React, create your own with the online sticker maker, and export stickers as React components, SVG, or PNG.",

  applicationName: "Stika",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    siteName: "Stika",
    title: "Stika – React Stickers & SVG Sticker Library",
    description:
      "Explore a library of stickers, create your own, and use them in your React projects.",
    url: siteUrl,
  },

  twitter: {
    card: "summary_large_image",
    title: "Stika – React Stickers & SVG Sticker Library",
    description:
      "Explore a library of stickers, create your own, and use them in your React projects.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <ClerkShell>
      <html
        lang="en"
        className={cn(
          "font-sans",
          dmSans.variable,
          geistMono.variable,
          caveat.variable,
        )}
      >
        <body className="min-h-screen bg-transparent antialiased">
          <StructuredData />
          <FrostMeshBackground className="pointer-events-none fixed inset-0 z-0" />
          <div className="relative z-10">
            <SiteHeader />
            {children}
            <BottomDock />
          </div>
        </body>
      </html>
    </ClerkShell>
  );
}
