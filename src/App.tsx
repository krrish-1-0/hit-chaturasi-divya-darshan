import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Pause, 
  Maximize2,
  Minimize2,
  BookOpen,
  Languages,
  Music,
  Heart,
  Flower2,
  Moon,
  Sun,
  Sparkles
} from 'lucide-react';
import { cn } from './utils/cn';
import { padas, introSlides, closingSlides, type PadasData, type IntroSlide } from './data/chaturasi';

const colorThemes = {
  peacock: {
    bg: 'from-blue-950 via-indigo-900 to-purple-950',
    accent: 'text-amber-300',
    border: 'border-amber-300/30',
    glow: 'shadow-amber-500/20',
    particle: 'bg-amber-300'
  },
  lotus: {
    bg: 'from-pink-950 via-rose-900 to-purple-950',
    accent: 'text-pink-300',
    border: 'border-pink-300/30',
    glow: 'shadow-pink-500/20',
    particle: 'bg-pink-300'
  },
  sunrise: {
    bg: 'from-orange-900 via-amber-800 to-yellow-900',
    accent: 'text-yellow-200',
    border: 'border-yellow-200/30',
    glow: 'shadow-yellow-500/20',
    particle: 'bg-yellow-200'
  },
  midnight: {
    bg: 'from-slate-950 via-blue-950 to-indigo-950',
    accent: 'text-cyan-300',
    border: 'border-cyan-300/30',
    glow: 'shadow-cyan-500/20',
    particle: 'bg-cyan-300'
  },
  golden: {
    bg: 'from-yellow-900 via-amber-900 to-orange-950',
    accent: 'text-amber-200',
    border: 'border-amber-200/30',
    glow: 'shadow-amber-400/20',
    particle: 'bg-amber-200'
  },
  twilight: {
    bg: 'from-purple-950 via-fuchsia-950 to-pink-950',
    accent: 'text-fuchsia-300',
    border: 'border-fuchsia-300/30',
    glow: 'shadow-fuchsia-500/20',
    particle: 'bg-fuchsia-300'
  },
  blossom: {
    bg: 'from-rose-900 via-pink-900 to-purple-950',
    accent: 'text-rose-300',
    border: 'border-rose-300/30',
    glow: 'shadow-rose-500/20',
    particle: 'bg-rose-300'
  },
  river: {
    bg: 'from-cyan-950 via-teal-900 to-blue-950',
    accent: 'text-teal-300',
    border: 'border-teal-300/30',
    glow: 'shadow-teal-500/20',
    particle: 'bg-teal-300'
  }
};

const allSlides: (PadasData | IntroSlide)[] = [
  ...introSlides,
  ...padas,
  ...closingSlides
];

function isPadas(slide: PadasData | IntroSlide): slide is PadasData {
  return 'firstLine' in slide && 'meaningHindi' in slide;
}

function FloatingParticles({ theme }: { theme: keyof typeof colorThemes }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className={cn("absolute rounded-full opacity-20", colorThemes[theme].particle)}
          initial={{
            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
            y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
            scale: Math.random() * 0.5 + 0.2
          }}
          animate={{
            y: [null, -100],
            opacity: [0.1, 0.3, 0.1]
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "linear"
          }}
          style={{
            width: Math.random() * 8 + 4,
            height: Math.random() * 8 + 4
          }}
        />
      ))}
    </div>
  );
}

