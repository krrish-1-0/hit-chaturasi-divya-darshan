import { Maximize2 } from "lucide-react";
import { cn } from "../utils/cn";

interface ArtworkPlateProps {
  src: string;
  alt: string;
  caption?: string;
  subcaption?: string;
  className?: string;
  priority?: boolean;
  onExpand?: () => void;
}

export function ArtworkPlate({
  src,
  alt,
  caption,
  subcaption,
  className,
  priority = false,
  onExpand,
}: ArtworkPlateProps) {
  return (
    <figure className={cn("w-full dd-artwork-plate", className)}>
      <button
        type="button"
        onClick={onExpand}
        disabled={!onExpand}
        aria-label={onExpand ? `Inspect artwork: ${alt}` : alt}
        className={cn(
          "gallery-plate group relative block w-full overflow-hidden p-2 sm:p-2.5 text-left transition-transform duration-500 ease-out dd-artwork-frame",
          onExpand && "cursor-zoom-in focus-visible:outline-offset-4"
        )}
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-[var(--canvas)]">
          <img
            src={src}
            alt={alt}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
          {onExpand && (
            <span
              className="pointer-events-none absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bar-bg)] text-[var(--ink)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              aria-hidden="true"
            >
              <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.6} />
            </span>
          )}
        </div>
      </button>

      {(caption || subcaption) && (
        <figcaption className="mt-3 flex items-baseline justify-between gap-4 px-0.5">
          {caption && (
            <span className="font-editorial text-[0.9rem] italic leading-snug text-[var(--ink-secondary)]">
              {caption}
            </span>
          )}
          {subcaption && (
            <span className="shrink-0 font-ui text-[0.68rem] uppercase tracking-[0.16em] text-[var(--muted)]">
              {subcaption}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
