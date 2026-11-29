import type { BrandTheme, Direction, RadiusMode, Theme } from "../app/types"

/** One look of the living stage: every axis the system themes along. */
export type Look = {
  brand: number
  mode: Theme
  font: number
  radius: number
  direction: Direction
}

export type LookAxis = keyof Look

// Swatches preview other palettes, so they can't come from the active theme's tokens.
export const lookBrands: { id: BrandTheme; label: string; swatch: string }[] = [
  { id: "purple", label: "Purple", swatch: "#6D28D9" },
  { id: "blue", label: "Blue", swatch: "#3276FF" },
  { id: "green", label: "Green", swatch: "#07712C" },
  { id: "pink", label: "Pink", swatch: "#D10A60" },
  { id: "orange", label: "Orange", swatch: "#F97316" },
  { id: "teal", label: "Teal", swatch: "#0E7490" },
  { id: "olive", label: "Olive", swatch: "#4E6503" },
  { id: "brown", label: "Brown", swatch: "#CD6103" },
  { id: "yellow", label: "Yellow", swatch: "#F7C407" },
  { id: "gray", label: "Gray", swatch: "#1A1A1A" },
]

/** English and Arabic pairs, so a font change shows in both languages. Mono sits between the two sans faces, so every step reads. */
export const lookFonts = [
  { label: "Inter", arabicLabel: "Noto Sans Arabic", english: "Inter", arabic: "Noto Sans Arabic", fallback: "sans-serif" },
  { label: "Geist Mono", arabicLabel: "Noto Sans Arabic", english: "Geist Mono", arabic: "Noto Sans Arabic", fallback: "monospace" },
  { label: "Geist Sans", arabicLabel: "IBM Plex Sans Arabic", english: "Geist Sans", arabic: "IBM Plex Sans Arabic", fallback: "sans-serif" },
]

export const lookRadii: { id: RadiusMode; label: string }[] = [
  { id: "default", label: "Default" },
  { id: "rounded", label: "Rounded" },
  { id: "sharp", label: "Sharp" },
]

export const initialLook: Look = { brand: 0, mode: "light", font: 0, radius: 0, direction: "ltr" }

/**
 * The order axes change in, one per beat. Palette changes every other beat, and
 * the quiet changes (corners, font) always sit next to a loud one, so no two
 * beats in a row look alike.
 */
export const lookBeats: LookAxis[] = [
  "brand", "radius", "brand", "direction", "brand", "font", "mode",
  "brand", "radius", "brand", "direction", "font", "brand", "mode",
]

export function nextLook(look: Look, axis: LookAxis): Look {
  switch (axis) {
    case "brand": return { ...look, brand: (look.brand + 1) % lookBrands.length }
    case "font": return { ...look, font: (look.font + 1) % lookFonts.length }
    case "radius": return { ...look, radius: (look.radius + 1) % lookRadii.length }
    case "mode": return { ...look, mode: look.mode === "light" ? "dark" : "light" }
    case "direction": return { ...look, direction: look.direction === "ltr" ? "rtl" : "ltr" }
  }
}

/** Scoped font tokens: the root resolves --bh-font-family once, so the stage re-declares it. */
export function lookFontStyle(font: number): Record<string, string> {
  const option = lookFonts[font]
  return {
    "--bh-font-family-english": `"${option.english}"`,
    "--bh-font-family-arabic": `"${option.arabic}"`,
    "--bh-font-family-fallback": option.fallback,
    "--bh-font-family": "var(--bh-font-family-english), var(--bh-font-family-arabic), var(--bh-font-family-fallback)",
    "--font-sans": "var(--bh-font-family)",
    fontFamily: "var(--bh-font-family)",
  }
}
