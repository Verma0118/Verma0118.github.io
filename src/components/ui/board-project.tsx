import { useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import type { BoardProject as Board } from "@/data/portfolio";
import { ImageTabs } from "@/components/ui/image-tabs";
import { ModelViewerWrapper } from "@/components/ui/model-viewer-wrapper";

/**
 * A circuit board, led by its 3D model. Text holds the narrow left column and
 * the visuals the wide right one. The first board has the section header beside
 * its model, and its title and write-up together beside the drawings; later
 * boards have no header, so their title moves up beside the model. The schematics are too fine to read at this size, so the full PDF
 * is always linked.
 */
export function BoardProject({ board, header }: { board: Board; header?: ReactNode }) {
  const headingId = `board-${board.id}`;
  // Close enough to fill the wide plinth; further back on phones, where the
  // turning corners would otherwise leave the frame.
  const [orbit] = useState(() => `25deg 42deg ${window.innerWidth < 768 ? 104 : 88}%`);
  const title = (
    <div>
      <p className="text-[15px] text-ink-2 mb-3">{board.context}, {board.dateRange}</p>
      <h4 id={headingId} className="text-ink leading-[1.08] mb-4" style={{ fontSize: "clamp(1.75rem, 2.6vw, 2.25rem)" }}>
        {board.title}
      </h4>
      <p className="tag-run"><span className="sr-only">Tools: </span>{board.tags.join(", ")}</p>
    </div>
  );
  return (
    <article aria-labelledby={headingId} className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-8 lg:gap-y-12">
      <div className="lg:col-span-4">{header || title}</div>
      <div className="lg:col-span-8 h-[380px] md:h-[520px] lg:h-[640px] bg-graphite text-graphite-ink-2">
        <ModelViewerWrapper src={board.glbFileUrl} alt={board.modelAlt} cameraOrbit={orbit} cameraTarget={board.cameraTarget} className="w-full h-full" />
      </div>

      {/* Centred on the drawing itself: the bottom padding matches the tab row. */}
      <div className="lg:col-span-4 max-w-[65ch] lg:self-center lg:pb-12">
        {header && <div className="mb-6">{title}</div>}
        <p className="text-[18px] leading-relaxed text-ink-2 mb-4">{board.description}</p>
        <p className="text-[18px] leading-relaxed text-ink mb-8">{board.status}</p>
        <a href={board.schematicPdfUrl} target="_blank" rel="noopener noreferrer" className="group btn-outline focus-ring">
          Full schematic (PDF)
          <span className="sr-only">, {board.title}, opens in a new tab</span>
          <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
        </a>
      </div>
      <ImageTabs images={board.images} className="lg:col-span-8" />
    </article>
  );
}
