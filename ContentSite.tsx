"use client";

import { LOCATIONS } from "@/lib/game";
import { PROFILE } from "@/lib/content";
import { useStore } from "@/lib/store";
import { ContentSection } from "./SectionContent";

/** The "no gameplay needed" version: a normal, fast, accessible scrolling portfolio. */
export function ContentSite() {
  const returnToFarm = useStore((s) => s.returnToFarm);
  const ready = useStore((s) => s.ready);

  return (
    <div className="min-h-screen bg-gradient-to-b from-ink to-ink2">
      <header className="sticky top-0 z-30 border-b border-cream/10 bg-ink/85 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-3">
          <a href="#entrance" className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gold font-display text-sm font-bold text-ink">{PROFILE.initials}</span>
            <span className="font-display font-semibold tracking-wide">{PROFILE.siteTitle}</span>
          </a>
          <nav aria-label="Portfolio sections" className="order-3 flex w-full gap-1 overflow-x-auto text-sm sm:order-none sm:w-auto">
            {LOCATIONS.map((l) => (
              <a key={l.id} href={`#${l.id}`} className="whitespace-nowrap rounded-full px-3 py-1.5 text-cream/75 transition hover:bg-cream/10 hover:text-gold">
                {l.section.split(" ")[0]}
              </a>
            ))}
          </nav>
          <button onClick={returnToFarm} className="btn-gold rounded-full px-5 py-2 text-sm">
            {ready ? "Enter the farm 🚜" : "Enter the farm"}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-24 px-5 py-16 sm:py-24">
        {LOCATIONS.map((l, i) => (
          <ContentSection key={l.id} id={l.id} headingLevel={i === 0 ? 1 : 2} />
        ))}
      </main>

      <footer className="border-t border-cream/10 px-5 py-8 text-center text-sm text-cream/55">
        © 2026 {PROFILE.name} · {PROFILE.tagline}
      </footer>
    </div>
  );
}
