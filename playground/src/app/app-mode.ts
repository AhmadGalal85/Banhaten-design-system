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
import { brandThemes, getPageFromHash, type PlaygroundPage } from "./navigation"
import { catalogCssTokenNames } from "./token-pages"
import type { BrandTheme, Direction, RadiusMode, Theme } from "./types"

export function useDocumentMode(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  React.useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
    document.documentElement.setAttribute("data-theme", brandTheme)
    document.documentElement.setAttribute("data-radius", radiusMode)
    document.documentElement.setAttribute("dir", direction)
    document.documentElement.setAttribute(
      "lang",
      direction === "rtl" ? "ar" : "en"
    )
  }, [theme, direction, brandTheme, radiusMode])
}

export function useTokenValues(
  theme: Theme,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode,
  direction: Direction
) {
  const [tokens, setTokens] = React.useState<Record<string, string>>({})

  React.useLayoutEffect(() => {
    const styles = getComputedStyle(document.documentElement)
    const allTokenNames = Array.from(
      new Set([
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
        ...catalogCssTokenNames,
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
  }, [theme, brandTheme, radiusMode, direction])

  return tokens
}

export function usePlaygroundPage() {
  const [page, setPage] = React.useState<PlaygroundPage>(() =>
    getPageFromHash(window.location.hash)
  )

  React.useEffect(() => {
    const syncPage = () => setPage(getPageFromHash(window.location.hash))

    window.addEventListener("hashchange", syncPage)
    return () => window.removeEventListener("hashchange", syncPage)
  }, [])

  return page
}

export function getInitialTheme(): Theme {
  const theme = new URLSearchParams(window.location.search).get("theme")
  return theme === "dark" ? "dark" : "light"
}

export function getInitialBrandTheme(): BrandTheme {
  const brandTheme = new URLSearchParams(window.location.search).get("brand")

  if (brandTheme === "yellow") {
    return "orange"
  }

  return brandThemes.some((theme) => theme.id === brandTheme)
    ? (brandTheme as BrandTheme)
    : "blue"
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
