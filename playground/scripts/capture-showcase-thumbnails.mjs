// Captures the thumbnails on the Showcase page (#showcase) from the running dev
// server, with headless Chromium. The list of items is read from the page itself,
// so a new entry in showcase-page.tsx needs no change here.
//
//   node playground/scripts/capture-showcase-thumbnails.mjs             every item
//   node playground/scripts/capture-showcase-thumbnails.mjs film craft  only these
//   SHOWCASE_URL=http://127.0.0.1:5176 node ...                          another server
//
// Files land in playground/showcase/public/showcase as 960 × 600 JPEGs.
import fs from "node:fs"
import { createRequire } from "node:module"
import path from "node:path"
import { fileURLToPath } from "node:url"

const playground = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..").replaceAll("\\", "/")
const require = createRequire(`${playground}/package.json`)
const { chromium } = require("playwright")

const only = process.argv.slice(2)
const base = (process.env.SHOWCASE_URL ?? "http://127.0.0.1:5174").replace(/\/$/, "")
const outDir = `${playground}/showcase/public/showcase`
const profileDir = `${playground}/output/showcase-automation-profile`
const viewport = { width: 1440, height: 900 }
const thumbnail = { width: 960, height: 600 }
// Pages that open on a heading: scroll this far (CSS px) first, so the frame shows the work.
const scrollBy = { brand: 310, covers: 230, craft: 560, "ground-up": 5670, reveal: 500 }
// Films that need longer than the default to draw something worth showing (ms).
// The pages with a step below stop on their moment, so they need almost no wait.
const waitMs = { brand: 11000, "dinner-club": 700, morph: 700, reveal: 7000, "store-film": 0 }

// Pages that open at rest and need a few steps before the frame says what they do.
const before = {
  "breakpoint-ruler": async (page) => {
    await page.evaluate(() => { location.hash = "#breakpoint-ruler/store" })
    await page.locator(".bp-pager").or(page.locator(".bp-stage [data-slot=badge]")).first().waitFor()
    await page.waitForTimeout(4000)
    await page.getByRole("slider", { name: "Width" }).press("PageDown")
    for (let more = 0; more < 4; more += 1) {
      await page.waitForTimeout(1200)
      await page.getByRole("button", { name: "Next change" }).click()
    }
  },
  // Two of the four guests have paid.
  "dinner-club": (page) => page.getByText("2/4", { exact: true }).waitFor(),
  // The switch, turned on.
  morph: async (page) => {
    await page.locator('.shift-stage[data-scene="switch"]').waitFor()
    await page.getByText("Accent", { exact: true }).waitFor()
  },
  // The dark theme halfway across the dashboard.
  "store-film": async (page) => {
    await page.addStyleTag({ content: ".store-controls { display: none !important; }" })
    await page.evaluate(() => window.__bhFilm.seek(12240))
  },
}

// Close-ups: this part of the page (CSS px) fills the picture instead of the whole window.
const closeUp = {
  "dinner-club": { x: 80, y: 49, width: 1280, height: 800 },
  morph: { x: 270, y: 153, width: 902, height: 564 },
  "store-film": { x: 130, y: 90, width: 1184, height: 740 },
}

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
  viewport,
  deviceScaleFactor: thumbnail.width / viewport.width,
  colorScheme: "light",
  locale: "en-US",
  ignoreDefaultArgs: [`--disable-features=${defaults.join(",")}`],
  args: [`--disable-features=${merged.join(",")}`],
})
const page = context.pages()[0] ?? await context.newPage()

await page.goto(`${base}/#showcase`)
await page.locator("[data-showcase-item]").first().waitFor({ timeout: 30000 })
const items = await page.$$eval("[data-showcase-item]", (links) =>
  links.map((link) => ({ id: link.getAttribute("data-showcase-item"), href: link.getAttribute("href") }))
)

const session = await context.newCDPSession(page)

async function settle() {
  await page.waitForLoadState("networkidle").catch(() => {})
  await page.evaluate(() => document.fonts.ready)
  await page
    .waitForFunction(
      () =>
        ![...document.querySelectorAll('[role="status"]')].some((node) =>
          /^Loading/.test(node.getAttribute("aria-label") ?? node.textContent ?? "")
        ),
      null,
      { timeout: 20000 }
    )
    .catch(() => {})
  await page.evaluate(() =>
    Promise.all([...document.images].map((image) => (image.complete ? null : new Promise((done) => { image.onload = image.onerror = done }))))
  )
}

for (const item of items.filter((entry) => !only.length || only.includes(entry.id))) {
  // A fresh document per item, so full-screen pages start from their first frame.
  await page.goto("about:blank")
  await page.goto(`${base}/${item.href}`)
  await settle()
  // Keep a shared film poster intact instead of capturing the player around it.
  if (await page.locator(`video[poster$="/showcase/${item.id}.jpg"]`).count()) continue
  // Scroll first: some films only start once they are in view.
  if (scrollBy[item.id]) await page.evaluate((y) => window.scrollTo(0, y), scrollBy[item.id])
  await before[item.id]?.(page)
  // Let intros and lazy screens play in before the frame is taken.
  await page.waitForTimeout(Number(process.env.SHOWCASE_WAIT ?? waitMs[item.id] ?? 3500))
  const file = `${outDir}/${item.id}.jpg`
  const clip = closeUp[item.id]
  if (clip) {
    const shot = { format: "jpeg", quality: 82, clip: { ...clip, scale: thumbnail.width / clip.width } }
    const { data } = await session.send("Page.captureScreenshot", shot)
    fs.writeFileSync(file, data, "base64")
  } else {
    await page.screenshot({ path: file, type: "jpeg", quality: 82 })
  }
  console.log(file)
}

await context.close()
