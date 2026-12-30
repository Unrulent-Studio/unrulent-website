import type { Metadata } from "next";
import { site } from "@/content/site";
import { tornEdges } from "@/lib/rough";

export const metadata: Metadata = {
  title: "Privacy | UNRULENT",
  description:
    "What unrulent.com does with your data. Short version: as little as possible.",
  alternates: { canonical: "/privacy" },
};

/** Change this whenever the text below changes. */
const updated = "30 December 2026";

const link = "font-medium underline underline-offset-4 hover:text-purp-deep";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10">
      <h2 className="poster text-3xl">{title}</h2>
      <div className="mt-3 flex flex-col gap-4 leading-8 text-ink/85">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPage() {
  const email = (
    <a href={`mailto:${site.email}`} className={link}>
      {site.email}
    </a>
  );
  return (
    <article className="wall py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <p className="tag text-xl text-gold sm:text-2xl">
          The one rule we don&apos;t bend
        </p>
        <h1 className="poster glow-purp mt-2 text-7xl sm:text-8xl">Privacy</h1>

        <div className="mt-12 drop-shadow-[0_18px_22px_rgb(0_0_0/0.6)]">
          <div
            className="paper px-7 py-12 text-lg sm:px-12 sm:py-14"
            style={{ clipPath: tornEdges(91, 1, 22) }}
          >
            <p className="tag text-2xl leading-tight text-purp-deep">
              Short version: no accounts, no ads, no tracking cookies. If you
              email us, we use your email to answer you.
            </p>

            <Section title="Who we are">
              <p>
                {site.legal.businessName} is responsible for the personal data
                described here. You&apos;ll find us at {site.legal.address}, KvK{" "}
                {site.legal.kvk}. Questions about privacy go to {email}.
              </p>
              <p>
                This page is about unrulent.com. Our games and apps run on their
                own addresses and can work differently. Data Tycoon is hosted by
                itch.io, which has its own privacy policy.
              </p>
            </Section>

            <Section title="When you visit this site">
              <p>
                <strong>Delivering the site.</strong> Your browser sends your IP
                address and technical details, such as your browser type and the
                page you want. Without those, no website can load. The site
                reaches you through Cloudflare, which also protects it against
                attacks, and runs on a server at a hosting provider. We
                don&apos;t keep visitor logs on our own web server.
              </p>
              <p>
                <strong>Counting visits.</strong> We use Cloudflare Web
                Analytics to see how many people visit, which pages they open,
                where they came from and how fast the site loads. It
                doesn&apos;t use cookies and we can&apos;t see who you are.
              </p>
              <p>
                <strong>Cookies.</strong> We don&apos;t set any. Cloudflare may
                set a strictly necessary one if it has to check that a visitor
                isn&apos;t a bot. Fonts, images and videos come from our own
                site.
              </p>
              <p>
                We do this because we have a legitimate interest in a site that
                is safe, works well and gets better (article 6(1)(f) GDPR).
              </p>
            </Section>

            <Section title="When you email us">
              <p>
                We get your email address, your name if you share it, and
                whatever you write. We use it to answer you, and to prepare or
                carry out a project if you want one (article 6(1)(b) GDPR). For
                all other messages, our legitimate interest is replying to you
                (article 6(1)(f) GDPR).
              </p>
              <p>
                We delete messages no later than two years after our last
                contact. If we do business together, Dutch tax law makes us keep
                invoices and related records for seven years (article 6(1)(c)
                GDPR).
              </p>
            </Section>

            <Section title="Who else sees it">
              <p>
                Only companies that help us run things: Cloudflare, our hosting
                provider and our email provider. We don&apos;t sell your data or
                share it for advertising. We may have to hand over data if the
                law requires it.
              </p>
              <p>
                Cloudflare is a US company, so data can be processed outside the
                EU. It relies on the EU-US Data Privacy Framework and the
                EU&apos;s standard contractual clauses for that. More in{" "}
                <a
                  href="https://www.cloudflare.com/privacypolicy/"
                  target="_blank"
                  rel="noopener"
                  className={link}
                >
                  Cloudflare&apos;s privacy policy
                </a>
                .
              </p>
            </Section>

            <Section title="Your rights">
              <p>
                You can ask us to show, correct, delete, restrict or transfer
                your data, and you can object to how we use it. Email {email}{" "}
                and we&apos;ll answer within a month. You don&apos;t have to
                give us any data, but we can&apos;t reply without an address to
                reply to. We don&apos;t make automated decisions about you.
              </p>
              <p>
                Not happy with how we handle it? You can complain to the Dutch
                data protection authority, the{" "}
                <a
                  href="https://www.autoriteitpersoonsgegevens.nl/"
                  target="_blank"
                  rel="noopener"
                  className={link}
                >
                  Autoriteit Persoonsgegevens
                </a>
                .
              </p>
            </Section>

            <p className="mt-12 text-base text-ink/70">
              Last updated: {updated}. If something changes, we change this
              page.
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
