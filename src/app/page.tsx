import { Drips } from "@/components/Drips";
import { Marquee } from "@/components/Marquee";
import { ProjectPoster } from "@/components/ProjectPoster";
import { SprayWall } from "@/components/SprayWall";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { tornEdges } from "@/lib/rough";

const nav = [
  { href: "#work", label: "The Wall" },
  { href: "#craft", label: "What we do" },
  { href: "#rules", label: "Rules" },
];

const crafts = [
  {
    no: "01",
    title: "Custom software",
    line: "Shaped exactly like your problem.",
    body: "Internal tools, automations, integrations and all the weird stuff off-the-shelf software won't do. We build it to fit, then we make it fast.",
    tint: "bg-gold",
  },
  {
    no: "02",
    title: "Web apps",
    line: "Fast. Installable. Actually fun.",
    body: "From the first sketch to the server it runs on: web apps that load before you blink, work on any phone and don't need an app store.",
    tint: "bg-ice",
  },
  {
    no: "03",
    title: "Games",
    line: "Systems with teeth.",
    body: "Our own titles and yours. Tycoons, management sims and satire that bites, built in Godot and for the browser, with the polish games deserve.",
    tint: "bg-hot",
  },
];

const rules = [
  {
    title: "No templates.",
    body: "Every project starts from a blank wall. No themes, no copy-paste, no ‘it's how it's done’.",
  },
  {
    title: "Ruthless about details.",
    body: "If it can be tighter, faster or funnier, it isn't done yet.",
  },
  {
    title: "The extra coat.",
    body: "Every piece gets a touch of creativity nobody asked for. That's the signature. That's the point.",
  },
  {
    title: "Ship it.",
    body: "A finished piece on the wall beats a perfect sketch in a notebook.",
  },
  {
    title: "We stick around.",
    body: "Launch day isn't the end. We keep it running, fix it fast and make it louder.",
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1 overflow-x-clip">
        <Hero />

        <div className="relative z-10 -mx-10 -my-7 -rotate-2">
          <Marquee
            words={[
              "Custom software",
              "Web apps",
              "Games",
              "No templates",
              "No boring",
              "Built loud",
            ]}
          />
        </div>

        <Work />

        <Craft />

        <div className="relative z-10 -mx-10 -my-7 rotate-1">
          <Marquee
            tone="purp"
            reverse
            words={[
              "Ruthless development",
              "Extra coat included",
              "Shipped, not sketched",
              "Unrulent since day one",
            ]}
          />
        </div>

        <Rules />

        <Contact />
      </main>
      <Footer />
    </>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b-2 border-chalk/10 bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="shrink-0" aria-label="UNRULENT, back to top">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
          <img
            src="/brand/unrulent-logo.webp"
            alt="UNRULENT"
            width={160}
            height={44}
            className="h-9 w-auto sm:h-10"
          />
        </a>
        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="poster text-lg tracking-wide text-chalk/80 transition-colors hover:text-gold"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn-spray px-4! py-2! text-base!">
          Start a project
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <SprayWall className="wall overflow-hidden">
      <div
        id="top"
        className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col items-center justify-center px-4 pt-16 pb-28 text-center sm:px-6"
      >
        <p className="sticker -rotate-3 bg-ink/70 text-sm text-gold sm:text-base">
          <span aria-hidden>✱</span> Development studio{" "}
          <span aria-hidden>✱</span>
        </p>

        <h1 className="mt-8 w-full">
          <span className="sr-only">UNRULENT</span>
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, LCP image */}
          <img
            src="/brand/unrulent-logo.webp"
            alt=""
            width={2000}
            height={547}
            fetchPriority="high"
            draggable={false}
            className="animate-spray-in mx-auto w-full max-w-5xl drop-shadow-[0_0_40px_rgb(161_0_255/0.45)]"
          />
        </h1>

        <p className="poster mt-10 max-w-4xl text-4xl text-chalk sm:text-6xl lg:text-7xl">
          We don&apos;t follow the rules.
          <br />
          <span className="text-gold glow-gold">We follow through.</span>
        </p>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-chalk/80 sm:text-xl">
          Custom software, web apps and games, built ruthlessly well, with the
          extra coat of creativity nobody asked for and everybody notices.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href="#work" className="btn-spray">
            See the wall <span aria-hidden>↓</span>
          </a>
          <a href="#contact" className="btn-ghost">
            Bring us your idea
          </a>
        </div>
      </div>

      {/* stickers slapped on the wall */}
      <span
        aria-hidden
        className="sticker animate-wobble absolute top-24 left-[6%] hidden bg-hot text-ink lg:inline-flex"
        style={{ ["--r" as string]: "-12deg" }}
      >
        No templates
      </span>
      <span
        aria-hidden
        className="sticker animate-wobble absolute top-40 right-[7%] hidden bg-ice text-ink lg:inline-flex"
        style={{ ["--r" as string]: "9deg", animationDelay: "1.5s" }}
      >
        Built loud
      </span>
      <span
        aria-hidden
        className="tag absolute bottom-24 left-[5%] hidden -rotate-6 text-3xl text-chalk/25 xl:block"
      >
        rules are just
        <br />
        suggestions
      </span>
    </SprayWall>
  );
}

function SectionTitle({
  kicker,
  children,
  dripColor = "var(--color-purp)",
  seed = 1,
}: {
  kicker: string;
  children: React.ReactNode;
  dripColor?: string;
  seed?: number;
}) {
  return (
    <div className="mb-16">
      <p className="tag text-xl text-gold sm:text-2xl">{kicker}</p>
      <h2 className="relative mt-2 inline-block">
        <span className="poster glow-purp block text-6xl sm:text-8xl">
          {children}
        </span>
        <Drips color={dripColor} seed={seed} count={7} maxLength={45} />
      </h2>
    </div>
  );
}

