import type { Metadata, Viewport } from "next";
import "@fontsource/permanent-marker/400.css";
import "@fontsource/anton/400.css";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import { Footer, Header } from "@/components/SiteChrome";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    type: "website",
    url: "/",
    siteName: site.name,
    images: [
      { url: "/og-image.png", width: 1200, height: 630, alt: "UNRULENT" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0d0a10",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 overflow-x-clip">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
