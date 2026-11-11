import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { site } from "@/lib/site";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  // Resolves relative URLs (canonical links, social preview image) to the live site.
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: `${site.name} — interventional pain management in Duluth, GA. ${site.services
    .slice(0, 4)
    .join(", ")} and more.`,
  keywords: [
    "pain management Duluth GA",
    "personal injury doctor",
    "car accident doctor",
    ...site.services,
  ],
  openGraph: {
    title: `${site.name} | ${site.tagline}`,
    description: "Interventional pain management in Duluth, GA.",
    type: "website",
    locale: "en_US",
    siteName: site.name,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#8c877c",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={roboto.variable}>
      <body className="bg-sand-500 font-sans antialiased">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
