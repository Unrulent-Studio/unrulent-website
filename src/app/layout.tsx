import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  weight: ["700"],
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
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
        <header className="border-b border-zinc-200 px-6 py-4 dark:border-zinc-800 sm:px-8">
          <div className="mx-auto flex w-full max-w-3xl items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, swapped by theme */}
            <img
              src="/logo-mark-on-light.svg"
              alt=""
              className="h-6 w-6 dark:hidden"
            />
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, swapped by theme */}
            <img
              src="/logo-mark-on-dark.svg"
              alt=""
              className="hidden h-6 w-6 dark:block"
            />
            <span className="font-heading font-bold tracking-tight text-[#0E0E10] dark:text-[#F7F5F0]">
              UNRULENT
            </span>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
