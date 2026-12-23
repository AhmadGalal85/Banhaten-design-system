import * as React from "react"

import type { Appearance } from "@/app/appearance"
import { getArabicFontOption, getEnglishFontOption } from "@/app/font-options"
import { typographyStyles } from "@/typography-spec"

export const neutrals = ["theme", "gray", "slate", "sage", "mauve"] as const
export type Neutral = (typeof neutrals)[number]

/** What the board changes on top of the library's own themes and corner styles. */
export type Tune = {
  /** A custom brand color, or "" to use the brand theme. */
  primary: string
  neutral: Neutral
  /** Corner radius of a medium surface in px, or null to use the corner style. */
  corner: number | null
  /** Percentages of the library's own values. */
  spacing: number
  shadow: number
  text: number
  /** One weight for every heading style, or null to keep each style's own. */
  weight: number | null
}

export const defaultTune: Tune = {
  primary: "", neutral: "theme", corner: null, spacing: 100, shadow: 100, text: 100, weight: null,
}

export const tuneRange = {
  corner: [0, 16],
  spacing: [80, 120],
  shadow: [0, 300],
  text: [90, 115],
} as const

export const headingWeights = [400, 500, 600, 700]

const hexColor = /^#[0-9a-f]{6}$/i
export const isHexColor = (value: string) => hexColor.test(value)

// --- Color -------------------------------------------------------------------

type Lch = [lightness: number, chroma: number, hue: number]

const toLinear = (value: number) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
const toGamma = (value: number) => (value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055)

function linearChannels(hex: string) {
  return [1, 3, 5].map((start) => toLinear(parseInt(hex.slice(start, start + 2), 16) / 255))
}

function hexToLch(hex: string): Lch {
  const [r, g, b] = linearChannels(hex)
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, Math.hypot(a, bb), Math.atan2(bb, a)]
}

function lchToHex([lightness, chroma, hue]: Lch): string {
  const light = Math.min(1, Math.max(0, lightness))
  // Give up chroma, not hue or lightness, when the color falls outside sRGB.
  for (let c = chroma; ; c = Math.max(0, c - 0.005)) {
    const a = c * Math.cos(hue)
    const b = c * Math.sin(hue)
    const l = (light + 0.3963377774 * a + 0.2158037573 * b) ** 3
    const m = (light - 0.1055613458 * a - 0.0638541728 * b) ** 3
    const s = (light - 0.0894841775 * a - 1.291485548 * b) ** 3
    const channels = [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
    ]
    if (c === 0 || channels.every((value) => value >= -0.0005 && value <= 1.0005)) {
      return `#${channels
        .map((value) => Math.round(toGamma(Math.min(1, Math.max(0, value))) * 255).toString(16).padStart(2, "0"))
        .join("")}`.toUpperCase()
    }
  }
}

