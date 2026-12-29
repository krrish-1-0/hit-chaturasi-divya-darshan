import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bookmark, Search, X } from "lucide-react";
import {
  allSlides,
  getSlideKey,
  getSlideLabel,
  getSlideSubtitle,
  isPadaSlide,
  PADAS_COUNT,
  sectionLabelForIntro,
  TOTAL_SLIDES,
  toDevanagariNumber,
} from "../types/slides";
import { cn } from "../utils/cn";

type FilterTab = "all" | "padas" | "folios" | "saved";

interface IndexDrawerProps {
  isOpen: boolean;
  currentSlide: number;
  bookmarks: string[];
  focusSearchToken: number;
  onSelectSlide: (index: number) => void;
  onClose: () => void;
}

export function IndexDrawer({
  isOpen,
  currentSlide,
  bookmarks,
  focusSearchToken,
  onSelectSlide,
  onClose,
}: IndexDrawerProps) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterTab>("all");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const activeItemRef = useRef<HTMLButtonElement>(null);

  const bookmarkSet = useMemo(() => new Set(bookmarks), [bookmarks]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      if (focusSearchToken > 0) {
        searchInputRef.current?.focus();
      } else {
        activeItemRef.current?.scrollIntoView({ block: "center", behavior: "instant" });
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, [isOpen, focusSearchToken]);

  const entries = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return allSlides
      .map((slide, index) => ({
        slide,
        index,
        key: getSlideKey(slide, index),
        isPada: isPadaSlide(slide),
      }))
      .filter(({ slide, key, isPada }) => {
        if (filter === "padas" && !isPada) return false;
        if (filter === "folios" && isPada) return false;
        if (filter === "saved" && !bookmarkSet.has(key)) return false;

        if (!normalized) return true;

        if (isPadaSlide(slide)) {
          const padaNum = String(slide.id);
          const devNum = toDevanagariNumber(slide.id);
          return (
            padaNum === normalized ||
            `pada ${padaNum}` === normalized ||
            `पद ${padaNum}` === normalized ||
            devNum.includes(normalized) ||
            slide.firstLine.toLowerCase().includes(normalized) ||
            slide.text.toLowerCase().includes(normalized) ||
            slide.meaningHindi.toLowerCase().includes(normalized) ||
            slide.meaningEnglish.toLowerCase().includes(normalized) ||
            slide.theme.toLowerCase().includes(normalized)
          );
        }

        return (
          slide.title.toLowerCase().includes(normalized) ||
          (slide.subtitle ?? "").toLowerCase().includes(normalized) ||
          sectionLabelForIntro(slide.type).toLowerCase().includes(normalized) ||
          (slide.content ?? []).some((line) => line.toLowerCase().includes(normalized)) ||
          (slide.hindiContent ?? []).some((line) => line.toLowerCase().includes(normalized))
        );
      });
  }, [query, filter, bookmarkSet]);

  const savedCount = bookmarks.length;

  const tabs: { id: FilterTab; label: string; count?: number }[] = [
    { id: "all", label: "All", count: TOTAL_SLIDES },
    { id: "padas", label: "Padas", count: PADAS_COUNT },
    { id: "folios", label: "Prologue & End", count: TOTAL_SLIDES - PADAS_COUNT },
    { id: "saved", label: "Saved", count: savedCount },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex justify-end dd-index-layer" role="dialog" aria-modal="true" aria-label="Exhibition Index">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={onClose}
            className="absolute inset-0 bg-[var(--backdrop)]"
          />

          {/* Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl dd-index-panel"
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-[var(--border)] px-6 pt-6 pb-4 dd-index-header">
              <div>
                <p className="font-ui text-[0.68rem] uppercase tracking-[0.2em] text-[var(--accent)]">
                  Index · अनुक्रमणिका
                </p>
                <h2 className="mt-1 font-editorial text-2xl font-normal text-[var(--ink)]">
                  Shri Hit Chaturasi Ji
                </h2>
                <p className="mt-0.5 font-ui text-xs text-[var(--muted)] tabular-nums">
                  {TOTAL_SLIDES} exhibition folios · {PADAS_COUNT} divine verses
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close index"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--ink)]"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>

            {/* Search */}
            <div className="border-b border-[var(--border)] px-6 py-4">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--muted)]"
                  strokeWidth={1.6}
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search verse, meaning, theme, or #…"
                  className="w-full rounded-md border border-[var(--border-strong)] bg-[var(--canvas)] py-2.5 pr-9 pl-10 font-ui text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[var(--muted)] hover:text-[var(--ink)]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Tabs */}
              <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2">
                {tabs.map((tab) => {
                  const active = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setFilter(tab.id)}
                      className={cn(
                        "relative pb-1 font-ui text-xs tracking-wide transition-colors",
                        active
                          ? "font-medium text-[var(--accent)]"
                          : "text-[var(--muted)] hover:text-[var(--ink)]"
                      )}
                    >
                      {tab.label}
                      {typeof tab.count === "number" && (
                        <span className="ml-1 tabular-nums opacity-70">{tab.count}</span>
                      )}
                      {active && (
                        <motion.span
                          layoutId="index-filter-underline"
                          className="absolute right-0 bottom-0 left-0 h-px bg-[var(--accent)]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable List */}
            <div className="flex-1 overflow-y-auto px-3 py-2">
              {entries.length === 0 ? (
                <div className="flex h-48 flex-col items-center justify-center px-6 text-center">
                  <p className="font-editorial text-lg italic text-[var(--ink-secondary)]">
                    {filter === "saved" && savedCount === 0
                      ? "No saved verses yet"
                      : "No matching folios found"}
                  </p>
                  <p className="mt-1 font-ui text-xs text-[var(--muted)]">
                    {filter === "saved" && savedCount === 0
                      ? "Bookmark any pada while reading to return to it here."
                      : "Try a pada number (1–84), a Hindi phrase, or an English theme."}
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-[var(--border)]">
                  {entries.map(({ slide, index, key }) => {
                    const isActive = index === currentSlide;
                    const isSaved = bookmarkSet.has(key);
                    const pada = isPadaSlide(slide);
                    return (
                      <li key={key}>
                        <button
                          ref={isActive ? activeItemRef : undefined}
                          type="button"
                          onClick={() => {
                            onSelectSlide(index);
                            onClose();
                          }}
                          className={cn(
                            "group flex w-full items-start gap-3.5 rounded-md px-3 py-3 text-left transition-colors",
                            isActive
                              ? "bg-[var(--accent-soft)]"
                              : "hover:bg-[var(--surface-elevated)]"
                          )}
                        >
                          {/* Folio Number */}
                          <span
                            className={cn(
                              "mt-0.5 w-8 shrink-0 font-ui text-xs tabular-nums",
                              isActive ? "font-semibold text-[var(--accent)]" : "text-[var(--muted)]"
                            )}
                          >
                            {isPadaSlide(slide) ? String(slide.id).padStart(2, "0") : "—"}
                          </span>

                          {/* Text */}
                          <div className="min-w-0 flex-1">
                            <p
                              className={cn(
                                "truncate font-devanagari text-[0.98rem] leading-snug",
                                isActive ? "text-[var(--ink)]" : "text-[var(--ink-secondary)] group-hover:text-[var(--ink)]"
                              )}
                            >
                              {getSlideLabel(slide)}
                            </p>
                            <p className="mt-0.5 truncate font-editorial text-xs italic text-[var(--muted)]">
                              {isPadaSlide(slide)
                                ? getSlideSubtitle(slide)
                                : `${sectionLabelForIntro(slide.type)} · ${getSlideSubtitle(slide)}`}
                            </p>
                          </div>

                          {/* Right Indicators */}
                          <div className="mt-1 flex shrink-0 items-center gap-2">
                            {slide.image && (
                              <span
                                className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] opacity-50"
                                title={pada ? "Includes sacred plate" : "Illustrated folio"}
                                aria-hidden="true"
                              />
                            )}
                            {isSaved && (
                              <Bookmark
                                className="h-3.5 w-3.5 fill-[var(--accent)] text-[var(--accent)]"
                                strokeWidth={1.6}
                                aria-label="Bookmarked"
                              />
                            )}
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer hint */}
            <div className="border-t border-[var(--border)] px-6 py-3">
              <p className="font-ui text-[0.7rem] text-[var(--muted)]">
                Tip: press <kbd className="rounded border border-[var(--border-strong)] px-1 py-0.5 text-[0.65rem]">/</kbd> to search,{" "}
                <kbd className="rounded border border-[var(--border-strong)] px-1 py-0.5 text-[0.65rem]">←</kbd>{" "}
                <kbd className="rounded border border-[var(--border-strong)] px-1 py-0.5 text-[0.65rem]">→</kbd> to turn folios,{" "}
                <kbd className="rounded border border-[var(--border-strong)] px-1 py-0.5 text-[0.65rem]">B</kbd> to bookmark.
              </p>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