function IntroSlideView({ slide, lang }: { slide: IntroSlide; lang: 'hi' | 'en' }) {
  const theme: keyof typeof colorThemes = slide.type === 'cover' ? 'peacock' : 
    slide.type === 'mangalacharan' ? 'golden' :
    slide.type === 'falstuti' ? 'river' :
    slide.type === 'raagsankhya' ? 'midnight' :
    slide.type === 'jaykara' ? 'blossom' : 'peacock';
  
  const colors = colorThemes[theme];

  return (
    <div className={cn("relative min-h-screen bg-gradient-to-br", colors.bg)}>
      <FloatingParticles theme={theme} />
      
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-8 md:p-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl w-full"
        >
          {slide.image && (
            <motion.div 
              className="mb-8 flex justify-center"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className={cn("relative rounded-3xl overflow-hidden shadow-2xl", colors.glow)}>
                <img 
                  src={slide.image} 
                  alt={slide.title}
                  className="w-full max-w-md h-64 md:h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
            </motion.div>
          )}

          <div className={cn("text-center mb-8 p-8 rounded-3xl border backdrop-blur-sm bg-white/5", colors.border)}>
            {slide.type === 'cover' && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="mb-6 flex justify-center"
              >
                <Flower2 className="w-16 h-16 text-amber-300" />
              </motion.div>
            )}
            
            <h1 className={cn("text-4xl md:text-6xl font-bold mb-4", colors.accent)}>
              {slide.title}
            </h1>
            {slide.subtitle && (
              <p className="text-xl md:text-2xl text-white/90 font-light italic">
                {slide.subtitle}
              </p>
            )}
          </div>

          {slide.content && (
            <div className="grid gap-4">
              {slide.type === 'mangalacharan' || slide.type === 'falstuti' || slide.type === 'raagsankhya' || slide.type === 'jaykara' ? (
                <div className={cn("p-6 md:p-8 rounded-2xl border backdrop-blur-md bg-black/20", colors.border)}>
                  <div className="space-y-3 text-center">
                    {slide.content.map((line, idx) => (
                      <p key={idx} className={cn("text-lg md:text-xl font-medium", colors.accent)}>
                        {line}
                      </p>
                    ))}
                  </div>
                  {slide.hindiContent && lang === 'hi' && (
                    <div className="mt-6 pt-6 border-t border-white/20 space-y-2 text-white/80 text-center">
                      {slide.hindiContent.slice(slide.content.length).map((line, idx) => (
                        <p key={idx} className="text-base md:text-lg">{line}</p>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                slide.content.map((paragraph, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className={cn("p-5 rounded-xl border backdrop-blur-sm bg-white/5", colors.border)}
                  >
                    <p className="text-white/90 text-base md:text-lg leading-relaxed">
                      {paragraph}
                    </p>
                  </motion.div>
                ))
              )}
            </div>
          )}

          {slide.hindiContent && slide.type !== 'mangalacharan' && slide.type !== 'falstuti' && slide.type !== 'raagsankhya' && slide.type !== 'jaykara' && (
            <div className="mt-6 grid gap-4">
              {slide.hindiContent.map((paragraph, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className={cn("p-5 rounded-xl border backdrop-blur-sm bg-white/5", colors.border)}
                >
                  <p className="text-white/90 text-base md:text-lg leading-relaxed font-medium">
                    {paragraph}
                  </p>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

function PadasSlideView({ slide, lang }: { slide: PadasData; lang: 'hi' | 'en' }) {
  const colors = colorThemes[slide.colorTheme];

  return (
    <div className={cn("relative min-h-screen bg-gradient-to-br", colors.bg)}>
      <FloatingParticles theme={slide.colorTheme} />
      
      <div className="relative z-10 min-h-screen flex flex-col p-6 md:p-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="flex-1 max-w-6xl mx-auto w-full flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className={cn("px-4 py-2 rounded-full border backdrop-blur-sm bg-white/10", colors.border)}>
              <span className={cn("text-sm font-bold", colors.accent)}>पद {slide.id}</span>
            </div>
            <div className="flex items-center gap-2 text-white/70">
              {slide.colorTheme === 'midnight' && <Moon className="w-4 h-4" />}
              {slide.colorTheme === 'sunrise' && <Sun className="w-4 h-4" />}
              {slide.colorTheme === 'peacock' && <Sparkles className="w-4 h-4" />}
              {slide.colorTheme === 'blossom' && <Flower2 className="w-4 h-4" />}
              {slide.colorTheme === 'golden' && <Sun className="w-4 h-4" />}
              <span className="text-xs md:text-sm">{slide.theme}</span>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 grid md:grid-cols-2 gap-6 md:gap-8 items-start">
            {/* Left Column - Original Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className={cn("p-6 md:p-8 rounded-3xl border backdrop-blur-md bg-black/20", colors.border, colors.glow, "shadow-xl")}
            >
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className={cn("w-5 h-5", colors.accent)} />
                <h2 className={cn("text-lg font-semibold", colors.accent)}>मूल पद / Original Verse</h2>
              </div>
              <div className="space-y-3">
                {slide.text.split('\n').map((line, idx) => (
                  <p 
                    key={idx} 
                    className={cn(
                      "text-lg md:text-2xl leading-relaxed font-medium",
                      line.includes('जै श्री') || line.includes('(जै') ? colors.accent : "text-white/95"
                    )}
                  >
                    {line}
                  </p>
                ))}
              </div>
            </motion.div>

            {/* Right Column - Image and Meaning */}
            <div className="space-y-6">
              {slide.image && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className={cn("rounded-3xl overflow-hidden border shadow-xl", colors.border, colors.glow)}
                >
                  <img 
                    src={slide.image} 
                    alt={slide.firstLine}
                    className="w-full h-48 md:h-64 object-cover"
                  />
                </motion.div>
              )}

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className={cn("p-6 md:p-8 rounded-3xl border backdrop-blur-md bg-white/5", colors.border)}
              >
                <div className="flex items-center gap-2 mb-4">
                  <Heart className={cn("w-5 h-5", colors.accent)} />
                  <h2 className={cn("text-lg font-semibold", colors.accent)}>
                    {lang === 'hi' ? 'अर्थ / Meaning' : 'Meaning / अर्थ'}
                  </h2>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-white/60 mb-2">हिंदी अर्थ</h3>
                    <p className="text-white/90 text-base md:text-lg leading-relaxed">
                      {slide.meaningHindi}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-white/10">
                    <h3 className="text-sm font-medium text-white/60 mb-2">English Meaning</h3>
                    <p className="text-white/80 text-sm md:text-base leading-relaxed italic">
                      {slide.meaningEnglish}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [lang, setLang] = useState<'hi' | 'en'>('hi');
  const [showControls, setShowControls] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % allSlides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + allSlides.length) % allSlides.length);
  }, []);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Escape') {
        if (document.fullscreenElement) {
          document.exitFullscreen();
        }
      } else if (e.key === 'f' || e.key === 'F') {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen();
        } else {
          document.exitFullscreen();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  // Auto-play
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isPlaying) {
      interval = setInterval(() => {
        nextSlide();
      }, 8000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, nextSlide]);

  // Fullscreen change listener
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  const currentSlideData = allSlides[currentSlide];
  const slideNumber = currentSlide + 1;
  const totalSlides = allSlides.length;
  const progress = (slideNumber / totalSlides) * 100;

  return (
    <div 
      className="relative w-full h-screen overflow-hidden bg-black"
      onMouseMove={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
    >
      <AnimatePresence mode="wait">
        {isPadas(currentSlideData) ? (
          <motion.div
            key={`padas-${currentSlideData.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <PadasSlideView slide={currentSlideData} lang={lang} />
          </motion.div>
        ) : (
          <motion.div
            key={`intro-${currentSlideData.type}-${currentSlide}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <IntroSlideView slide={currentSlideData} lang={lang} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-white/10 z-50">
        <motion.div
          className="h-full bg-gradient-to-r from-amber-400 to-pink-400"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: showControls ? 1 : 0, y: showControls ? 0 : 20 }}
        transition={{ duration: 0.3 }}
        className="fixed bottom-0 left-0 right-0 z-50 p-4"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between gap-4 p-3 rounded-2xl backdrop-blur-xl bg-black/40 border border-white/10 shadow-2xl">
            {/* Slide Info */}
            <div className="flex items-center gap-3 text-white/80">
              <span className="text-sm font-medium whitespace-nowrap">
                {slideNumber} / {totalSlides}
              </span>
              <span className="hidden md:inline text-white/40">|</span>
              <span className="hidden md:inline text-sm truncate max-w-xs">
                {isPadas(currentSlideData) ? currentSlideData.firstLine : currentSlideData.title}
              </span>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={prevSlide}
                className="p-2 rounded-xl hover:bg-white/10 text-white/80 transition-colors"
                title="Previous Slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={cn(
                  "p-2 rounded-xl transition-colors",
                  isPlaying ? "bg-amber-500/20 text-amber-300" : "hover:bg-white/10 text-white/80"
                )}
                title={isPlaying ? "Pause" : "Auto Play"}
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </button>
              
              <button
                onClick={nextSlide}
                className="p-2 rounded-xl hover:bg-white/10 text-white/80 transition-colors"
                title="Next Slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Utility Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setLang(lang === 'hi' ? 'en' : 'hi')}
                className="p-2 rounded-xl hover:bg-white/10 text-white/80 transition-colors"
                title="Toggle Language"
              >
                <Languages className="w-5 h-5" />
              </button>
              
              <button
                onClick={toggleFullscreen}
                className="p-2 rounded-xl hover:bg-white/10 text-white/80 transition-colors"
                title="Toggle Fullscreen"
              >
                {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Slide Thumbnails */}
          <div className="mt-3 hidden lg:flex items-center gap-1 overflow-x-auto pb-2 scrollbar-hide">
            {allSlides.map((slide, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                className={cn(
                  "flex-shrink-0 w-10 h-10 rounded-lg text-xs font-medium transition-all",
                  idx === currentSlide
                    ? "bg-amber-500 text-white scale-110"
                    : "bg-white/10 text-white/60 hover:bg-white/20 hover:text-white"
                )}
                title={isPadas(slide) ? slide.firstLine : slide.title}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Corner Decorations */}
      <div className="fixed top-4 left-4 z-40 pointer-events-none">
        <div className="flex items-center gap-2 text-white/60">
          <Music className="w-4 h-4" />
          <span className="text-xs font-medium">Shri Hit Chaturasi Ji</span>
        </div>
      </div>

      <div className="fixed top-4 right-4 z-40 pointer-events-none">
        <div className="flex items-center gap-2 text-white/60">
          <Sparkles className="w-4 h-4" />
          <span className="text-xs font-medium">Radhavallabh Sampradaya</span>
        </div>
      </div>
    </div>
  );
}