function luminance(hex: string) {
  const [r, g, b] = linearChannels(hex)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrast(first: string, second: string) {
  const [dark, light] = [luminance(first), luminance(second)].sort((a, b) => a - b)
  return (light + 0.05) / (dark + 0.05)
}

/** Moves a color toward black or white until it reads on the background. */
function readable(hex: string, background: string, ratio: number) {
  let [lightness, chroma, hue] = hexToLch(hex)
  const step = luminance(background) > 0.5 ? -0.01 : 0.01
  let color = hex.toUpperCase()
  while (contrast(color, background) < ratio && lightness > 0 && lightness < 1) {
    lightness += step
    color = lchToHex([lightness, chroma, hue])
  }
  return color
}

const white = "#FFFFFF"
const black = "#000000"
const darkSurface = "#242424"

/** Black or white, whichever is safe on the color. White wins whenever it passes. */
export const onColor = (hex: string) => (contrast(white, hex) >= 4.5 ? white : black)

/** Every brand token for light and dark mode, from one color. */
function brandTokens(primary: string): Record<string, string> {
  const tokens: Record<string, string> = {}
  for (const dark of [false, true]) {
    const surface = dark ? darkSurface : white
    // A near-black brand would vanish on a dark page.
    const solid = dark ? readable(primary, surface, 1.9) : primary.toUpperCase()
    const on = onColor(solid)
    const [lightness, chroma, hue] = hexToLch(solid)
    // Hover and press move away from the label color, so the label stays readable.
    const away = on === white ? (lightness < 0.3 ? 1 : -1) : 1
    const shade = (amount: number) => {
      const color = lchToHex([lightness + away * amount, chroma, hue])
      return contrast(on, color) >= 4.5 ? color : solid
    }
    const tint = (l: number, c: number) => lchToHex([l, Math.min(chroma, 0.2) * c, hue])
    const content = readable(solid, dark ? darkSurface : "#F5F5F5", 4.5)
    const [contentLightness, contentChroma, contentHue] = hexToLch(content)
    const strong = lchToHex([contentLightness + (dark ? 0.08 : -0.08), contentChroma, contentHue])
    // The mark inside a checkbox is white in light mode and the label color in dark mode.
    const control = dark ? solid : readable(solid, white, 4.5)
    const end = dark ? "-dark" : ""
    const mode = dark ? "-dark" : "-light"
    Object.assign(tokens, {
      [`interactive-default${end}`]: solid,
      [`interactive-hover${end}`]: shade(0.05),
      [`interactive-pressed${end}`]: shade(0.09),
      [`color-on-brand${mode}`]: on,
      [`content${mode}`]: content,
      [`content-strong${mode}`]: strong,
      [`link${mode}`]: content,
      [`link-hover${mode}`]: strong,
      [`focused${mode}`]: readable(solid, surface, 3),
      [`indicator${end}`]: readable(solid, surface, 3),
      [`checkbox-bg-default${end}`]: control,
      [`checkbox-bg-hover${end}`]: control,
      [`radiobutton-bg-default${end}`]: control,
      [`radiobutton-bg-hover${end}`]: control,
      [`border-border-strong${end}`]: content,
      [`border-border-subtle${end}`]: dark ? tint(0.42, 0.6) : tint(0.82, 0.5),
      [`surface-base${end}`]: solid,
      [`surface-bold${mode}`]: shade(0.05),
      [`surface-strong${mode}`]: dark ? tint(0.42, 0.8) : strong,
      [`surface-soft${mode}`]: dark ? tint(0.34, 0.6) : tint(0.93, 0.25),
      [`surface-subtle${mode}`]: dark ? `rgb(from ${solid} r g b / 0.12)` : tint(0.97, 0.12),
    })
  }
  return Object.fromEntries(Object.entries(tokens).map(([name, value]) => [`--bh-colors-brand-${name}`, value]))
}

function neutralTokens(neutral: Neutral): Record<string, string> {
  if (neutral === "theme") return {}
  const tokens: Record<string, string> = {}
  for (const step of [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]) {
    tokens[`--bh-colors-neutral-${step}`] = `var(--bh-${neutral}-${step})`
    tokens[`--bh-colors-neutral-dark-${step}`] = `var(--bh-${neutral}-dark-${step})`
  }
  // Gray names its dark overlays the other way round from the tinted neutrals.
  const darkAlpha = neutral === "gray" ? "gray-dark-alpha" : `${neutral}-alpha-dark`
  for (const step of [50, 100, 200, 300, 400, 500]) {
    tokens[`--bh-colors-neutral-alpha-${step}`] = `var(--bh-${neutral}-alpha-${step})`
    tokens[`--bh-colors-neutral-alpha-dark-${step}`] = `var(--bh-${darkAlpha}-${step})`
  }
  return tokens
}

// --- Shape, space, depth and type ----------------------------------------------

export const spaceScale = [
  ["xxs-2", 2], ["xs-4", 4], ["sm-6", 6], ["md-8", 8], ["lg-10", 10], ["xl-12", 12], ["2xl-14", 14],
  ["3xl-16", 16], ["4xl-20", 20], ["5xl-24", 24], ["6xl-32", 32], ["7xl-40", 40], ["8xl-48", 48], ["9xl-64", 64],
] as const

const radiusScale = [
  ["radius-xs-2", 2], ["radius-sm-4", 4], ["radius-md-6", 6], ["radius-lg-8", 8], ["radius-xl-10", 10],
  ["radius-2xl-12", 12], ["radius-3xl-16", 16], ["radius-4xl-20", 20], ["radius-5xl-24", 24], ["radius-6xl-28", 28],
  ["control-sm", 4], ["control-md", 6], ["control-default", 8], ["control-lg", 10],
] as const

function radiusTokens(corner: number | null) {
  if (corner === null) return {}
  return Object.fromEntries(radiusScale.map(([name, size]) => [`--bh-${name}`, `${Math.round((size * corner) / 8)}px`]))
}

function spacingTokens(percent: number) {
  if (percent === 100) return {}
  // Hairlines and the 2px step stay put: they round to nothing or double.
  return Object.fromEntries(
    spaceScale.slice(1).map(([name, size]) => [`--bh-space-${name}`, `${Math.round((size * percent) / 100)}px`])
  )
}

function typeTokens(percent: number, weight: number | null) {
  const tokens: Record<string, string> = {}
  for (const style of typographyStyles) {
    if (percent !== 100) {
      tokens[`${style.token}-font-size`] = `${Math.round((style.fontSize * percent) / 10) / 10}px`
      tokens[`${style.token}-line-height`] = `${Math.round((style.lineHeight * percent) / 100)}px`
    }
    if (weight !== null && style.group === "Heading") tokens[`${style.token}-font-weight`] = String(weight)
  }
  return tokens
}

export const elevationLevels = ["01", "02", "03", "04", "05", "06", "07"]
const shadowTokens = [
  ...elevationLevels.flatMap((level) => [`--elevation-${level}`, `--elevation-${level}-shadow`]),
  "--elevation-component-default", "--elevation-component-raised", "--elevation-component-surface",
]

/** Scales the cast shadows. The 1px ring and the inner highlights keep their strength. */
export function scaleShadow(shadow: string, percent: number) {
  return shadow
    .split(/,(?![^(]*\))/)
    .map((layer) => {
      if (/inset/.test(layer) || /0px 0px 0px 1px/.test(layer)) return layer.trim()
      return layer.trim().replace(/\/\s*([\d.]+)\s*\)/, (_, alpha: string) =>
        `/ ${Math.min(1, Math.round((Number(alpha) * percent) / 0.1) / 1000)})`)
    })
    .join(", ")
}

