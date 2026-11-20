import type { ArabicFont, EnglishFont } from "./types"

export type FontOption<T extends string> = {
  id: T
  isDefault?: boolean
  label: string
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
    cssFamily: '"Inter", sans-serif',
    weights: [400, 500, 600, 700],
  },
  {
    id: "geist-sans",
    label: "Geist Sans",
    cssFamily: '"Geist Sans", sans-serif',
    weights: [400, 500, 600, 700],
  },
  {
    id: "geist-mono",
    label: "Geist Mono",
    cssFamily: '"Geist Mono", monospace',
    weights: [400, 500, 600, 700],
  },
] satisfies FontOption<EnglishFont>[]

export const arabicFontOptions = [
  {
    id: "noto-sans-arabic",
    isDefault: true,
    label: "Noto Sans",
    cssFamily: '"Noto Sans Arabic", sans-serif',
    weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  },
  {
    id: "ibm-plex-sans-arabic",
    label: "IBM Plex Sans",
    cssFamily: '"IBM Plex Sans Arabic", sans-serif',
    weights: [100, 200, 300, 400, 500, 600, 700],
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

