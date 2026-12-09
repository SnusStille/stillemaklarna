"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { julia } from "@/app/config/julia";

/* The only thing outside the pinned video experience. It sits below the
   pin-spacer and fades in as it enters the viewport. */
export function Footer() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!root.current) return;

    const ctx = gsap.context(() => {
      /* Scrubbed rather than one-shot: the fade tracks the footer's entry
         below the released pin exactly, and reverses smoothly if the user
         scrolls back up into the walkthrough. Opacity only — a y-drift on
         the trigger itself would stretch the document and push the scrub's
         end past the reachable scroll range. */
      gsap.fromTo(
        root.current,
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            /* Only the footer's own height of scroll exists after the pin,
               so the fade must complete exactly when the document ends. */
            start: "top bottom",
            end: "bottom bottom",
            scrub: true,
          },
        }
      );
    }, root);

    // The pin-spacer is created after mount; make sure our start position is
    // measured against the final layout.
    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={root}
      className="gutter grid min-h-20 grid-cols-1 items-center gap-6 border-t border-white/10 bg-charcoal py-6 text-white md:grid-cols-3"
    >
      <div className="flex flex-col gap-1">
        <span className="label text-white">{julia.name}</span>
        <span className="label text-concrete">{julia.role}</span>
        <a
          className="mt-2 font-ui text-[11px] text-concrete transition-colors duration-300 hover:text-white/75"
          href={julia.links.stilledev}
          target="_blank"
          rel="noreferrer"
        >
          Developed by Stilledev
        </a>
      </div>

      <div className="flex flex-col gap-2 text-center text-sm text-white/85 md:items-center">
        <a href={`tel:${julia.contact.phoneHref}`}>{julia.contact.phone}</a>
        <a href={`mailto:${julia.contact.email}`}>{julia.contact.email}</a>
      </div>

      <div className="flex flex-wrap justify-start gap-x-6 gap-y-3 md:justify-end">
        <a href={julia.links.booli} target="_blank" rel="noreferrer" className="label text-white transition-opacity hover:opacity-60">
          Kundomdömen
        </a>
        <a href={julia.links.official} target="_blank" rel="noreferrer" className="label text-white transition-opacity hover:opacity-60">
          Mäklarprofil
        </a>
      </div>

      <p className="border-t border-white/10 pt-5 text-xs leading-relaxed text-white/70 md:col-span-3">
        Detta är Julia Stilles personliga presentationssida och inte en officiell
        webbplats för SkandiaMäklarna. Information om mäklartjänster och aktuella
        bostäder finns på hennes officiella mäklarprofil.
      </p>
    </footer>
  );
}
