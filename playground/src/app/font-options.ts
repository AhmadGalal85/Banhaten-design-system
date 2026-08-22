import type { ArabicFont, EnglishFont } from "./types"

export type FontOption<T extends string> = {
  id: T
  isDefault?: boolean
  label: string
  sample: string
  cssFamily: string
  weights: readonly number[]
}

export const defaultEnglishFont = "inter" satisfies EnglishFont
export const defaultArabicFont = "noto-sans-arabic" satisfies ArabicFont

export const englishFontOptions = [
  {
    id: "inter",
    isDefault: true,
    label: "Inter",
    sample: "Aa",
    cssFamily: '"Inter", sans-serif',
    weights: [400, 500, 600, 700],
  },
  {
    id: "geist-sans",
    label: "Geist Sans",
    sample: "Aa",
    cssFamily: '"Geist Sans", sans-serif',
    weights: [400, 500, 600, 700],
  },
  {
    id: "geist-mono",
    label: "Geist Mono",
    sample: "Aa 01",
    cssFamily: '"Geist Mono", monospace',
    weights: [400, 500, 600, 700],
  },
] satisfies FontOption<EnglishFont>[]

export const arabicFontOptions = [
  {
    id: "noto-sans-arabic",
    isDefault: true,
    label: "Noto Sans Arabic",
    sample: "\u0639\u0631\u0628\u064a",
    cssFamily: '"Noto Sans Arabic", sans-serif',
    weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  },
  {
    id: "ibm-plex-sans-arabic",
    label: "IBM Plex Sans Arabic",
    sample: "\u0639\u0631\u0628\u064a",
    cssFamily: '"IBM Plex Sans Arabic", sans-serif',
    weights: [100, 200, 300, 400, 500, 600, 700],
  },
  {
    id: "rubik",
    label: "Rubik",
    sample: "\u0639\u0631\u0628\u064a",
    cssFamily: '"Rubik", sans-serif',
    weights: [300, 400, 500, 600, 700, 800, 900],
  },
  {
    id: "cairo",
    label: "Cairo",
    sample: "\u0639\u0631\u0628\u064a",
    cssFamily: '"Cairo", sans-serif',
    weights: [200, 300, 400, 500, 600, 700, 800, 900],
  },
  {
    id: "tajawal",
    label: "Tajawal",
    sample: "\u0639\u0631\u0628\u064a",
    cssFamily: '"Tajawal", sans-serif',
    weights: [200, 300, 400, 500, 700, 800, 900],
  },
  {
    id: "guesswhat-exceptional",
    label: "Guesswhat",
    sample: "\u0639\u0631\u0628\u064a",
    cssFamily: '"Guesswhat Exceptional", sans-serif',
    weights: [400],
  },
  {
    id: "ko-gali-modern",
    label: "KO Gali",
    sample: "\u0639\u0631\u0628\u064a",
    cssFamily: '"KO Gali Modern", sans-serif',
    weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  },
  {
    id: "ko-sans",
    label: "KO Sans",
    sample: "\u0639\u0631\u0628\u064a",
    cssFamily: '"KO Sans", sans-serif',
    weights: [100, 200, 300, 400, 500, 600, 700],
  },
  {
    id: "palestine",
    label: "Palestine",
    sample: "\u0639\u0631\u0628\u064a",
    cssFamily: '"Palestine", sans-serif',
    weights: [400],
  },
  {
    id: "zanjabeel",
    label: "Zanjabeel",
    sample: "\u0639\u0631\u0628\u064a",
    cssFamily: '"Zanjabeel", sans-serif',
    weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  },
] satisfies FontOption<ArabicFont>[]

export function getEnglishFontOption(font: EnglishFont) {
  return (
    englishFontOptions.find((item) => item.id === font) ||
    englishFontOptions.find((item) => item.id === defaultEnglishFont) ||
    englishFontOptions[0]
  )
}

export function getArabicFontOption(font: ArabicFont) {
  return (
    arabicFontOptions.find((item) => item.id === font) ||
    arabicFontOptions.find((item) => item.id === defaultArabicFont) ||
    arabicFontOptions[0]
  )
}

export function getFontOptionLabel(option: FontOption<string>) {
  return option.isDefault ? `Default (${option.label})` : option.label
}