function Work() {
  return (
    <section id="work" className="wall-dim relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionTitle kicker="Everything we've put up so far" seed={3}>
            The Wall
          </SectionTitle>
          <p className="mb-16 max-w-md text-lg leading-8 text-chalk/75">
            Games, web apps and the occasional thing that doesn&apos;t fit in a
            box. Every piece built in-house, every one with our tag on it. More
            going up all the time.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectPoster key={project.slug} project={project} index={i} />
          ))}

          <a
            href="#contact"
            className="group relative flex min-h-80 rotate-1 flex-col items-center justify-center gap-4 rounded-sm border-4 border-dashed border-chalk/30 p-10 text-center transition hover:rotate-0 hover:border-gold md:col-span-2"
          >
            <span className="tag text-2xl text-chalk/60 group-hover:text-gold">
              Reserved space
            </span>
            <span className="poster text-5xl text-chalk sm:text-7xl">
              Your project <span className="text-gold">here</span>
            </span>
            <span className="max-w-md text-chalk/70">
              The wall&apos;s got room. Got an idea that doesn&apos;t fit
              anyone&apos;s brief? Good. That&apos;s our kind of brief.
            </span>
            <span className="poster mt-2 text-xl text-gold underline decoration-wavy underline-offset-8">
              Claim this spot →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Craft() {
  return (
    <section
      id="craft"
      className="asphalt relative overflow-hidden py-28 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle
          kicker="Three cans, one crew"
          dripColor="var(--color-gold)"
          seed={8}
        >
          What we do
        </SectionTitle>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {crafts.map((c, i) => (
            <div
              key={c.title}
              className="drop-shadow-[0_14px_18px_rgb(0_0_0/0.55)]"
              style={{ rotate: ["-1.5deg", "1deg", "-0.5deg"][i] }}
            >
              <div
                className="paper h-full p-7 pb-9"
                style={{ clipPath: tornEdges(i + 40, 1.8, 14) }}
              >
                <div className="flex items-start justify-between">
                  <span className={`poster px-2 text-5xl ${c.tint}`}>
                    {c.no}
                  </span>
                  <span aria-hidden className="tag text-4xl text-ink/15">
                    ✱
                  </span>
                </div>
                <h3 className="poster mt-6 text-4xl">{c.title}</h3>
                <p className="tag mt-2 text-xl text-purp-deep">{c.line}</p>
                <p className="mt-4 leading-7 text-ink/80">{c.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Rules() {
  return (
    <section
      id="rules"
      className="wall relative overflow-hidden py-28 sm:py-36"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <p className="tag text-xl text-gold sm:text-2xl">
          The only ones we keep
        </p>
        <h2 className="poster mt-2 text-6xl sm:text-8xl">
          House{" "}
          <span className="relative inline-block">
            <span className="outline-text">rules</span>
            <svg
              aria-hidden
              viewBox="0 0 300 60"
              preserveAspectRatio="none"
              className="absolute inset-x-[-6%] top-1/2 h-[45%] w-[112%] -translate-y-1/2"
            >
              <path
                d="M4 40 C 70 22, 150 44, 296 14"
                fill="none"
                stroke="var(--color-hot)"
                strokeWidth="11"
                strokeLinecap="round"
              />
            </svg>
          </span>{" "}
          <span className="text-gold glow-gold">habits</span>
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-chalk/75">
          Unrulent doesn&apos;t mean careless. It means we skip the rules that
          make software boring, and get religious about the ones that make it
          good.
        </p>

        <ol className="mt-16 flex flex-col">
          {rules.map((r, i) => (
            <li
              key={r.title}
              className="grid grid-cols-[4rem_1fr] items-baseline gap-4 border-t-2 border-dashed border-chalk/15 py-7 sm:grid-cols-[7rem_1fr]"
            >
              <span
                className="tag text-4xl text-purp sm:text-6xl"
                style={{ textShadow: "2px 2px 0 #000" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="poster text-3xl sm:text-4xl">{r.title}</h3>
                <p className="mt-2 max-w-2xl text-lg leading-8 text-chalk/75">
                  {r.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gold py-28 text-ink sm:py-36"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-60"
        style={{ backgroundImage: "url(/textures/grain.svg)" }}
      />
      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
        <p className="tag text-2xl text-purp-deep sm:text-3xl">
          Got a blank wall?
        </p>
        <h2 className="poster mx-auto mt-4 max-w-4xl text-6xl sm:text-8xl lg:text-9xl">
          Let&apos;s paint something loud.
        </h2>
        <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 font-medium text-ink/80 sm:text-xl">
          Bring a full brief or just a napkin sketch. Tell us what you want
          built and we&apos;ll tell you how we&apos;d make it better than you
          imagined.
        </p>
        <a
          href={`mailto:${site.email}`}
          className="poster mt-12 inline-flex normal-case items-center gap-3 bg-ink px-8 py-5 text-2xl text-gold shadow-[8px_8px_0_var(--color-purp)] transition hover:-translate-y-1 hover:-rotate-1 hover:shadow-[12px_12px_0_var(--color-purp)] sm:text-4xl"
        >
          {site.email}
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="asphalt border-t-4 border-purp">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
        <img
          src="/brand/unrulent-logo.webp"
          alt="UNRULENT"
          width={200}
          height={55}
          className="h-12 w-auto"
        />
        <p className="tag text-center text-chalk/60">
          No rules were followed in the making of this website.
        </p>
        <p className="text-sm text-chalk/50">
          © {new Date().getFullYear()} UNRULENT
        </p>
      </div>
    </footer>
  );
}