export function themeTokens(tune: Tune): Record<string, string> {
  return {
    ...neutralTokens(tune.neutral),
    ...(isHexColor(tune.primary) ? brandTokens(tune.primary) : {}),
    ...radiusTokens(tune.corner),
    ...spacingTokens(tune.spacing),
    ...typeTokens(tune.text, tune.weight),
  }
}

export type BoardTheme = {
  /** The resolved value of a token, after the board's changes. */
  value: (token: string) => string
  shadows: Record<string, string>
}

/**
 * Applies the board's overrides to the document root, so menus and dialogs that
 * render outside the page follow too, and removes them when the board closes.
 */
export function useBoardTheme(settings: Appearance, tune: Tune): BoardTheme {
  const [theme, setTheme] = React.useState<BoardTheme>(() => ({ value: () => "", shadows: {} }))
  const applied = React.useRef(new Map<string, string>())
  const ownShadows = React.useRef<{ key: unknown[]; values: [token: string, value: string][] } | null>(null)

  React.useLayoutEffect(() => {
    const root = document.documentElement
    const styles = getComputedStyle(root)
    // Only what changed: every write here restyles the whole page.
    const apply = (tokens: Record<string, string>) => {
      for (const [name, value] of Object.entries(tokens)) {
        if (applied.current.get(name) === value) continue
        root.style.setProperty(name, value)
        applied.current.set(name, value)
      }
    }
    const remove = (names: string[]) => {
      for (const name of names) if (applied.current.delete(name)) root.style.removeProperty(name)
    }

    const tokens = themeTokens(tune)
    remove([...applied.current.keys()].filter((name) => !(name in tokens) && !shadowTokens.includes(name)))
    apply(tokens)

    let shadows: Record<string, string> = {}
    if (tune.shadow === 100) {
      remove(shadowTokens)
    } else {
      // Scale the theme's own shadows, never ones this board already scaled.
      const key = [settings, tune.primary, tune.neutral]
      if (!ownShadows.current || key.some((item, index) => item !== ownShadows.current!.key[index])) {
        remove(shadowTokens)
        ownShadows.current = { key, values: shadowTokens.map((token) => [token, styles.getPropertyValue(token).trim()]) }
      }
      shadows = Object.fromEntries(ownShadows.current.values.map(([token, value]) => [token, scaleShadow(value, tune.shadow)]))
      apply(shadows)
    }

    const read = new Map<string, string>()
    setTheme({
      shadows,
      value: (token) => {
        if (!read.has(token)) read.set(token, styles.getPropertyValue(token).trim())
        return read.get(token)!
      },
    })
  }, [settings, tune])

  React.useLayoutEffect(() => {
    const tokens = applied.current
    return () => {
      for (const name of tokens.keys()) document.documentElement.style.removeProperty(name)
      tokens.clear()
    }
  }, [])

  return theme
}

