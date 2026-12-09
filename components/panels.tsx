"use client";

import { julia } from "@/app/config/julia";

/* Shared panel content — rendered inside the pinned desktop experience
   and the normally-scrolled mobile layout. `animated` marks the variants
   whose accents (underline draw, count-up) are driven by GSAP on desktop;
   the mobile layout renders them settled. */

function scrollToProgress(progress: number, anchor: string) {
  if (document.querySelector('[data-experience="mobile"]')) {
    document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth" });
    return;
  }
  window.scrollTo({ top: progress * 6 * window.innerHeight, behavior: "smooth" });
}

const actionClass =
  "label inline-flex items-center gap-2 border-b border-white/45 pb-2 text-white transition-opacity duration-300 hover:opacity-60";

export function NameContent({ heading = true }: { heading?: boolean }) {
  /* The preloader renders the same lockup, but the document's one <h1>
     belongs to the experience itself. */
  const Tag = heading ? "h1" : "div";
  return (
    <>
      <Tag className="display text-hero leading-[0.95]">Julia Stille</Tag>
      <p className="label mt-8 text-white/95">{julia.title}</p>
      <p className="mx-auto mt-5 max-w-[42ch] text-base leading-relaxed text-white/95">
        {julia.intro}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-4">
        <a className={actionClass} href={`mailto:${julia.contact.email}`}>
          Kontakta mig
        </a>
        <a
          className={actionClass}
          href="#about"
          onClick={(event) => {
            event.preventDefault();
            scrollToProgress(0.245, "about");
          }}
        >
          Lär känna mig
        </a>
      </div>
    </>
  );
}

export function PhilosophyContent({ animated }: { animated: boolean }) {
  return (
    <>
      <h2 className="display text-title">Din bostadsaffär. Mitt engagemang.</h2>
      <span
        className={`mt-5 block h-px w-full bg-white/80 ${
          animated ? "draw-line scale-x-0" : ""
        }`}
      />
      <p className="mt-6 max-w-[38ch] text-base leading-relaxed text-white/95">
        {julia.about}
      </p>
      <p className="label mt-6 text-white/85">
        Verksam i {julia.areas.join(" · ")}
      </p>
    </>
  );
}

export function StatsContent() {
  return (
    <div className="flex flex-col gap-7">
      <div>
        <span className="label block text-white/95">Engagemang i varje affär</span>
        <h2 className="display mt-3 text-title">Resultat som skapar förtroende.</h2>
      </div>
      <span className="block h-px w-full bg-white/70" />
      <p className="max-w-[38ch] text-base leading-relaxed text-white/95">
        Varje bostadsaffär har sina förutsättningar. Ta del av aktuella omdömen
        och information direkt från Julias mäklarprofiler.
      </p>
      <a
        href={julia.links.booli}
        target="_blank"
        rel="noreferrer"
        className={actionClass}
      >
        Läs kundomdömen på Booli <span aria-hidden="true">↗</span>
      </a>
      <p className="label text-white/75">Källor senast kontrollerade {julia.sourceChecked}</p>
    </div>
  );
}

export function WorksContent() {
  return (
    <div className="grid gap-8 md:grid-cols-2 md:gap-12">
      <section aria-labelledby="reviews-heading">
        <p className="label text-white/85">Kundernas upplevelser</p>
        <h2 id="reviews-heading" className="display mt-3 text-title">
          Förtroende som betyder något.
        </h2>
        <p className="mt-5 max-w-[36ch] text-base leading-relaxed text-white/95">
          Läs omdömen och lär känna Julia via hennes professionella profiler.
        </p>
        <div className="mt-6 flex flex-wrap gap-x-7 gap-y-4">
          <a className={actionClass} href={julia.links.booli} target="_blank" rel="noreferrer">
            Läs kundomdömen <span aria-hidden="true">↗</span>
          </a>
          <a className={actionClass} href={julia.links.hemnet} target="_blank" rel="noreferrer">
            Se mäklarprofil <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
      <section aria-labelledby="homes-heading" className="border-t border-white/20 pt-7 md:border-l md:border-t-0 md:pl-10 md:pt-0">
        <p className="label text-white/85">Bostäder</p>
        <h2 id="homes-heading" className="display mt-3 text-title">
          Hitta ditt nästa hem.
        </h2>
        <p className="mt-5 max-w-[36ch] text-base leading-relaxed text-white/95">
          Aktuella bostäder och tidigare försäljningar finns på de officiella
          mäklarprofilerna.
        </p>
        <div className="mt-6 flex flex-col items-start gap-4">
          <a className={actionClass} href={julia.links.official} target="_blank" rel="noreferrer">
            Se aktuella bostäder <span aria-hidden="true">↗</span>
          </a>
          <a className={actionClass} href={julia.links.booli} target="_blank" rel="noreferrer">
            Se tidigare försäljningar <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </div>
  );
}

export function ContactContent() {
  return (
    <>
      <p className="label text-white/85">Julia Stille · {julia.role}</p>
      <h2 className="display mt-3 text-title">Låt oss prata om ditt nästa steg.</h2>
      <p className="mt-5 text-base text-white/95">Helsingborg och nordvästra Skåne</p>
      <div className="mt-8 flex flex-wrap gap-x-8 gap-y-5">
        <a className={actionClass} href={`tel:${julia.contact.phoneHref}`}>
          Ring Julia
        </a>
        <a className={actionClass} href={`mailto:${julia.contact.email}`}>
          Skicka e-post
        </a>
        <a className={actionClass} href={julia.links.official} target="_blank" rel="noreferrer">
          Boka en värdering <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="mt-8 flex flex-col gap-1 text-base text-white/90">
        <a href={`tel:${julia.contact.phoneHref}`}>{julia.contact.phone}</a>
        <a href={`mailto:${julia.contact.email}`}>{julia.contact.email}</a>
      </div>
    </>
  );
}
