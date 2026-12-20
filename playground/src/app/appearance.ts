import * as React from "react"

import {
  getInitialArabicFont,
  getInitialBrandTheme,
  getInitialDirection,
  getInitialEnglishFont,
  getInitialRadiusMode,
  getInitialTheme,
} from "./app-mode"
import type { ArabicFont, BrandTheme, Direction, EnglishFont, RadiusMode, Theme } from "./types"

export type Appearance = {
  theme: Theme
  brandTheme: BrandTheme
  radiusMode: RadiusMode
  direction: Direction
  language: "ar" | "en"
  englishFont: EnglishFont
  arabicFont: ArabicFont
}

const initial: Appearance = {
  theme: "light", brandTheme: "gray", radiusMode: "default", direction: "ltr",
  language: "en", englishFont: "inter", arabicFont: "noto-sans-arabic",
}

export const UpdateAppearanceContext = React.createContext<(patch: Partial<Appearance>) => void>(() => {})
export const AppearanceContext = React.createContext<Appearance>(initial)

export function readAppearance(): Appearance {
  return {
    theme: getInitialTheme(),
    brandTheme: getInitialBrandTheme(),
    radiusMode: getInitialRadiusMode(),
    direction: getInitialDirection(),
    language: new URLSearchParams(window.location.search).get("lang") === "ar" ? "ar" : "en",
    englishFont: getInitialEnglishFont(),
    arabicFont: getInitialArabicFont(),
  }
}

const keys = {
  theme: "theme", brandTheme: "brand", radiusMode: "radius", direction: "dir",
  language: "lang", englishFont: "englishFont", arabicFont: "arabicFont",
} as const

// Write only committed choices. Never serialize a swatch hover or lose the current route.
export function appearanceLink(settings: Appearance, hash = window.location.hash) {
  const url = new URL(window.location.href)
  url.hash = hash
  for (const key of ["enFont", "font-en", "arFont", "font-ar"]) url.searchParams.delete(key)
  for (const key of Object.keys(keys) as (keyof Appearance)[]) {
    if (settings[key] === initial[key]) url.searchParams.delete(keys[key])
    else url.searchParams.set(keys[key], settings[key])
  }
  return url.href
}

export function useAppearanceSettings() {
  const [settings, setSettings] = React.useState(readAppearance)

  React.useEffect(() => {
    const restore = () => setSettings(readAppearance())
    window.addEventListener("popstate", restore)
    return () => window.removeEventListener("popstate", restore)
  }, [])

  const update = (patch: Partial<Appearance>) => {
    const next = { ...settings, ...patch }
    window.history.replaceState(window.history.state, "", appearanceLink(next))
    setSettings(next)
  }
  return { settings, update }
}
