import Link from "next/link";
import { site } from "@/content/site";

const nav = [
  { href: "/#work", label: "The Wall" },
  { href: "/#craft", label: "What we do" },
  { href: "/#rules", label: "Rules" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b-2 border-chalk/10 bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="shrink-0" aria-label="UNRULENT home">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
          <img
            src="/brand/logo.svg"
            alt="UNRULENT"
            width={160}
            height={44}
            className="h-9 w-auto sm:h-10"
          />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="poster text-lg tracking-wide text-chalk/80 transition-colors hover:text-gold"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/#contact" className="btn-spray px-4! py-2! text-base!">
          Start a project
        </Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="asphalt border-t-4 border-purp">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
        <img
          src="/brand/logo.svg"
          alt="UNRULENT"
          width={200}
          height={55}
          className="h-12 w-auto"
        />
        <p className="tag text-center text-chalk/60">
          No rules were followed in the making of this website.
        </p>
        <address className="text-center text-sm leading-6 text-chalk/70 not-italic sm:text-right">
          © {new Date().getFullYear()} {site.legal.businessName}
          <br />
          {site.legal.address}
          <br />
          <a
            href={`mailto:${site.email}`}
            className="underline underline-offset-4 transition-colors hover:text-gold"
          >
            {site.email}
          </a>
          <br />
          KvK {site.legal.kvk} · BTW {site.legal.vat}
          <br />
          <Link
            href="/privacy"
            className="underline underline-offset-4 transition-colors hover:text-gold"
          >
            Privacy
          </Link>
        </address>
      </div>
    </footer>
  );
}
