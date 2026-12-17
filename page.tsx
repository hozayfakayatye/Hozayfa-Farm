import Experience from "@/components/Experience";
import { ContentSection } from "@/components/ui/SectionContent";
import { LOCATIONS } from "@/lib/game";
import { PROFILE } from "@/lib/content";

/**
 * The server-rendered <noscript>/SEO fallback: all portfolio content is present in the HTML,
 * even before (or without) the 3D experience loading.
 */
export default function Page() {
  return (
    <>
      <Experience />
      <div className="sr-only">
        <h1>
          {PROFILE.siteTitle} — {PROFILE.name}, {PROFILE.title}
        </h1>
        <p>{PROFILE.tagline}</p>
        {LOCATIONS.map((l) => (
          <ContentSection key={l.id} id={l.id} domId={`seo-${l.id}`} bare />
        ))}
      </div>
    </>
  );
}
