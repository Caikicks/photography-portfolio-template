import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { siteContent } from "@/data/site";

export default function Home() {
  const { studio, navigation, portfolio, about, contact } = siteContent;

  return (
    <main className="min-h-screen bg-ink text-bone">
      <header className="fixed left-0 right-0 top-0 z-50 border-b fine-border bg-ink/55 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          <a href="#home" className="text-sm font-semibold tracking-[0.22em]">
            {studio.name}
          </a>
          <div className="hidden items-center gap-8 text-xs uppercase tracking-[0.18em] text-bone/72 md:flex">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition hover:text-bone"
              >
                {item.label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="inline-flex h-9 w-9 items-center justify-center border fine-border text-bone transition hover:bg-bone hover:text-ink"
            aria-label="Open contact section"
            title="Contact"
          >
            <ArrowUpRight size={17} />
          </a>
        </nav>
      </header>

      <section
        id="home"
        className="relative flex min-h-screen items-end overflow-hidden px-5 pb-10 pt-28 md:px-8 md:pb-14"
      >
        <Image
          src={studio.heroImage}
          alt="Black and white photographer studio scene"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="image-treatment object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/38 to-ink/20" />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.34em] text-bone/70">
              {studio.location}
            </p>
            <h1 className="max-w-5xl font-display text-6xl leading-none text-balance sm:text-7xl md:text-8xl lg:text-9xl">
              {studio.name}
            </h1>
          </div>
          <div className="max-w-xl border-t fine-border pt-6 lg:justify-self-end">
            <p className="text-xl leading-relaxed text-bone md:text-2xl">
              {studio.tagline}
            </p>
            <p className="mt-5 max-w-md text-sm leading-7 text-bone/62">
              {studio.intro}
            </p>
          </div>
        </div>
      </section>

      <section id="portfolio" className="px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-6 border-b fine-border pb-8 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.28em] text-bone/48">
                Selected work
              </p>
              <h2 className="font-display text-5xl leading-none md:text-7xl">
                Portfolio
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-bone/58">
              An edited archive of commissioned work, personal studies, and
              atmosphere-driven visual essays.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {portfolio.map((project, index) => (
              <article
                key={project.title}
                className={`group relative min-h-[420px] overflow-hidden border fine-border bg-smoke ${
                  index === 0 || index === 3 ? "md:col-span-2" : ""
                }`}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  unoptimized
                  sizes={
                    index === 0 || index === 3
                      ? "(min-width: 1024px) 66vw, (min-width: 768px) 100vw, 100vw"
                      : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  }
                  className="image-treatment object-cover opacity-78 transition duration-700 group-hover:scale-105 group-hover:opacity-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/86 via-ink/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <div className="mb-4 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-bone/62">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="font-display text-4xl leading-tight md:text-5xl">
                    {project.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="border-y fine-border px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="relative aspect-[4/5] overflow-hidden bg-smoke">
            <Image
              src={about.image}
              alt="Photographer preparing a camera in monochrome studio light"
              fill
              unoptimized
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="image-treatment object-cover opacity-82"
            />
          </div>
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.28em] text-bone/48">
              {about.eyebrow}
            </p>
            <h2 className="font-display text-5xl leading-[0.98] text-balance md:text-7xl">
              {about.headline}
            </h2>
            <p className="mt-8 max-w-2xl text-base leading-8 text-bone/65 md:text-lg">
              {about.body}
            </p>
            <div className="mt-12 grid grid-cols-3 border-y fine-border">
              {about.stats.map((stat) => (
                <div key={stat.label} className="border-r fine-border py-7 last:border-r-0">
                  <div className="font-display text-4xl md:text-5xl">{stat.value}</div>
                  <div className="mt-2 text-xs uppercase tracking-[0.18em] text-bone/48">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="mb-5 text-xs uppercase tracking-[0.28em] text-bone/48">
                Contact
              </p>
              <h2 className="font-display text-6xl leading-none text-balance md:text-8xl">
                {contact.cta}
              </h2>
            </div>
            <div className="space-y-4 text-sm text-bone/70">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center justify-between border-b fine-border py-5 transition hover:text-bone"
              >
                <span className="inline-flex items-center gap-3">
                  <Mail size={18} />
                  {contact.email}
                </span>
                <ArrowUpRight size={17} />
              </a>
              <a
                href={`tel:${contact.phone.replaceAll(" ", "")}`}
                className="flex items-center justify-between border-b fine-border py-5 transition hover:text-bone"
              >
                <span className="inline-flex items-center gap-3">
                  <Phone size={18} />
                  {contact.phone}
                </span>
                <ArrowUpRight size={17} />
              </a>
              <div className="flex items-center gap-3 border-b fine-border py-5">
                <MapPin size={18} />
                {contact.address}
              </div>
            </div>
          </div>
          <footer className="mt-24 flex flex-col justify-between gap-5 border-t fine-border pt-8 text-xs uppercase tracking-[0.18em] text-bone/42 md:flex-row">
            <span>{studio.name}</span>
            <span>Photography / Direction / Image Systems</span>
          </footer>
        </div>
      </section>
    </main>
  );
}
