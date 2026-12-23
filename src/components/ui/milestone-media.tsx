import { useReducedMotion } from "framer-motion";
import type { BuildEntryData } from "@/data/portfolio";

type Milestone = NonNullable<BuildEntryData["milestone"]>;

/**
 * The photo and, when there is one, the portrait clip of a build milestone,
 * side by side at one height. Column widths follow the two aspect ratios
 * (9:16 clip, 4:3 photo => 27:64), so both cells line up without cropping.
 *
 * The clip loops muted when motion is allowed and always keeps its controls,
 * so it can be paused. It is silent, so its description is shown as text.
 */
export function MilestoneMedia({ milestone, onGraphite = false }: { milestone: Milestone; onGraphite?: boolean }) {
  const reduce = useReducedMotion();
  const { photo, video } = milestone;
  const caption = onGraphite ? "text-graphite-ink-2" : "text-ink-2";
  const focus = onGraphite ? "focus-visible:outline-graphite-ink" : "focus-visible:outline-ink";

  return (
    <figure>
      <div className={`grid gap-3 ${video ? "grid-cols-[27fr_64fr]" : "grid-cols-1"}`}>
        {video && (
          <div className="relative aspect-[9/16] overflow-hidden bg-graphite-2">
            <video
              src={video.src}
              poster={video.poster}
              controls
              muted
              playsInline
              loop={!reduce}
              autoPlay={!reduce}
              preload={reduce ? "none" : "metadata"}
              aria-label={video.label}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        )}
        <a
          href={photo.src}
          target="_blank"
          rel="noopener noreferrer"
          className={`block relative aspect-[4/3] overflow-hidden group bg-graphite-2 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${focus}`}
        >
          <img
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
          <span className="sr-only"> (opens full size in a new tab)</span>
        </a>
      </div>
      <figcaption className={`text-[15px] leading-relaxed mt-2 ${caption}`}>
        {photo.caption}
        {video && <> {video.description}</>}
      </figcaption>
    </figure>
  );
}
