#!/usr/bin/env node

import { readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { assertTokenCatalog } from "./token-schema.mjs"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const tokensPath = path.join(repoRoot, "tokens", "banhaten.tokens.json")
const authoredUtilitiesPath = path.join(
  repoRoot,
  "tokens",
  "banhaten.utilities.css",
)
const cssPath = path.join(repoRoot, "registry", "styles", "globals.css")
const args = new Set(process.argv.slice(2))
const lightThemeSectionStart =
  "/* Banhaten brand theme light token modes: generated from tokens/banhaten.tokens.json. */"
const lightThemeSectionEnd = "/* End Banhaten brand theme light token modes. */"
const darkThemeSectionStart =
  "/* Banhaten brand theme dark token modes: generated from tokens/banhaten.tokens.json. */"
const darkThemeSectionEnd = "/* End Banhaten brand theme dark token modes. */"
const authoredUtilitiesSectionStart = "/* Banhaten authored token utilities. */"
const tokenSectionEnd = "/* End Banhaten design system tokens. */"

function readJson(filePath) {
  return JSON.parse(readFileSync(filePath, "utf8"))
}

function tokenToCustomProperty(tokenName) {
  const slug = tokenName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")

  return `--bh-${slug}`
}

function formatTokenValue(tokenName, token) {
  if (typeof token?.value === "number") {
    return tokenName.startsWith("opacity/")
      ? Number(token.value / 100).toString()
      : `${token.value}px`
  }

  return String(token?.value ?? "")
}

function tokenDeclarations(values = {}) {
  return Object.entries(values).map(([tokenName, token]) => [
    tokenToCustomProperty(tokenName),
    formatTokenValue(tokenName, token),
  ])
}

function liveTokenDeclarations(values = {}) {
  return Object.entries(values).map(([tokenName, token]) => [
    tokenToCustomProperty(tokenName),
    typeof token?.alias === "string"
      ? `var(${tokenToCustomProperty(token.alias)})`
      : formatTokenValue(tokenName, token),
  ])
}

function primitiveAliasDeclarations(values = {}, excludedPrefixes = []) {
  const primitiveValues = new Map()

  for (const [tokenName, token] of Object.entries(values)) {
    if (typeof token?.alias !== "string") continue
    if (excludedPrefixes.some((prefix) => token.alias.startsWith(prefix))) continue

    const value = formatTokenValue(tokenName, token)
    const existing = primitiveValues.get(token.alias)
    if (existing !== undefined && existing !== value) {
      throw new Error(
        `Alias ${token.alias} resolves to both ${existing} and ${value}. Give the reviewed value a distinct provenance alias.`,
      )
    }
    primitiveValues.set(token.alias, value)
  }

  return [...primitiveValues].map(([alias, value]) => [
    tokenToCustomProperty(alias),
    value,
  ])
}

function cssVariableDeclarations(tokens, ...groups) {
  return groups.flatMap((group) =>
    Object.entries(tokens.cssVariables?.[group] ?? {}).map(([name, token]) => [
      name,
      token.value,
    ]),
  )
}

function aliasDeclarations(aliases = {}) {
  return Object.entries(aliases).map(([alias, target]) => [alias, `var(${target})`])
}

function radiusAliasDeclarations() {
  return [
    ["--radius", "var(--bh-control-default)"],
    ["--radius-lg", "var(--bh-radius-lg-8)"],
    ["--radius-md", "var(--bh-radius-md-6)"],
    ["--radius-sm", "var(--bh-radius-sm-4)"],
    ["--radius-xl", "var(--bh-radius-xl-10)"],
  ]
}

function fontDeclarations(tokens) {
  const fontFamilies = tokens.cssContract?.fontFamilies ?? {}
  return [
    ["--bh-font-family-english", fontFamilies.english ?? "Inter"],
    [
      "--bh-font-family-arabic",
      fontFamilies.arabic ?? '"IBM Plex Sans Arabic"',
    ],
    ["--bh-font-family-fallback", fontFamilies.fallback ?? "sans-serif"],
    [
      "--bh-font-family",
      tokens.cssContract?.fontFamily ??
        "var(--bh-font-family-english), var(--bh-font-family-arabic), var(--bh-font-family-fallback)",
    ],
    ["--font-sans", "var(--bh-font-family)"],
  ]
}

function scopedAliasDeclarations(tokens) {
  return mergeDeclarations(
    aliasDeclarations(tokens.cssContract?.shadcnAliases),
    cssVariableDeclarations(tokens, "scopedAliases"),
  )
}

function rootContractDeclarations(tokens) {
  return cssVariableDeclarations(
    tokens,
    "system",
    "typography",
    "effects",
    "components",
  )
}

function mergeDeclarations(...groups) {
  const merged = new Map()
  for (const group of groups) {
    for (const [name, value] of group) {
      const existing = merged.get(name)
      if (existing !== undefined && existing !== value) {
        throw new Error(
          `Conflicting generated declarations for ${name}: ${existing} and ${value}`,
        )
      }
      merged.set(name, value)
    }
  }
  return [...merged].sort(([left], [right]) => left.localeCompare(right))
}

function declarationsChangedFrom(base, next) {
  const baseValues = new Map(base)
  return next.filter(([name, value]) => baseValues.get(name) !== value)
}

function themeNames(tokens) {
  const themeValues = tokens.tokens?.theme ?? {}
  const modes = tokens.modes?.theme ?? Object.keys(themeValues)
  const missing = modes.filter((theme) => !themeValues[theme])
  if (missing.length > 0) {
    throw new Error(`Missing token theme definitions: ${missing.join(", ")}`)
  }
  return modes
}

function themeDeclarations(tokens, theme, colorMode) {
  const themeValues = tokens.tokens?.theme?.[theme] ?? {}
  const modeValues = tokens.tokens?.colorMode?.[colorMode] ?? {}

  return mergeDeclarations(
    primitiveAliasDeclarations(themeValues),
    liveTokenDeclarations(themeValues),
    primitiveAliasDeclarations(modeValues, ["colors/"]),
    liveTokenDeclarations(modeValues),
    scopedAliasDeclarations(tokens),
  )
}

function formatRule(selector, declarations) {
  return `${selector} {\n${declarations
    .map(([name, value]) => `  ${name}: ${value};`)
    .join("\n")}\n}`
}

function normalizeLineEndings(value) {
  return value.replace(/\r\n?/g, "\n")
}

function readAuthoredUtilities(filePath) {
  const source = normalizeLineEndings(readFileSync(filePath, "utf8")).trim()
  if (!source.startsWith(authoredUtilitiesSectionStart)) {
    throw new Error(
      `${path.relative(repoRoot, filePath)} must start with ${authoredUtilitiesSectionStart}`,
    )
  }
  if (source.includes(tokenSectionEnd)) {
    throw new Error(
      `${path.relative(repoRoot, filePath)} must not contain ${tokenSectionEnd}`,
    )
  }
  return source
}

function generateCss(tokens, authoredUtilities) {
  const defaultTheme = tokens.cssContract?.defaultTheme ?? "gray"
  const defaultRadius = tokens.cssContract?.defaultRadius ?? "default"
  const themes = themeNames(tokens)
  const rootSelector = `:root,\n[data-theme="${defaultTheme}"]`
  const rootDeclarations = mergeDeclarations(
    rootContractDeclarations(tokens),
    fontDeclarations(tokens),
    themeDeclarations(tokens, defaultTheme, "light"),
    tokenDeclarations(tokens.tokens?.numbers),
    tokenDeclarations(tokens.tokens?.radius?.[defaultRadius]),
    aliasDeclarations(tokens.cssContract?.shadcnAliases),
    radiusAliasDeclarations(),
  )
  const defaultLightDeclarations = themeDeclarations(
    tokens,
    defaultTheme,
    "light",
  )
  const sections = [
    "/* Banhaten design system tokens: deterministically generated from tokens/banhaten.tokens.json and tokens/banhaten.utilities.css. */",
    formatRule(rootSelector, rootDeclarations),
    lightThemeSectionStart,
  ]

  for (const theme of themes.filter((theme) => theme !== defaultTheme)) {
    const overrides = declarationsChangedFrom(
      defaultLightDeclarations,
      themeDeclarations(tokens, theme, "light"),
    )
    sections.push(
      formatRule(`[data-theme="${theme}"]`, overrides),
    )
  }

  sections.push(lightThemeSectionEnd)
  sections.push(
    formatRule(
      `.dark,\n.dark[data-theme="${defaultTheme}"],\n.dark [data-theme="${defaultTheme}"]`,
      mergeDeclarations(
        primitiveAliasDeclarations(tokens.tokens?.colorMode?.dark, ["colors/"]),
        liveTokenDeclarations(tokens.tokens?.colorMode?.dark),
        cssVariableDeclarations(tokens, "darkEffects"),
        scopedAliasDeclarations(tokens),
      ),
    ),
  )
  sections.push(darkThemeSectionStart)

  sections.push(darkThemeSectionEnd)

  for (const [radius, values] of Object.entries(tokens.tokens?.radius ?? {})) {
    sections.push(
      formatRule(
        `[data-radius="${radius}"]`,
        mergeDeclarations(tokenDeclarations(values), radiusAliasDeclarations()),
      ),
    )
  }

  sections.push(authoredUtilities, tokenSectionEnd)
  return `${sections.join("\n\n")}\n`
}

const tokens = readJson(tokensPath)
assertTokenCatalog(tokens, "tokens/banhaten.tokens.json")
const authoredUtilities = readAuthoredUtilities(authoredUtilitiesPath)
const generatedCss = generateCss(tokens, authoredUtilities)

if (args.has("--check")) {
  const currentCss = normalizeLineEndings(readFileSync(cssPath, "utf8"))
  if (generatedCss !== currentCss) {
    console.error("Generated token CSS is out of date. Run npm run tokens:build.")
    process.exit(1)
  }
  console.log("Generated token CSS is current.")
} else if (args.has("--write")) {
  writeFileSync(cssPath, generatedCss)
  console.log(`Generated ${path.relative(repoRoot, cssPath)}.`)
} else {
  process.stdout.write(generatedCss)
}
