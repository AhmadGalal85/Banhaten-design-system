// Exports every cover (#covers) as a 1920 × 1080 PNG from the running dev
// server, with headless Chromium.
//
//   node playground/scripts/capture-covers.mjs                 all covers, blue
//   node playground/scripts/capture-covers.mjs wall mirror     only these covers
//   COVER_BRAND=green node playground/scripts/capture-covers.mjs
//   COVER_SCALE=2 node ...                                      3840 × 2160 files
//   COVER_URL=http://127.0.0.1:5174 node ...                    another dev server
//
// Files land in playground/output/covers, which git ignores.
import fs from "node:fs"
import { createRequire } from "node:module"
import path from "node:path"
import { fileURLToPath } from "node:url"

const playground = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..").replaceAll("\\", "/")
const require = createRequire(`${playground}/package.json`)
const { chromium } = require("playwright")

const ids = ["product", "hero", "perspective", "cascade", "agents", "phones", "wall", "mirror", "brands", "parts", "type"]
const only = process.argv.slice(2)
const brand = process.env.COVER_BRAND ?? "blue"
const scale = Number(process.env.COVER_SCALE ?? 1)
const base = (process.env.COVER_URL ?? "http://127.0.0.1:5178").replace(/\/$/, "")
const outDir = `${playground}/output/covers`
const profileDir = `${playground}/output/covers-automation-profile`

// Chromium keeps only the last --disable-features, so Playwright's own list is
// replaced by one merged list that also turns off the two autofill features.
const bundle = fs.readFileSync(`${playground}/node_modules/playwright-core/lib/coreBundle.js`, "utf8")
const start = bundle.indexOf("disabledFeatures = [")
const listSource = bundle.slice(start, bundle.indexOf("].filter(Boolean)", start))
const defaults = [...listSource.matchAll(/^\s*"([A-Za-z]+)",?\s*$/gm)].map((match) => match[1])
if (defaults.length < 5) throw new Error("Could not read Playwright's default disabled features")
const merged = [...defaults, "AutofillAiWalletPrivatePasses", "AutofillAmbientAutofill"]

fs.mkdirSync(outDir, { recursive: true })
fs.mkdirSync(profileDir, { recursive: true })

const context = await chromium.launchPersistentContext(profileDir, {
  headless: true,
  viewport: { width: 1920, height: 1080 },
  deviceScaleFactor: scale,
  colorScheme: "light",
  locale: "en-US",
  reducedMotion: "reduce",
  ignoreDefaultArgs: [`--disable-features=${defaults.join(",")}`],
  args: [`--disable-features=${merged.join(",")}`],
})
const page = context.pages()[0] ?? await context.newPage()

for (const id of ids.filter((item) => !only.length || only.includes(item))) {
  await page.goto(`${base}/#cover-view/${id}/${brand}`)
  const cover = page.locator('[data-slot="cover"]').first()
  await cover.waitFor()
  await page.waitForLoadState("networkidle")
  await page.evaluate(() => document.fonts.ready)
  // Lazy example screens show a pulsing placeholder until they load.
  await page.waitForFunction(() => !document.querySelector('[data-slot="cover"] .animate-pulse'), null, { timeout: 20000 })
  await page.evaluate(() => Promise.all([...document.images].map((image) => image.complete ? null : new Promise((done) => { image.onload = image.onerror = done }))))
  await page.waitForTimeout(400)
  const file = `${outDir}/cover-${id}-${brand}${scale === 1 ? "" : `@${scale}x`}.png`
  await cover.screenshot({ path: file })
  console.log(file)
}

await context.close()
