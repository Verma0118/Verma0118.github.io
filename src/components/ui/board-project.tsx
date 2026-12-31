import { ArrowUpRight } from "lucide-react";
import type { BoardProject as Board } from "@/data/portfolio";
import { ImageTabs } from "@/components/ui/image-tabs";
import { ModelViewerWrapper } from "@/components/ui/model-viewer-wrapper";

/**
 * A circuit board: the 3D model and its drawings side by side at one height,
 * with the write-up beneath. The schematics are too fine to read at this size,
 * so the full PDF is always linked.
 */
export function BoardProject({ board }: { board: Board }) {
  const headingId = `board-${board.id}`;
  return (
    <article aria-labelledby={headingId}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-start">
        <div className="aspect-[4/3] sm:aspect-[16/10] bg-graphite text-graphite-ink-2">
          <ModelViewerWrapper src={board.glbFileUrl} alt={board.modelAlt} cameraOrbit="25deg 42deg 90%" className="w-full h-full" />
        </div>
        <ImageTabs images={board.images} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mt-8 lg:mt-10">
        <div className="lg:col-span-5">
          <p className="text-[15px] text-ink-2 mb-3">{board.context}, {board.dateRange}</p>
          <h3 id={headingId} className="text-ink leading-[1.08] mb-4" style={{ fontSize: "clamp(1.75rem, 2.6vw, 2.25rem)" }}>
            {board.title}
          </h3>
          <p className="tag-run"><span className="sr-only">Tools: </span>{board.tags.join(", ")}</p>
        </div>
        <div className="lg:col-span-7 max-w-[65ch]">
          <p className="text-[18px] leading-relaxed text-ink-2 mb-4">{board.description}</p>
          <p className="text-[18px] leading-relaxed text-ink mb-8">{board.status}</p>
          <a href={board.schematicPdfUrl} target="_blank" rel="noopener noreferrer" className="group btn-outline focus-ring">
            Full schematic (PDF)
            <span className="sr-only">, {board.title}, opens in a new tab</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