// --- Sharing -------------------------------------------------------------------

const cssBlock = (selector: string, tokens: Record<string, string>) =>
  `${selector} {\n${Object.entries(tokens).map(([name, value]) => `  ${name}: ${value};`).join("\n")}\n}`

/** The look as something to paste into a project that already uses Banhaten. */
export function themeCode(settings: Appearance, tune: Tune, shadows: Record<string, string>) {
  const english = getEnglishFontOption(settings.englishFont)
  const arabic = getArabicFontOption(settings.arabicFont)
  const fonts = {
    ...(english.isDefault ? {} : {
      "--bh-font-family-english": english.cssFamily.split(",")[0],
      "--bh-font-family-fallback": english.cssFamily.split(",")[1].trim(),
    }),
    ...(arabic.isDefault ? {} : { "--bh-font-family-arabic": arabic.cssFamily.split(",")[0] }),
  }
  const attributes = [
    settings.theme === "dark" && 'class="dark"',
    `data-theme="${settings.brandTheme}"`,
    `data-radius="${settings.radiusMode}"`,
    settings.direction === "rtl" && 'dir="rtl" lang="ar"',
  ].filter(Boolean)
  const tokens = { ...fonts, ...themeTokens(tune) }
  const mode = settings.theme === "dark" ? ".dark" : ":not(.dark)"
  return [
    `<!-- On your root element -->\n<html ${attributes.join(" ")}>`,
    Object.keys(tokens).length
      ? `/* After the Banhaten stylesheet */\n${cssBlock(":root[data-theme]", tokens)}` : "",
    Object.keys(shadows).length
      ? `/* Shadows for ${settings.theme} mode */\n${cssBlock(`:root[data-theme]${mode}`, shadows)}` : "",
  ].filter(Boolean).join("\n\n")
}

const within = (value: number, [min, max]: readonly [number, number]) => Math.min(max, Math.max(min, value))

export function readTune(search: string): Tune {
  const params = new URLSearchParams(search)
  const number = (key: string, range: readonly [number, number]) => {
    const value = params.get(key)
    return value && Number.isFinite(Number(value)) ? within(Math.round(Number(value)), range) : null
  }
  const primary = `#${params.get("primary") ?? ""}`
  const neutral = neutrals.find((item) => item === params.get("neutral"))
  const weight = Number(params.get("weight"))
  return {
    primary: isHexColor(primary) ? primary.toUpperCase() : "",
    neutral: neutral ?? "theme",
    corner: number("corner", tuneRange.corner),
    spacing: number("spacing", tuneRange.spacing) ?? 100,
    shadow: number("shadow", tuneRange.shadow) ?? 100,
    text: number("text", tuneRange.text) ?? 100,
    weight: headingWeights.includes(weight) ? weight : null,
  }
}

/** Keeps the look in the address, so a refresh or a copied link brings it back. */
export function writeTune(tune: Tune) {
  const url = new URL(window.location.href)
  for (const key of Object.keys(defaultTune) as (keyof Tune)[]) {
    const value = tune[key]
    if (value === defaultTune[key] || value === null) url.searchParams.delete(key)
    else url.searchParams.set(key, String(value).replace("#", ""))
  }
  window.history.replaceState(window.history.state, "", url)
}
