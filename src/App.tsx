import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  List,
  Maximize2,
  Minimize2,
  Moon,
  Pause,
  Play,
  Search,
  Sun,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  allSlides,
  getSlideKey,
  getSlideLabel,
  isPadaSlide,
  sectionLabelForIntro,
  TOTAL_SLIDES,
  toDevanagariNumber,
  type LanguageMode,
  type ThemeMode,
} from "./types/slides";
import { IntroSlideView } from "./components/IntroSlideView";
import { PadaSlideView } from "./components/PadaSlideView";
import { IndexDrawer } from "./components/IndexDrawer";
import { ArtworkLightbox, type LightboxAsset } from "./components/ArtworkLightbox";
import { cn } from "./utils/cn";

const STORAGE_KEYS = {
  theme: "hitchaturasi-theme",
  lang: "hitchaturasi-lang",
  bookmarks: "hitchaturasi-bookmarks",
  lastSlide: "hitchaturasi-last-slide",
};

const AUTOPLAY_INTERVAL_MS = 8000;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

const LANG_ORDER: LanguageMode[] = ["both", "hi", "en"];
const LANG_LABEL: Record<LanguageMode, string> = {
  both: "हि · EN",
  hi: "हिन्दी",
  en: "EN",
};

const LANG_TITLE: Record<LanguageMode, string> = {
  both: "Showing Hindi & English (click to switch)",
  hi: "Showing Hindi only (click to switch)",
  en: "Showing English only (click to switch)",
};

