/**
 * Reverse-maps a measured pixel value back onto the Banhaten token that produced
 * it. Every spec the inspector prints therefore carries its `--bh-*` origin, and
 * any measurement with no token behind it is surfaced as an off-token value.
 */

export type TokenFamily = "radius" | "space" | "typography"

export type TokenMatch = {
  token: string
  value: string
}

const familyPrefixes: Record<TokenFamily, string[]> = {
  radius: ["--bh-radius-"],
  space: ["--bh-space-"],
  typography: ["--bh-text-"],
}

const TOLERANCE = 0.51

export function matchToken(
  px: number,
  tokens: Record<string, string>,
  family: TokenFamily
): TokenMatch | null {
  if (!Number.isFinite(px)) return null

  const prefixes = familyPrefixes[family]
  let fallback: TokenMatch | null = null

  for (const [token, rawValue] of Object.entries(tokens)) {
    if (!prefixes.some((prefix) => token.startsWith(prefix))) continue

    const value = rawValue.trim()
    if (!value) continue

    const parsed = parseLength(value)
    if (parsed === null) continue

    const delta = Math.abs(parsed - px)
    if (delta > TOLERANCE) continue

    const match = { token, value }

    // Prefer the canonical scale token (`--bh-space-md-8`) over aliases that
    // resolve to the same length (`--bh-border-width-default`).
    if (delta === 0) return match
    fallback = fallback || match
  }

  return fallback
}

export function formatPx(px: number) {
  const rounded = Math.round(px * 100) / 100
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2)
}

function parseLength(value: string): number | null {
  if (value.endsWith("px")) {
    const parsed = Number.parseFloat(value)
    return Number.isFinite(parsed) ? parsed : null
  }

  if (value.endsWith("rem")) {
    const parsed = Number.parseFloat(value)
    if (!Number.isFinite(parsed)) return null
    return parsed * rootFontSize()
  }

  if (/^-?\d+(\.\d+)?$/.test(value)) {
    return Number.parseFloat(value)
  }

  return null
}

let cachedRootFontSize: number | null = null

function rootFontSize() {
  if (cachedRootFontSize !== null) return cachedRootFontSize

  if (typeof window === "undefined") return 16

  const parsed = Number.parseFloat(
    window.getComputedStyle(document.documentElement).fontSize
  )
  cachedRootFontSize = Number.isFinite(parsed) ? parsed : 16

  return cachedRootFontSize
}
