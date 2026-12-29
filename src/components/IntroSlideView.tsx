import { ArrowRight, BookOpen } from "lucide-react";
import { type IntroSlide } from "../data/chaturasi";
import { type LanguageMode, sectionLabelForIntro } from "../types/slides";
import { ArtworkPlate } from "./ArtworkPlate";
import { type LightboxAsset } from "./ArtworkLightbox";
import { OrnamentDivider } from "./OrnamentDivider";
import { cn } from "../utils/cn";

interface IntroSlideViewProps {
  slide: IntroSlide;
  lang: LanguageMode;
  onStartReading?: () => void;
  onOpenIndex?: () => void;
  resumeTarget?: { index: number; label: string } | null;
  onResume?: (index: number) => void;
  onExpandImage: (asset: LightboxAsset) => void;
}

function splitVerseAndMeaning(lines: string[] = []): { verses: string[]; meaning: string[] } {
  const emptyIndex = lines.findIndex((line) => line.trim() === "");
  if (emptyIndex === -1) {
    return { verses: lines, meaning: [] };
  }
  return {
    verses: lines.slice(0, emptyIndex).filter((line) => line.trim() !== ""),
    meaning: lines.slice(emptyIndex + 1).filter((line) => line.trim() !== ""),
  };
}

export function IntroSlideView({
  slide,
  lang,
  onStartReading,
  onOpenIndex,
  resumeTarget,
  onResume,
  onExpandImage,
}: IntroSlideViewProps) {
  const eyebrow = sectionLabelForIntro(slide.type);

  // 1. Opening Monograph Cover
  if (slide.type === "cover") {
    return (
      <section className="mx-auto flex min-h-[calc(100vh-8.5rem)] max-w-6xl items-center px-6 py-8 sm:px-10 md:py-12 lg:px-14 dd-cover">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14 dd-cover-grid">
          {/* Typography Column */}
          <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7">
            <p className="font-ui text-[0.7rem] uppercase tracking-[0.26em] text-[var(--accent)]">
              Radhavallabh Sampradaya · Vrindavan
            </p>

            <h1 className="mt-5 font-devanagari text-[clamp(2.6rem,5.4vw,4.5rem)] font-normal leading-[1.18] tracking-tight text-[var(--ink)] dd-cover-title">
              {slide.title}
            </h1>

            {slide.subtitle && (
              <p className="mt-4 max-w-xl font-editorial text-xl font-light italic leading-relaxed text-[var(--ink-secondary)] sm:text-2xl">
                {slide.subtitle}
              </p>
            )}

            <OrnamentDivider align="left" className="my-7" />

            {slide.content && (
              <div className="max-w-lg space-y-2">
                {slide.content.map((line, idx) => (
                  <p
                    key={idx}
                    className={cn(
                      "font-editorial text-[1.05rem] leading-relaxed",
                      idx === 0 ? "text-[var(--ink)]" : "text-[var(--muted)]"
                    )}
                  >
                    {line}
                  </p>
                ))}
              </div>
            )}

            <div className="mt-10 flex flex-wrap items-center gap-4">
              {onStartReading && (
                <button
                  type="button"
                  onClick={onStartReading}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[var(--accent)] bg-[var(--accent)] px-6 py-3 font-ui text-xs font-medium uppercase tracking-[0.16em] text-[#14110f] transition-opacity hover:opacity-90"
                >
                  Begin Darshan
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                </button>
              )}

              {onOpenIndex && (
                <button
                  type="button"
                  onClick={onOpenIndex}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-3 font-ui text-xs font-medium uppercase tracking-[0.14em] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--ink)]"
                >
                  <BookOpen className="h-3.5 w-3.5" strokeWidth={1.6} />
                  Browse 84 Padas
                </button>
              )}
            </div>

            {resumeTarget && onResume && (
              <button
                type="button"
                onClick={() => onResume(resumeTarget.index)}
                className="mt-5 font-ui text-xs text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
              >
                Continue reading: <span className="font-devanagari text-sm text-[var(--ink-secondary)]">{resumeTarget.label}</span> →
              </button>
            )}
          </div>

          {/* Sacred Artwork Plate */}
          {slide.image && (
            <div className="order-1 mx-auto w-full max-w-sm lg:order-2 lg:col-span-5 lg:max-w-none dd-cover-art">
              <ArtworkPlate
                src={slide.image}
                alt={slide.title}
                caption="Shri Radha-Krishna in Nitya Nikunj"
                subcaption="Opening Plate"
                priority
                onExpand={() =>
                  onExpandImage({
                    src: slide.image!,
                    alt: slide.title,
                    caption: "Shri Radha-Krishna in Nitya Nikunj",
                    subcaption: "Opening Plate",
                  })
                }
              />
            </div>
          )}
        </div>
      </section>
    );
  }

  // 2. Editorial Introduction Slides (About, Sampradaya, Significance)
  if (slide.type === "intro") {
    const showEn = lang === "both" || lang === "en";
    const showHi = lang === "both" || lang === "hi";

    return (
      <section className="mx-auto max-w-6xl px-6 py-8 sm:px-10 md:py-12 lg:px-14 dd-intro-page">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {slide.image && (
            <div className="mx-auto w-full max-w-sm lg:sticky lg:top-24 lg:col-span-5 lg:max-w-none">
              <ArtworkPlate
                src={slide.image}
                alt={slide.title}
                caption={slide.title}
                subcaption={eyebrow}
                priority
                onExpand={() =>
                  onExpandImage({
                    src: slide.image!,
                    alt: slide.title,
                    caption: slide.title,
                    subcaption: eyebrow,
                  })
                }
              />
            </div>
          )}

          <div className={cn(slide.image ? "lg:col-span-7" : "mx-auto max-w-3xl lg:col-span-12")}>
            <p className="font-ui text-[0.68rem] uppercase tracking-[0.24em] text-[var(--accent)]">
              {eyebrow}
            </p>
            <h1 className="mt-3 font-editorial text-3xl font-normal leading-tight text-[var(--ink)] sm:text-4xl">
              {slide.title}
            </h1>

            <OrnamentDivider align="left" className="my-7" />

            {showEn && slide.content && (
              <div className="space-y-4">
                {slide.content.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="font-editorial text-[1.08rem] leading-[1.78] text-[var(--ink-secondary)] sm:text-[1.15rem]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            )}

            {showEn && showHi && slide.hindiContent && (
              <div className="my-8 h-px w-full bg-[var(--border)]" />
            )}

            {showHi && slide.hindiContent && (
              <div className="space-y-3.5">
                {showEn && (
                  <p className="font-ui text-[0.66rem] uppercase tracking-[0.2em] text-[var(--muted)]">
                    हिन्दी परिचय
                  </p>
                )}
                {slide.hindiContent.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="font-devanagari text-[1.12rem] leading-[1.85] text-[var(--ink)] sm:text-[1.2rem]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  // 3. Sacred Invocation & Closing Folios (Mangalacharan, Fal Stuti, Raag Sankhya, Jaykara)
  const { verses: hindiVerses, meaning: hindiMeaning } = splitVerseAndMeaning(slide.hindiContent);
  const isJaykara = slide.type === "jaykara";
  const showEn = lang === "both" || lang === "en";
  const showHi = lang === "both" || lang === "hi";

  return (
    <section className="mx-auto max-w-6xl px-6 py-8 sm:px-10 md:py-12 lg:px-14">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
        {slide.image && (
          <div className="mx-auto w-full max-w-sm lg:sticky lg:top-24 lg:col-span-5 lg:max-w-none">
            <ArtworkPlate
              src={slide.image}
              alt={slide.title}
              caption={slide.subtitle ?? slide.title}
              subcaption={eyebrow}
              priority
              onExpand={() =>
                onExpandImage({
                  src: slide.image!,
                  alt: slide.title,
                  caption: slide.subtitle ?? slide.title,
                  subcaption: eyebrow,
                })
              }
            />
          </div>
        )}

        <div className={cn(slide.image ? "lg:col-span-7" : "mx-auto max-w-3xl lg:col-span-12")}>
          <p className="font-ui text-[0.68rem] uppercase tracking-[0.24em] text-[var(--accent)]">
            {eyebrow}
          </p>
          <h1 className="mt-3 font-devanagari text-4xl font-normal leading-[1.3] text-[var(--ink)] sm:text-5xl">
            {slide.title}
          </h1>
          {slide.subtitle && (
            <p className="mt-2 font-editorial text-lg italic text-[var(--muted)] sm:text-xl">
              {slide.subtitle}
            </p>
          )}

          <OrnamentDivider align="left" className="my-7" />

          {/* Primary Devanagari Verse */}
          {showHi && hindiVerses.length > 0 && (
            <div className={cn(isJaykara ? "grid gap-2.5 sm:grid-cols-2" : "space-y-1.5")}>
              {hindiVerses.map((line, idx) => (
                <p
                  key={idx}
                  className={cn(
                    "font-devanagari-verse text-[var(--ink)]",
                    isJaykara
                      ? idx === hindiVerses.length - 1
                        ? "sm:col-span-2 mt-2 border-t border-[var(--border)] pt-3 text-[1.22rem] text-[var(--accent)]"
                        : "text-[1.18rem]"
                      : "text-[1.32rem] sm:text-[1.48rem]"
                  )}
                >
                  {line}
                </p>
              ))}
            </div>
          )}

          {/* Roman Transliteration */}
          {showEn && slide.content && slide.content.length > 0 && (
            <div
              className={cn(
                showHi && hindiVerses.length > 0 && "mt-7 border-t border-[var(--border)] pt-6"
              )}
            >
              {showHi && (
                <p className="mb-3 font-ui text-[0.66rem] uppercase tracking-[0.2em] text-[var(--muted)]">
                  Transliteration
                </p>
              )}
              <div className={cn(isJaykara ? "grid gap-1.5 sm:grid-cols-2" : "space-y-1.5")}>
                {slide.content.map((line, idx) => (
                  <p
                    key={idx}
                    className={cn(
                      "font-editorial text-[1.06rem] italic leading-[1.72] text-[var(--ink-secondary)] sm:text-[1.12rem]",
                      isJaykara && idx === slide.content!.length - 1 && "sm:col-span-2 mt-1 text-[var(--accent)]"
                    )}
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Commentary / Meaning (अर्थ) */}
          {hindiMeaning.length > 0 && (
            <div className="mt-7 border-t border-[var(--border)] pt-6">
              <p className="mb-2.5 font-ui text-[0.66rem] uppercase tracking-[0.2em] text-[var(--muted)]">
                भावार्थ · Meaning
              </p>
              <div className="space-y-2">
                {hindiMeaning.map((line, idx) => (
                  <p
                    key={idx}
                    className="font-devanagari text-[1.06rem] leading-[1.85] text-[var(--ink-secondary)] sm:text-[1.12rem]"
                  >
                    {line.replace(/^अर्थ:\s*/, "")}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