function BrandMark() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-[var(--accent)]"
    >
      <path
        d="M12 3.2L20.8 12L12 20.8L3.2 12L12 3.2Z"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path
        d="M12 7.5L16.5 12L12 16.5L7.5 12L12 7.5Z"
        fill="currentColor"
        fillOpacity="0.32"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isIndexOpen, setIsIndexOpen] = useState(false);
  const [focusSearchToken, setFocusSearchToken] = useState(0);
  const [lightboxAsset, setLightboxAsset] = useState<LightboxAsset | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const [theme, setTheme] = useState<ThemeMode>(() =>
    readStorage<ThemeMode>(STORAGE_KEYS.theme, "dark") === "light" ? "light" : "dark"
  );
  const [lang, setLang] = useState<LanguageMode>(() => {
    const saved = readStorage<string>(STORAGE_KEYS.lang, "both");
    return saved === "hi" || saved === "en" || saved === "both" ? saved : "both";
  });
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    const saved = readStorage<unknown>(STORAGE_KEYS.bookmarks, []);
    return Array.isArray(saved) ? saved.filter((x): x is string => typeof x === "string") : [];
  });
  const [savedResumeIndex] = useState<number | null>(() => {
    const saved = readStorage<number | null>(STORAGE_KEYS.lastSlide, null);
    return typeof saved === "number" && saved > 0 && saved < TOTAL_SLIDES ? saved : null;
  });

  const speechSupported =
    typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  const autoplayTimerRef = useRef<number | null>(null);

  // Sync theme to document root and theme-color meta
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#14110f" : "#faf7f2");
    }
    writeStorage(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.lang, lang);
  }, [lang]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.bookmarks, bookmarks);
  }, [bookmarks]);

  useEffect(() => {
    if (currentSlide > 0) {
      writeStorage(STORAGE_KEYS.lastSlide, currentSlide);
    }
  }, [currentSlide]);

  // Header hairline on scroll
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll back to top smoothly on folio change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [currentSlide]);

  // Stop speech recitation helper
  const stopSpeech = useCallback(() => {
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, [speechSupported]);

  // Cancel speech when slide changes or unmounts
  useEffect(() => {
    stopSpeech();
    return () => {
      if (speechSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [currentSlide, stopSpeech, speechSupported]);

  const goToSlide = useCallback(
    (index: number) => {
      const target = ((index % TOTAL_SLIDES) + TOTAL_SLIDES) % TOTAL_SLIDES;
      setDirection(target >= currentSlide ? 1 : -1);
      setCurrentSlide(target);
    },
    [currentSlide]
  );

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % TOTAL_SLIDES);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + TOTAL_SLIDES) % TOTAL_SLIDES);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const cycleLanguage = useCallback(() => {
    setLang((prev) => {
      const idx = LANG_ORDER.indexOf(prev);
      return LANG_ORDER[(idx + 1) % LANG_ORDER.length];
    });
  }, []);

  const currentSlideData = allSlides[currentSlide];
  const currentKey = getSlideKey(currentSlideData, currentSlide);
  const isCurrentBookmarked = bookmarks.includes(currentKey);

  const toggleBookmark = useCallback(() => {
    setBookmarks((prev) =>
      prev.includes(currentKey) ? prev.filter((k) => k !== currentKey) : [...prev, currentKey]
    );
  }, [currentKey]);

  const openIndex = useCallback((focusSearch = false) => {
    setIsIndexOpen(true);
    if (focusSearch) {
      setFocusSearchToken((t) => t + 1);
    } else {
      setFocusSearchToken(0);
    }
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  const toggleSpeech = useCallback(() => {
    if (!speechSupported) return;

    if (isSpeaking) {
      stopSpeech();
      return;
    }

    const slide = allSlides[currentSlide];
    let textToRead = "";
    let speechLang = "hi-IN";

    if (isPadaSlide(slide)) {
      if (lang === "en") {
        textToRead = slide.meaningEnglish;
        speechLang = "en-IN";
      } else {
        textToRead = `${slide.text.replace(/\n/g, "। ")}। भावार्थ: ${slide.meaningHindi}`;
        speechLang = "hi-IN";
      }
    } else {
      const hindiLines = (slide.hindiContent ?? []).filter((l) => l.trim() !== "");
      if (lang === "en" || hindiLines.length === 0) {
        textToRead = [slide.title, slide.subtitle ?? "", ...(slide.content ?? [])].join(". ");
        speechLang = "en-IN";
      } else {
        textToRead = `${slide.title}। ${hindiLines.join("। ")}`;
        speechLang = "hi-IN";
      }
    }

    if (!textToRead.trim()) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = speechLang;
    utterance.rate = speechLang.startsWith("hi") ? 0.88 : 0.94;
    utterance.pitch = 1;

    const voices = window.speechSynthesis.getVoices();
    const match = voices.find((v) => v.lang.toLowerCase().startsWith(speechLang.slice(0, 2).toLowerCase()));
    if (match) {
      utterance.voice = match;
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsPlaying(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }, [currentSlide, isSpeaking, lang, speechSupported, stopSpeech]);

  // Autoplay timer (pauses cleanly while TTS read-aloud is active)
  useEffect(() => {
    if (isPlaying && !isSpeaking && !isIndexOpen && !lightboxAsset) {
      autoplayTimerRef.current = window.setInterval(() => {
        setDirection(1);
        setCurrentSlide((prev) => (prev + 1) % TOTAL_SLIDES);
      }, AUTOPLAY_INTERVAL_MS);
    }
    return () => {
      if (autoplayTimerRef.current !== null) {
        window.clearInterval(autoplayTimerRef.current);
        autoplayTimerRef.current = null;
      }
    };
  }, [isPlaying, isSpeaking, isIndexOpen, lightboxAsset]);

  // Fullscreen listener
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditable =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target?.isContentEditable;

      if (e.key === "Escape") {
        if (lightboxAsset) {
          setLightboxAsset(null);
          return;
        }
        if (isIndexOpen) {
          setIsIndexOpen(false);
          return;
        }
        if (document.fullscreenElement) {
          document.exitFullscreen?.().catch(() => {});
        }
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openIndex(true);
        return;
      }

      if (isEditable) return;

      if (isIndexOpen || lightboxAsset) return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        nextSlide();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevSlide();
      } else if (e.key === " ") {
        if (target instanceof HTMLButtonElement || target instanceof HTMLAnchorElement) return;
        e.preventDefault();
        nextSlide();
      } else if (e.key === "/") {
        e.preventDefault();
        openIndex(true);
      } else if (e.key.toLowerCase() === "i" || e.key.toLowerCase() === "m") {
        e.preventDefault();
        openIndex(false);
      } else if (e.key.toLowerCase() === "f") {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key.toLowerCase() === "b") {
        e.preventDefault();
        toggleBookmark();
      } else if (e.key.toLowerCase() === "p") {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      } else if (e.key.toLowerCase() === "t") {
        e.preventDefault();
        toggleTheme();
      } else if (e.key.toLowerCase() === "l") {
        e.preventDefault();
        cycleLanguage();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    cycleLanguage,
    isIndexOpen,
    lightboxAsset,
    nextSlide,
    openIndex,
    prevSlide,
    toggleBookmark,
    toggleFullscreen,
    toggleTheme,
  ]);

  const progress = ((currentSlide + 1) / TOTAL_SLIDES) * 100;

  const prevIndex = (currentSlide - 1 + TOTAL_SLIDES) % TOTAL_SLIDES;
  const nextIndex = (currentSlide + 1) % TOTAL_SLIDES;
  const prevSlideData = allSlides[prevIndex];
  const nextSlideData = allSlides[nextIndex];

  const headerContext = isPadaSlide(currentSlideData)
    ? `पद ${toDevanagariNumber(currentSlideData.id)} · ${currentSlideData.theme}`
    : sectionLabelForIntro(currentSlideData.type);

  const resumeTarget = useMemo(() => {
    if (savedResumeIndex === null || savedResumeIndex === 0) return null;
    const s = allSlides[savedResumeIndex];
    return {
      index: savedResumeIndex,
      label: isPadaSlide(s) ? `पद ${toDevanagariNumber(s.id)} — ${s.firstLine}` : s.title,
    };
  }, [savedResumeIndex]);

  const slideVariants = {
    enter: (dir: number) => ({
      opacity: 0,
      x: dir * 18,
    }),
    center: {
      opacity: 1,
      x: 0,
    },
    exit: (dir: number) => ({
      opacity: 0,
      x: dir * -14,
    }),
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300 divya-darshan-shell">
        {/* Subtle Reading Progress Hairline */}
        <div className="no-print fixed top-0 right-0 left-0 z-50 h-[2px] bg-[var(--border)] dd-progress">
          <motion.div
            className="h-full bg-[var(--accent)]"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        {/* Quiet Top Exhibition Header */}
        <header
          className={cn(
            "no-print sticky top-0 z-40 h-14 transition-colors duration-300 dd-topbar",
            isScrolled
              ? "border-b border-[var(--border)] bg-[var(--bar-bg)] backdrop-blur-md"
              : "bg-[var(--canvas)]/92 backdrop-blur-sm"
          )}
        >
          <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-8 lg:px-14 dd-topbar-inner">
            {/* Brand */}
            <button
              type="button"
              onClick={() => goToSlide(0)}
              className="flex min-w-0 items-center gap-2.5 text-left transition-opacity hover:opacity-80"
              title="Return to opening folio"
            >
              <BrandMark />
              <span className="truncate font-devanagari text-[1.02rem] leading-none text-[var(--ink)]">
                श्री हित चौरासी जी
              </span>
              <span className="hidden font-ui text-[0.66rem] uppercase tracking-[0.18em] text-[var(--muted)] sm:inline">
                Divya Darshan
              </span>
            </button>

            {/* Center Quiet Context */}
            <p className="hidden max-w-xs truncate font-editorial text-sm italic text-[var(--muted)] lg:block">
              {headerContext}
            </p>

            {/* Right Controls */}
            <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
              <button
                type="button"
                onClick={() => openIndex(true)}
                aria-label="Search verses"
                title="Search verses ( / )"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--muted)] transition-colors hover:bg-[var(--surface-elevated)] hover:text-[var(--ink)]"
              >
                <Search className="h-[15px] w-[15px]" strokeWidth={1.6} />
              </button>

              <button
                type="button"
                onClick={() => openIndex(false)}
                aria-label="Open index"
                title="Index ( I )"
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--border)] px-2.5 font-ui text-[0.7rem] uppercase tracking-[0.12em] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--ink)]"
              >
                <List className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span className="hidden sm:inline">Index</span>
              </button>

              <button
                type="button"
                onClick={toggleBookmark}
                aria-pressed={isCurrentBookmarked}
                aria-label={isCurrentBookmarked ? "Remove bookmark" : "Bookmark this folio"}
                title={isCurrentBookmarked ? "Remove bookmark ( B )" : "Bookmark ( B )"}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-[var(--surface-elevated)]",
                  isCurrentBookmarked ? "text-[var(--accent)]" : "text-[var(--muted)] hover:text-[var(--ink)]"
                )}
              >
                <Bookmark
                  className={cn("h-[15px] w-[15px]", isCurrentBookmarked && "fill-[var(--accent)]")}
                  strokeWidth={1.6}
                />
              </button>

              <button
                type="button"
                onClick={cycleLanguage}
                title={LANG_TITLE[lang]}
                aria-label={LANG_TITLE[lang]}
                className="h-8 rounded-full px-2 font-ui text-[0.7rem] font-medium tracking-wide text-[var(--ink-secondary)] transition-colors hover:bg-[var(--surface-elevated)] hover:text-[var(--accent)]"
              >
                {LANG_LABEL[lang]}
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                title={theme === "dark" ? "Light ivory mode ( T )" : "Dark umber mode ( T )"}
                className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--muted)] transition-colors hover:bg-[var(--surface-elevated)] hover:text-[var(--ink)]"
              >
                {theme === "dark" ? (
                  <Sun className="h-[15px] w-[15px]" strokeWidth={1.6} />
                ) : (
                  <Moon className="h-[15px] w-[15px]" strokeWidth={1.6} />
                )}
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                title="Fullscreen ( F )"
                className="hidden h-8 w-8 items-center justify-center rounded-full text-[var(--muted)] transition-colors hover:bg-[var(--surface-elevated)] hover:text-[var(--ink)] sm:flex"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-[15px] w-[15px]" strokeWidth={1.6} />
                ) : (
                  <Maximize2 className="h-[15px] w-[15px]" strokeWidth={1.6} />
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Exhibition Reading Stage */}
        <main className="min-h-[calc(100vh-3.5rem)] pb-24 dd-stage">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentKey}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            >
              {isPadaSlide(currentSlideData) ? (
                <PadaSlideView
                  slide={currentSlideData}
                  lang={lang}
                  isBookmarked={isCurrentBookmarked}
                  onToggleBookmark={toggleBookmark}
                  onExpandImage={setLightboxAsset}
                  prevLink={{
                    eyebrow: isPadaSlide(prevSlideData)
                      ? `Previous · पद ${toDevanagariNumber(prevSlideData.id)}`
                      : `Previous · ${sectionLabelForIntro(prevSlideData.type)}`,
                    label: getSlideLabel(prevSlideData),
                    onClick: prevSlide,
                  }}
                  nextLink={{
                    eyebrow: isPadaSlide(nextSlideData)
                      ? `Next · पद ${toDevanagariNumber(nextSlideData.id)}`
                      : `Next · ${sectionLabelForIntro(nextSlideData.type)}`,
                    label: getSlideLabel(nextSlideData),
                    onClick: nextSlide,
                  }}
                />
              ) : (
                <IntroSlideView
                  slide={currentSlideData}
                  lang={lang}
                  onStartReading={() => goToSlide(1)}
                  onOpenIndex={() => openIndex(false)}
                  resumeTarget={currentSlide === 0 ? resumeTarget : null}
                  onResume={goToSlide}
                  onExpandImage={setLightboxAsset}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Whisper-Quiet Bottom Reader Dock */}
        <div className="no-print pointer-events-none fixed right-0 bottom-0 left-0 z-40 px-4 pb-4 dd-dock-wrap">
          <div className="pointer-events-auto mx-auto flex max-w-2xl items-center justify-between gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bar-bg)] px-2.5 py-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.28)] backdrop-blur-md sm:px-3 dd-dock">
            {/* Previous */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous folio"
              title="Previous ( ← )"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--ink-secondary)] transition-colors hover:bg-[var(--surface-elevated)] hover:text-[var(--ink)]"
            >
              <ChevronLeft className="h-4.5 w-4.5" strokeWidth={1.7} />
            </button>

            {/* Center Info + Controls */}
            <div className="flex min-w-0 flex-1 items-center justify-center gap-3 px-1">
              <button
                type="button"
                onClick={() => openIndex(false)}
                title="Jump to any folio"
                className="flex min-w-0 items-center gap-2 rounded-full px-2 py-1 transition-colors hover:bg-[var(--surface-elevated)]"
              >
                <span className="shrink-0 font-ui text-xs font-medium text-[var(--ink)] tabular-nums">
                  {currentSlide + 1} <span className="text-[var(--muted)]">/ {TOTAL_SLIDES}</span>
                </span>
                <span className="hidden h-3 w-px bg-[var(--border-strong)] sm:inline-block" aria-hidden="true" />
                <span className="hidden max-w-[14rem] truncate font-devanagari text-[0.88rem] text-[var(--ink-secondary)] sm:inline">
                  {getSlideLabel(currentSlideData)}
                </span>
              </button>

              {/* Autoplay */}
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-pressed={isPlaying}
                aria-label={isPlaying ? "Pause autoplay" : "Start autoplay"}
                title={isPlaying ? "Pause autoplay ( P )" : "Autoplay every 8s ( P )"}
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors",
                  isPlaying
                    ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "border-transparent text-[var(--muted)] hover:bg-[var(--surface-elevated)] hover:text-[var(--ink)]"
                )}
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5" strokeWidth={1.9} />
                ) : (
                  <Play className="h-3.5 w-3.5 translate-x-[0.5px]" strokeWidth={1.9} />
                )}
              </button>

              {/* Audio Recitation (Web Speech API) */}
              {speechSupported && (
                <button
                  type="button"
                  onClick={toggleSpeech}
                  aria-pressed={isSpeaking}
                  aria-label={isSpeaking ? "Stop recitation" : "Listen to verse recitation"}
                  title={isSpeaking ? "Stop recitation" : "Recite aloud"}
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors",
                    isSpeaking
                      ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                      : "border-transparent text-[var(--muted)] hover:bg-[var(--surface-elevated)] hover:text-[var(--ink)]"
                  )}
                >
                  {isSpeaking ? (
                    <VolumeX className="h-3.5 w-3.5" strokeWidth={1.8} />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5" strokeWidth={1.8} />
                  )}
                </button>
              )}
            </div>

            {/* Next */}
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next folio"
              title="Next ( → )"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--ink-secondary)] transition-colors hover:bg-[var(--surface-elevated)] hover:text-[var(--ink)]"
            >
              <ChevronRight className="h-4.5 w-4.5" strokeWidth={1.7} />
            </button>
          </div>
        </div>

        {/* Slide-Over Index Drawer */}
        <IndexDrawer
          isOpen={isIndexOpen}
          currentSlide={currentSlide}
          bookmarks={bookmarks}
          focusSearchToken={focusSearchToken}
          onSelectSlide={goToSlide}
          onClose={() => setIsIndexOpen(false)}
        />

        {/* Sacred Artwork Lightbox */}
        <ArtworkLightbox asset={lightboxAsset} onClose={() => setLightboxAsset(null)} />
      </div>
    </MotionConfig>
  );
}
