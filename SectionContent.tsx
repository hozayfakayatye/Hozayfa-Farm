import { LocId } from "@/lib/game";
import { PROFILE, SECTIONS, SOCIALS, Item } from "@/lib/content";
import { ContactForm } from "./ContactForm";

function ItemCard({ item }: { item: Item }) {
  return (
    <li
      className={`rounded-2xl p-5 ${
        item.placeholder ? "border border-dashed border-gold/60 bg-gold/5" : "border border-cream/12 bg-cream/[0.04]"
      }`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <h4 className="font-display text-lg font-semibold">{item.title}</h4>
        {item.placeholder && (
          <span className="rounded-full border border-gold/60 px-2 py-0.5 text-[11px] uppercase tracking-wider text-gold">Editable placeholder</span>
        )}
      </div>
      {item.meta && <p className="mt-0.5 text-sm text-cream/55">{item.meta}</p>}
      {item.text && <p className="mt-2 text-cream/80">{item.text}</p>}
      {item.tags && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {item.tags.map((t, i) => (
            <li key={i} className="rounded-full border border-cream/20 px-3 py-0.5 text-xs text-cream/70">
              {t}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

/** One portfolio section. Used inside the in-world panels, the normal scrolling site and the SEO fallback. */
export function ContentSection({
  id,
  headingLevel = 2,
  domId,
  bare = false,
}: {
  id: LocId;
  headingLevel?: 1 | 2;
  /** DOM id for anchors; pass a unique value when the same section is rendered more than once on a page. */
  domId?: string;
  /** Content only (no interactive form) — used for the hidden SEO copy. */
  bare?: boolean;
}) {
  const s = SECTIONS[id];
  const dom = domId ?? id;
  const H = headingLevel === 1 ? "h1" : "h2";
  return (
    <section id={dom} aria-labelledby={`h-${dom}`} className="scroll-mt-24">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">{s.eyebrow}</p>
      <H id={`h-${dom}`} className="mt-2 font-display text-3xl font-semibold leading-tight sm:text-4xl">
        {s.title}
      </H>
      {id === "entrance" && (
        <p className="mt-1 font-display text-xl text-leaf">
          {PROFILE.title}
        </p>
      )}
      {s.intro && <p className="mt-4 max-w-2xl text-lg text-cream/80">{s.intro}</p>}

      {s.groups?.map((g) => (
        <div key={g.heading} className="mt-8">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-cream/55">{g.heading}</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {g.items.map((it, i) => (
              <ItemCard key={i} item={it} />
            ))}
          </ul>
        </div>
      ))}

      {id === "market" && (
        <div className="mt-8 grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
          {bare ? <p className="text-cream/80">Use the contact options on this page.</p> : <ContactForm />}
          <ul className="grid content-start gap-3">
            {SOCIALS.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="block rounded-2xl border border-cream/12 bg-cream/[0.04] p-4 transition hover:border-gold"
                >
                  <span className="block text-xs uppercase tracking-widest text-cream/50">{c.label}</span>
                  <span className="break-all">{c.value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
