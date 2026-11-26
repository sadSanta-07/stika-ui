import type { Metadata, Viewport } from "next";
import { Caveat, DM_Sans, Geist_Mono } from "next/font/google";
import { ClerkShell } from "@/components/auth/clerk-shell";
import { BottomDock } from "@/components/site/bottom-dock";
import { SiteHeader } from "@/components/site/site-header";
import { FrostMeshBackground } from "@/components/background-gradient/frost-mesh-background";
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

export const metadata: Metadata = {
  title: "Stika — Hand-drawn stickers for your website",
  description:
    "Draw a sticker, pick from the catalog, or drop them onto any page with one line of code.",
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
