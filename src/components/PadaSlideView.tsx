import { ArrowLeft, ArrowRight, Bookmark } from "lucide-react";
import { type PadasData } from "../data/chaturasi";
import {
  type LanguageMode,
  PADAS_COUNT,
  isRefrainLine,
  toDevanagariNumber,
} from "../types/slides";
import { ArtworkPlate } from "./ArtworkPlate";
import { type LightboxAsset } from "./ArtworkLightbox";
import { OrnamentDivider } from "./OrnamentDivider";
import { cn } from "../utils/cn";

interface AdjacentSlideLink {
  label: string;
  eyebrow: string;
  onClick: () => void;
}

interface PadaSlideViewProps {
  slide: PadasData;
  lang: LanguageMode;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  onExpandImage: (asset: LightboxAsset) => void;
  prevLink: AdjacentSlideLink;
  nextLink: AdjacentSlideLink;
}

export function PadaSlideView({
  slide,
  lang,
  isBookmarked,
  onToggleBookmark,
  onExpandImage,
  prevLink,
  nextLink,
}: PadaSlideViewProps) {
  const verseLines = slide.text.split("\n");
  const showHi = lang === "both" || lang === "hi";
  const showEn = lang === "both" || lang === "en";
  const hasImage = Boolean(slide.image);

  const padaNumberDev = toDevanagariNumber(slide.id);
  const totalDev = toDevanagariNumber(PADAS_COUNT);

  const eyebrow = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="font-devanagari text-[0.95rem] tracking-wide text-[var(--accent)]">
          पद {padaNumberDev}
        </span>
        <span className="h-3 w-px bg-[var(--border-strong)]" aria-hidden="true" />
        <span className="font-ui text-[0.68rem] uppercase tracking-[0.2em] text-[var(--muted)] tabular-nums">
          Pada {slide.id} of {PADAS_COUNT}
        </span>
      </div>

      <button
        type="button"
        onClick={onToggleBookmark}
        aria-pressed={isBookmarked}
        className={cn(
          "inline-flex items-center gap-1.5 font-ui text-[0.7rem] uppercase tracking-[0.14em] transition-colors",
          isBookmarked ? "text-[var(--accent)]" : "text-[var(--muted)] hover:text-[var(--ink)]"
        )}
      >
        <Bookmark
          className={cn("h-3.5 w-3.5", isBookmarked && "fill-[var(--accent)]")}
          strokeWidth={1.6}
        />
        <span>{isBookmarked ? "Saved" : "Save"}</span>
      </button>
    </div>
  );

  const verseBlock = (
    <div className="space-y-1 dd-original-verse">
      {verseLines.map((line, idx) => {
        const refrain = isRefrainLine(line);
        return (
          <p
            key={idx}
            className={cn(
              "font-devanagari-verse transition-colors",
              hasImage
                ? "text-[1.28rem] sm:text-[1.46rem] lg:text-[1.52rem]"
                : "text-[1.35rem] sm:text-[1.6rem] md:text-[1.72rem]",
              refrain ? "text-[var(--accent)]" : "text-[var(--ink)]"
            )}
          >
            {line}
          </p>
        );
      })}
    </div>
  );

  const meaningBlock = (
    <div className="space-y-6 dd-meaning-block">
      {showHi && (
        <div>
          <p className="mb-2.5 font-ui text-[0.66rem] uppercase tracking-[0.22em] text-[var(--muted)]">
            भावार्थ · Hindi Meaning
          </p>
          <p className="font-devanagari text-[1.06rem] leading-[1.88] text-[var(--ink-secondary)] sm:text-[1.13rem]">
            {slide.meaningHindi}
          </p>
        </div>
      )}

      {showHi && showEn && <div className="h-px w-full bg-[var(--border)]" />}

      {showEn && (
        <div>
          <p className="mb-2.5 font-ui text-[0.66rem] uppercase tracking-[0.22em] text-[var(--muted)]">
            English Translation
          </p>
          <p className="font-editorial text-[1.08rem] italic leading-[1.76] text-[var(--ink-secondary)] sm:text-[1.15rem]">
            {slide.meaningEnglish}
          </p>
        </div>
      )}
    </div>
  );

  const adjacentNav = (
    <nav
      aria-label="Adjacent folios"
      className="mt-14 grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-7 sm:grid-cols-2"
    >
      <button
        type="button"
        onClick={prevLink.onClick}
        className="group flex flex-col items-start text-left transition-colors"
      >
        <span className="inline-flex items-center gap-1.5 font-ui text-[0.66rem] uppercase tracking-[0.18em] text-[var(--muted)] transition-colors group-hover:text-[var(--accent)]">
          <ArrowLeft className="h-3 w-3" strokeWidth={1.7} />
          {prevLink.eyebrow}
        </span>
        <span className="mt-1.5 line-clamp-1 font-devanagari text-base text-[var(--ink-secondary)] transition-colors group-hover:text-[var(--ink)]">
          {prevLink.label}
        </span>
      </button>

      <button
        type="button"
        onClick={nextLink.onClick}
        className="group flex flex-col items-start text-left transition-colors sm:items-end sm:text-right"
      >
        <span className="inline-flex items-center gap-1.5 font-ui text-[0.66rem] uppercase tracking-[0.18em] text-[var(--muted)] transition-colors group-hover:text-[var(--accent)]">
          {nextLink.eyebrow}
          <ArrowRight className="h-3 w-3" strokeWidth={1.7} />
        </span>
        <span className="mt-1.5 line-clamp-1 font-devanagari text-base text-[var(--ink-secondary)] transition-colors group-hover:text-[var(--ink)]">
          {nextLink.label}
        </span>
      </button>
    </nav>
  );

  // Illustrated Gallery Spread (62 padas with sacred miniature plates)
  if (hasImage && slide.image) {
    return (
      <article className="mx-auto max-w-6xl px-6 py-8 sm:px-10 md:py-12 lg:px-14 dd-pada-page dd-pada-illustrated">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Exhibition Plate */}
          <div className="mx-auto w-full max-w-sm lg:sticky lg:top-24 lg:col-span-5 lg:max-w-none dd-pada-art-col">
            <ArtworkPlate
              src={slide.image}
              alt={`Sacred plate for Pada ${slide.id}: ${slide.firstLine}`}
              caption={slide.theme}
              subcaption={`Plate ${String(slide.id).padStart(2, "0")}`}
              priority
              onExpand={() =>
                onExpandImage({
                  src: slide.image!,
                  alt: slide.firstLine,
                  caption: slide.theme,
                  subcaption: `Pada ${slide.id} of ${PADAS_COUNT}`,
                })
              }
            />
          </div>

          {/* Right Frameless Editorial Folio */}
          <div className="lg:col-span-7 dd-pada-reading">
            {eyebrow}

            <p className="mt-2 font-editorial text-lg italic leading-snug text-[var(--ink-secondary)] sm:text-[1.2rem]">
              {slide.theme}
            </p>

            <div className="mt-6 border-t border-[var(--border)] pt-7">
              <p className="mb-4 font-ui text-[0.66rem] uppercase tracking-[0.22em] text-[var(--muted)]">
                मूल पद · Original Verse
              </p>
              {verseBlock}
            </div>

            <OrnamentDivider align="left" className="my-8" />

            {meaningBlock}

            {adjacentNav}
          </div>
        </div>
      </article>
    );
  }

  // Serene Full-Text Manuscript Folio (22 padas without explicit image)
  return (
    <article className="mx-auto max-w-3xl px-6 py-10 sm:px-10 md:py-14 dd-pada-page dd-pada-centered">
      {eyebrow}

      <div className="mt-6 text-center">
        <p
          className="select-none font-devanagari text-6xl font-normal leading-none text-[var(--accent)] opacity-25 sm:text-7xl"
          aria-hidden="true"
        >
          {padaNumberDev}
        </p>
        <p className="mt-3 font-editorial text-lg italic text-[var(--ink-secondary)] sm:text-xl">
          {slide.theme}
        </p>
        <p className="mt-1 font-ui text-[0.66rem] uppercase tracking-[0.22em] text-[var(--muted)]">
          मूल पद · {padaNumberDev} / {totalDev}
        </p>
      </div>

      <OrnamentDivider className="my-8" />

      <div className="text-center">{verseBlock}</div>

      <OrnamentDivider className="my-10" />

      <div className="mx-auto max-w-2xl">{meaningBlock}</div>

      {adjacentNav}
    </article>
  );
}
