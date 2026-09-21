import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "UNRULENT — Indie Dev Studio";
const description =
  "UNRULENT is an indie dev studio that builds small products end to end — idea, validation, development, marketing, and support. See what we're building now.";

export const metadata: Metadata = {
  metadataBase: new URL("https://unrulent.com"),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
        <header className="border-b border-zinc-200 px-6 py-4 dark:border-zinc-800 sm:px-8">
          <div className="mx-auto flex w-full max-w-3xl items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded bg-zinc-900 text-xs font-bold text-white dark:bg-zinc-50 dark:text-zinc-900">
              U
            </span>
            <span className="font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              UNRULENT
            </span>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
