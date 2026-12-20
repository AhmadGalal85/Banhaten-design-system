import * as React from "react"

import { accordionTokenNames } from "../accordion-spec"
import { avatarTokenNames } from "../avatar-spec"
import { badgeTokenNames } from "../badge-spec"
import { buttonGroupTokenNames } from "../button-group-spec"
import { tokenNames } from "../button-spec"
import { checkboxTokenNames } from "../checkbox-spec"
import { dividerTokenNames } from "../divider-spec"
import { inputOtpTokenNames } from "../input-otp-spec"
import { inputTokenNames } from "../input-spec"
import { menuTokenNames } from "../menu-spec"
import { paginationTokenNames } from "../pagination-spec"
import { popoverTokenNames } from "../popover-spec"
import { progressSliderTokenNames } from "../progress-slider-spec"
import { radioCardTokenNames } from "../radio-card-spec"
import { radioGroupTokenNames } from "../radio-group-spec"
import { selectTokenNames } from "../select-spec"
import { sliderTokenNames } from "../slider-spec"
import { socialButtonTokenNames } from "../social-button-spec"
import { tagTokenNames } from "../tag-spec"
import { textareaTokenNames } from "../textarea-spec"
import { typographyTokenNames } from "../typography-spec"
import {
  arabicFontOptions,
  defaultArabicFont,
  defaultEnglishFont,
  englishFontOptions,
} from "./font-options"
import { brandThemes, getPageFromHash, type PlaygroundPage } from "./navigation"
import type {
  ArabicFont,
  BrandTheme,
  Direction,
  EnglishFont,
  RadiusMode,
  Theme,
} from "./types"

export function useDocumentMode(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode,
  englishFont: EnglishFont,
  arabicFont: ArabicFont,
  language: "en" | "ar" = "en"
) {
  React.useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
    document.documentElement.setAttribute("data-theme", brandTheme)
    document.documentElement.setAttribute("data-radius", radiusMode)
    document.documentElement.setAttribute("data-english-font", englishFont)
    document.documentElement.setAttribute("data-arabic-font", arabicFont)
    document.documentElement.setAttribute("dir", direction)
    // Standalone starters can use a localized root. The guide shell defaults to English.
    document.documentElement.lang = language
  }, [theme, direction, brandTheme, radiusMode, englishFont, arabicFont, language])
}

export function useTokenValues(
  theme: Theme,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode,
  direction: Direction,
  englishFont: EnglishFont,
  arabicFont: ArabicFont
) {
  const [tokens, setTokens] = React.useState<Record<string, string>>({})

  React.useLayoutEffect(() => {
    const styles = getComputedStyle(document.documentElement)
    const computedCssTokenNames = Array.from(
      { length: styles.length },
      (_, index) => styles.item(index)
    ).filter((name) => name.startsWith("--"))
    const allTokenNames = Array.from(
      new Set([
        ...computedCssTokenNames,
        ...tokenNames,
        ...avatarTokenNames,
        ...accordionTokenNames,
        ...badgeTokenNames,
        ...tagTokenNames,
        ...buttonGroupTokenNames,
        ...checkboxTokenNames,
        ...dividerTokenNames,
        ...inputTokenNames,
        ...inputOtpTokenNames,
        ...menuTokenNames,
        ...paginationTokenNames,
        ...popoverTokenNames,
        ...progressSliderTokenNames,
        ...radioCardTokenNames,
        ...radioGroupTokenNames,
        ...selectTokenNames,
        ...sliderTokenNames,
        ...socialButtonTokenNames,
        ...textareaTokenNames,
        ...typographyTokenNames,
      ])
    )

    setTokens(
      Object.fromEntries(
        allTokenNames.map((token) => [
          token,
          styles.getPropertyValue(token).trim(),
        ])
      )
    )
  }, [theme, brandTheme, radiusMode, direction, englishFont, arabicFont])

  return tokens
}

export function usePlaygroundPage() {
  const [page, setPage] = React.useState<PlaygroundPage>(() =>
    getPageFromHash(window.location.hash)
  )
  const [isPending, startTransition] = React.useTransition()

  React.useEffect(() => {
    // A transition keeps the current page on screen while the next one loads,
    // instead of swapping in the loading state, which React 19 then holds for
    // at least 300 ms on every first visit to a page.
    const syncPage = () =>
      startTransition(() => setPage(getPageFromHash(window.location.hash)))

    window.addEventListener("hashchange", syncPage)
    return () => window.removeEventListener("hashchange", syncPage)
  }, [])

  return { page, isPending }
}

export function getInitialTheme(): Theme {
  const theme = new URLSearchParams(window.location.search).get("theme")
  return theme === "dark" ? "dark" : "light"
}

export function getInitialBrandTheme(fallback: BrandTheme = "gray"): BrandTheme {
  const brandTheme = new URLSearchParams(window.location.search).get("brand")

  return brandThemes.find((theme) => theme.id === brandTheme)?.id ?? fallback
}

export function getInitialRadiusMode(): RadiusMode {
  const radiusMode = new URLSearchParams(window.location.search).get("radius")
  return radiusMode === "rounded" || radiusMode === "sharp"
    ? radiusMode
    : "default"
}

export function getInitialDirection(): Direction {
  const direction = new URLSearchParams(window.location.search).get("dir")
  return direction === "rtl" ? "rtl" : "ltr"
}

export function getInitialEnglishFont(): EnglishFont {
  const params = new URLSearchParams(window.location.search)
  const font =
    params.get("englishFont") || params.get("enFont") || params.get("font-en")

  return englishFontOptions.some((item) => item.id === font)
    ? (font as EnglishFont)
    : defaultEnglishFont
}

export function getInitialArabicFont(): ArabicFont {
  const params = new URLSearchParams(window.location.search)
  const font =
    params.get("arabicFont") || params.get("arFont") || params.get("font-ar")

  return arabicFontOptions.some((item) => item.id === font)
    ? (font as ArabicFont)
    : defaultArabicFont
}
