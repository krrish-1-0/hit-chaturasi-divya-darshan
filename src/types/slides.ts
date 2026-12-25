import { padas, introSlides, closingSlides, type PadasData, type IntroSlide } from "../data/chaturasi";

export type SlideData = PadasData | IntroSlide;
export type LanguageMode = "both" | "hi" | "en";
export type ThemeMode = "dark" | "light";

export const allSlides: SlideData[] = [...introSlides, ...padas, ...closingSlides];

export const INTRO_COUNT = introSlides.length;
export const PADAS_COUNT = padas.length;
export const CLOSING_COUNT = closingSlides.length;
export const TOTAL_SLIDES = allSlides.length;

export function isPadaSlide(slide: SlideData): slide is PadasData {
  return "firstLine" in slide && "meaningHindi" in slide;
}

export function getSlideKey(slide: SlideData, index: number): string {
  if (isPadaSlide(slide)) {
    return `pada-${slide.id}`;
  }
  return `folio-${slide.type}-${index}`;
}

export function getSlideLabel(slide: SlideData): string {
  if (isPadaSlide(slide)) {
    return slide.firstLine;
  }
  return slide.title;
}

export function getSlideSubtitle(slide: SlideData): string {
  if (isPadaSlide(slide)) {
    return slide.theme;
  }
  return slide.subtitle ?? sectionLabelForIntro(slide.type);
}

export function sectionLabelForIntro(type: IntroSlide["type"]): string {
  switch (type) {
    case "cover":
      return "Opening Folio";
    case "intro":
      return "Introduction";
    case "mangalacharan":
      return "Invocation";
    case "falstuti":
      return "Closing Blessing";
    case "raagsankhya":
      return "Raga Index";
    case "jaykara":
      return "Salutations";
  }
}

export function isRefrainLine(line: string): boolean {
  const trimmed = line.trim();
  return (
    trimmed.includes("जै श्री") ||
    trimmed.includes("(जै") ||
    trimmed.includes("जय श्रीहित") ||
    trimmed.includes("हित हरिवंश")
  );
}

const DEVANAGARI_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

export function toDevanagariNumber(num: number): string {
  return String(num)
    .split("")
    .map((ch) => {
      const d = Number(ch);
      return Number.isNaN(d) ? ch : DEVANAGARI_DIGITS[d];
    })
    .join("");
}
