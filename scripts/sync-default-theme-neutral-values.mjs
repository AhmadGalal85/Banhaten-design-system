#!/usr/bin/env node

import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const sourceRoot = path.join(repoRoot, "tokens", "source")
const contractPath = path.join(sourceRoot, "contract.json")
const colorModeRoot = path.join(sourceRoot, "foundations", "color-mode")
const write = process.argv.includes("--write")
const unexpectedArguments = process.argv
  .slice(2)
  .filter((argument) => argument !== "--write")

if (unexpectedArguments.length > 0) {
  throw new Error(`Unknown argument(s): ${unexpectedArguments.join(", ")}`)
}

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value)
}

function assertThemeName(value, field) {
  if (typeof value !== "string" || !/^[a-z0-9-]+$/.test(value)) {
    throw new Error(`${field} must be a non-empty lowercase theme name.`)
  }

  return value
}

function assertModeNames(value, field) {
  if (
    !Array.isArray(value) ||
    value.length === 0 ||
    value.some((mode) => typeof mode !== "string" || !/^[a-z0-9-]+$/.test(mode))
  ) {
    throw new Error(`${field} must be a non-empty list of lowercase mode names.`)
  }

  return value
}

function isNeutralToken(tokenName) {
  return tokenName.startsWith("colors/neutral/") ||
    tokenName.startsWith("colors/neutral ")
}

function sameToken(left, right) {
  return JSON.stringify(left) === JSON.stringify(right)
}

async function readJson(filePath, label) {
  const value = JSON.parse(await fs.readFile(filePath, "utf8"))
  if (!isRecord(value)) throw new Error(`${label} must be a JSON object.`)
  return value
}

async function writeJson(filePath, value) {
  await fs.writeFile(filePath, `${JSON.stringify(value, null, 2)}\n`)
}

function themePath(theme) {
  return path.join(sourceRoot, "foundations", "themes", `${theme}.json`)
}

function resolveThemeValue(themeValues, tokenName, seen = new Set()) {
  if (seen.has(tokenName)) {
    throw new Error(`Circular theme alias while resolving ${tokenName}.`)
  }

  const token = themeValues[tokenName]
  if (!isRecord(token) || typeof token.value !== "string") {
    throw new Error(`Missing theme token required by semantic alias: ${tokenName}`)
  }

  if (typeof token.alias === "string" && token.alias.startsWith("colors/")) {
    return resolveThemeValue(themeValues, token.alias, new Set([...seen, tokenName]))
  }

  return token.value
}

async function colorModeFiles(modes) {
  const files = []

  for (const mode of modes) {
    const directory = path.join(colorModeRoot, mode)
    const names = (await fs.readdir(directory))
      .filter((name) => name.endsWith(".json"))
      .sort()

    for (const name of names) files.push(path.join(directory, name))
  }

  return files
}

const contract = await readJson(contractPath, "token contract")
const cssContract = contract.values?.cssContract
if (!isRecord(cssContract)) throw new Error("Token contract is missing cssContract.")

const defaultThemeName = assertThemeName(cssContract.defaultTheme, "defaultTheme")
const neutralThemeName = assertThemeName(
  cssContract.defaultNeutralTheme,
  "defaultNeutralTheme",
)
const supportedThemes = assertModeNames(contract.values?.modes?.theme, "modes.theme")
const colorModes = assertModeNames(contract.values?.modes?.color, "modes.color")

for (const theme of [defaultThemeName, neutralThemeName]) {
  if (!supportedThemes.includes(theme)) {
    throw new Error(`${theme} must be listed in modes.theme.`)
  }
}

const defaultThemeFile = themePath(defaultThemeName)
const neutralThemeFile = themePath(neutralThemeName)
const defaultTheme = await readJson(defaultThemeFile, `${defaultThemeName} theme`)
const neutralTheme = await readJson(neutralThemeFile, `${neutralThemeName} theme`)

if (!isRecord(defaultTheme.values) || !isRecord(neutralTheme.values)) {
  throw new Error("Default and neutral themes must contain token value maps.")
}

const changes = []
let defaultThemeChanged = false

for (const [tokenName, neutralToken] of Object.entries(neutralTheme.values)) {
  if (!isNeutralToken(tokenName)) continue

  const currentToken = defaultTheme.values[tokenName]
  if (sameToken(currentToken, neutralToken)) continue

  changes.push(
    `${defaultThemeName} theme ${tokenName}: ${currentToken?.value ?? "missing"} -> ${neutralToken.value}`,
  )
  defaultTheme.values[tokenName] = structuredClone(neutralToken)
  defaultThemeChanged = true
}

if (write && defaultThemeChanged) await writeJson(defaultThemeFile, defaultTheme)

for (const filePath of await colorModeFiles(colorModes)) {
  const relativePath = path.relative(repoRoot, filePath)
  const source = await readJson(filePath, relativePath)
  if (!isRecord(source.values)) {
    throw new Error(`${relativePath} must contain a token value map.`)
  }

  let fileChanged = false
  for (const [tokenName, token] of Object.entries(source.values)) {
    if (!isRecord(token) || typeof token.alias !== "string") continue
    if (!isNeutralToken(token.alias)) continue

    const expectedValue = resolveThemeValue(defaultTheme.values, token.alias)
    if (token.value === expectedValue) continue

    changes.push(`${relativePath} ${tokenName}: ${token.value} -> ${expectedValue}`)
    token.value = expectedValue
    fileChanged = true
  }

  if (write && fileChanged) await writeJson(filePath, source)
}

if (changes.length === 0) {
  console.log("Default theme neutral values are synchronized.")
  process.exit(0)
}

if (!write) {
  console.error("Default theme neutral values are out of sync:")
  for (const change of changes.slice(0, 30)) console.error(`- ${change}`)
  if (changes.length > 30) console.error(`- ...and ${changes.length - 30} more`)
  console.error("Run npm run tokens:aliases:sync to synchronize them.")
  process.exit(1)
}

console.log(`Synchronized ${changes.length} default neutral token value(s).`)
