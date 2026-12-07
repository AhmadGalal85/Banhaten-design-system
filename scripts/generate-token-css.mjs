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
      fontFamilies.arabic ?? '"Noto Sans Arabic"',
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
  // Custom properties inherit their computed values, not a live var() graph.
  // Rebind every component alias that depends on a theme, color, or effect token.
  const dependencies = new Set([
    ...[tokens.tokens?.theme, tokens.tokens?.colorMode].flatMap((modes) =>
      Object.values(modes ?? {}).flatMap((values) =>
        Object.keys(values).map(tokenToCustomProperty),
      ),
    ),
    ...Object.keys(tokens.cssVariables?.effects ?? {}),
    ...Object.keys(tokens.cssVariables?.darkEffects ?? {}),
    ...Object.keys(tokens.cssContract?.shadcnAliases ?? {}),
  ])
  const remaining = new Map(
    cssVariableDeclarations(tokens, "system", "typography", "components"),
  )
  const dependentAliases = []
  let addedAlias

  do {
    addedAlias = false
    for (const [name, value] of remaining) {
      const references = [...value.matchAll(/var\(\s*(--[a-z0-9-]+)/gi)]
      if (!references.some(([, reference]) => dependencies.has(reference))) continue

      dependentAliases.push([name, value])
      dependencies.add(name)
      remaining.delete(name)
      addedAlias = true
    }
  } while (addedAlias)

  return mergeDeclarations(
    aliasDeclarations(tokens.cssContract?.shadcnAliases),
    cssVariableDeclarations(tokens, "scopedAliases"),
    dependentAliases,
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

  return mergeDeclarations(
    primitiveAliasDeclarations(themeValues),
    liveTokenDeclarations(themeValues),
    colorModeDeclarations(tokens, colorMode),
  )
}

// Every palette step that any theme or color mode aliases, such as
// --bh-violet-400. Each step has one value everywhere, so all of them are
// declared for every theme and mode: a palette token either exists in every
// theme or not at all. Theme-relative `colors/*` aliases are not palette steps.
function paletteDeclarations(tokens) {
  return mergeDeclarations(
    ...Object.values(tokens.tokens?.theme ?? {}).map((values) => primitiveAliasDeclarations(values)),
    ...Object.values(tokens.tokens?.colorMode ?? {}).map((values) =>
      primitiveAliasDeclarations(values, ["colors/"]),
    ),
  )
}

function colorModeDeclarations(tokens, colorMode) {
  const modeValues = tokens.tokens?.colorMode?.[colorMode] ?? {}
  const effects = {
    ...tokens.cssVariables?.effects,
    ...(colorMode === "dark" ? tokens.cssVariables?.darkEffects : {}),
  }

  return mergeDeclarations(
    paletteDeclarations(tokens),
    primitiveAliasDeclarations(modeValues, ["colors/"]),
    liveTokenDeclarations(modeValues),
    Object.entries(effects).map(([name, token]) => [name, token.value]),
    scopedAliasDeclarations(tokens),
  )
}

function formatRule(selector, declarations) {
  return `${selector} {\n${declarations
    .map(([name, value]) => `  ${name}: ${value};`)
    .join("\n")}\n}`
}

function formatThemeRules(rules) {
  // Factor equal declarations into selector groups. Each theme still declares
  // every value locally; this never relies on inheritance from another theme.
  const sharedDeclarations = new Map()
  for (const { selectors, declarations } of rules) {
    for (const [name, value] of declarations) {
      const key = JSON.stringify([name, value])
      if (!sharedDeclarations.has(key)) {
        sharedDeclarations.set(key, { declaration: [name, value], selectors: [] })
      }
      sharedDeclarations.get(key).selectors.push(...selectors)
    }
  }
  const groups = new Map()
  for (const { declaration, selectors } of sharedDeclarations.values()) {
    const selector = selectors.join(",\n")
    if (!groups.has(selector)) groups.set(selector, [])
    groups.get(selector).push(declaration)
  }
  return [...groups].map(([selector, declarations]) => formatRule(selector, declarations))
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
  const alternateThemes = themes.filter((theme) => theme !== defaultTheme)
  const rootDeclarations = mergeDeclarations(
    rootContractDeclarations(tokens),
    fontDeclarations(tokens),
    themeDeclarations(tokens, defaultTheme, "light"),
    tokenDeclarations(tokens.tokens?.numbers),
    tokenDeclarations(tokens.tokens?.radius?.[defaultRadius]),
    aliasDeclarations(tokens.cssContract?.shadcnAliases),
    radiusAliasDeclarations(),
  )
  const lightRules = [
    { selectors: [":root", `[data-theme="${defaultTheme}"]`], declarations: rootDeclarations },
    ...alternateThemes.map((theme) => ({
      selectors: [`[data-theme="${theme}"]`],
      declarations: themeDeclarations(tokens, theme, "light"),
    })),
  ]
  const darkSelectors = [".dark", ...themes.flatMap((theme) => [
    `.dark[data-theme="${theme}"]`,
    `.dark [data-theme="${theme}"]`,
  ])]
  const darkDeclarations = colorModeDeclarations(tokens, "dark")
  const lightValues = lightRules.map(({ declarations }) => new Map(declarations))
  const commonDeclarations = darkDeclarations.filter(([name, value]) =>
    lightValues.every((values) => values.get(name) === value),
  )
  const commonNames = new Set(commonDeclarations.map(([name]) => name))
  const modeSpecific = (declarations) => declarations.filter(([name]) => !commonNames.has(name))
  const sections = [
    "/* Banhaten design system tokens: deterministically generated from tokens/banhaten.tokens.json and tokens/banhaten.utilities.css. */",
    formatRule(
      [...lightRules.flatMap(({ selectors }) => selectors), ...darkSelectors].join(",\n"),
      commonDeclarations,
    ),
    lightThemeSectionStart,
    ...formatThemeRules(lightRules.map((rule) => ({
      ...rule,
      declarations: modeSpecific(rule.declarations),
    }))),
  ]

  sections.push(
    lightThemeSectionEnd,
    darkThemeSectionStart,
    formatRule(
      darkSelectors.join(",\n"),
      modeSpecific(darkDeclarations),
    ),
    darkThemeSectionEnd,
  )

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
