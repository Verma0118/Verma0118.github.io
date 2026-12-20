import { useState } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { ModelViewerWrapper } from "@/components/ui/model-viewer-wrapper";

export type CarouselSlide = {
  label: string;
  title: string;
  description: string;
  tags: string[];
  glbFileUrl: string;
  /** Optional heading the model tabs are grouped under. */
  group?: string;
};

interface ProjectCarouselProps {
  organization: string;
  dateRange: string;
  slides: CarouselSlide[];
  link?: { href: string; label: string };
  /** The page's one bright moment. Turns on the Haylon accent rule and link. */
  featured?: boolean;
  /** A sub-card under a featured project: shorter plinth, smaller title. */
  compact?: boolean;
  /** Accessible name for the whole card; defaults to the first slide's title. */
  ariaLabel?: string;
  /** Sitting on a graphite band: plinth lifts to graphite-2, text goes light. */
  onGraphite?: boolean;
  /** Title level. 4 when the card sits under a "Currently working on" label. */
  headingLevel?: 3 | 4;
}

const arrow =
  "h-11 w-11 flex items-center justify-center border border-graphite-ink-2/50 text-graphite-ink hover:bg-graphite-ink hover:text-graphite transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-graphite-ink";

/**
 * A project with several models: a large graphite plinth carrying the 3D
 * viewer, and a narrow text column beside it. White PLA prints sit on the dark
 * ground so their form reads; the model list runs underneath as text tabs.
 */
export function ProjectCarousel({ organization, dateRange, slides, link, featured = false, compact = false, ariaLabel, onGraphite = false, headingLevel = 3 }: ProjectCarouselProps) {
  const Heading = headingLevel === 4 ? "h4" : "h3";
  const t = onGraphite
    ? { plinth: "bg-graphite-2", title: "text-graphite-ink", body: "text-graphite-ink-2", tabOn: "text-graphite-ink border-graphite-ink", tabOff: "text-graphite-ink-2 border-transparent hover:text-graphite-ink", focus: "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-graphite-ink", accent: "bg-haylon-light" }
    : { plinth: "bg-graphite", title: "text-ink", body: "text-ink-2", tabOn: "text-ink border-ink", tabOff: "text-ink-2 border-transparent hover:text-ink", focus: "focus-ring", accent: "bg-haylon" };
  const [i, setI] = useState(0);
  const slide = slides[i];
  const go = (n: number) => setI((n + slides.length) % slides.length);

  // Tabs grouped by slide.group, in order of first appearance. Ungrouped
  // carousels render as a single unlabeled row, exactly as before.
  const groups: { name?: string; items: { s: CarouselSlide; n: number }[] }[] = [];
  slides.forEach((s, n) => {
    const last = groups[groups.length - 1];
    if (last && last.name === s.group) last.items.push({ s, n });
    else groups.push({ name: s.group, items: [{ s, n }] });
  });

  return (
    <article
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
      aria-roledescription="carousel"
      aria-label={ariaLabel ?? slides[0].title}
    >
      <div className="lg:col-span-8">
        <div className={`relative ${t.plinth} text-graphite-ink-2 ${compact ? "h-[320px] md:h-[400px] lg:h-[460px]" : "h-[380px] md:h-[480px] lg:h-[600px]"}`}>
          <ModelViewerWrapper key={slide.glbFileUrl} src={slide.glbFileUrl} alt={slide.title} className="w-full h-full" />

          <div className="absolute left-4 bottom-4 z-20 flex gap-2">
            <button onClick={() => go(i - 1)} aria-label="Previous model" className={arrow}>
              <ChevronLeft className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button onClick={() => go(i + 1)} aria-label="Next model" className={arrow}>
              <ChevronRight className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>

        {groups.map((g) => (
          <div key={g.name ?? "models"} className="mt-3">
            {g.name && <p className={`text-[14px] ${t.body} mt-4 mb-0.5`} id={`grp-${g.name.replace(/\W+/g, "-")}`}>{g.name}</p>}
            <div
              className="flex flex-wrap gap-x-6 gap-y-1"
              role="tablist"
              {...(g.name ? { "aria-labelledby": `grp-${g.name.replace(/\W+/g, "-")}` } : { "aria-label": "Choose a model" })}
            >
              {g.items.map(({ s, n }) => (
                <button
                  key={s.label}
                  role="tab"
                  aria-selected={n === i}
                  onClick={() => setI(n)}
                  className={`h-10 text-[15px] border-b transition-colors ${t.focus} ${n === i ? t.tabOn : t.tabOff}`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="lg:col-span-4 lg:pt-2" aria-live="polite">
        {featured && <span aria-hidden="true" className={`block w-16 h-px ${t.accent} mb-6`} />}
        <p className={`text-[15px] ${t.body} mb-5 leading-relaxed`}>
          {organization}
          <br />
          {dateRange}
        </p>
        <Heading
          className={`${t.title} mb-5 leading-[1.08]`}
          style={{ fontSize: compact ? "clamp(1.5rem, 2vw, 1.75rem)" : "clamp(1.75rem, 2.6vw, 2.25rem)" }}
        >
          {slide.title}
        </Heading>
        <p className={`text-[18px] leading-relaxed ${t.body} mb-6`}>{slide.description}</p>
        <p className="tag-run mb-8" style={onGraphite ? { color: "var(--color-graphite-ink-2)" } : undefined}>
          <span className="sr-only">Tools: </span>
          {slide.tags.join(", ")}
        </p>
        {link && (
          <Link
            href={link.href}
            className={`group btn-outline btn-lg ${
              onGraphite ? (featured ? "btn-haylon-dark" : "btn-on-graphite") : `focus-ring ${featured ? "btn-haylon" : ""}`
            }`}
          >
            {link.label}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  );
}
