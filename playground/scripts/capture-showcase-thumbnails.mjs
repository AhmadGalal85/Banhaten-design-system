// Captures the thumbnails on the Showcase page (#showcase) from the running dev
// server, with headless Chromium. The list of items is read from the page itself,
// so a new entry in showcase-page.tsx needs no change here.
//
//   node playground/scripts/capture-showcase-thumbnails.mjs             every item
//   node playground/scripts/capture-showcase-thumbnails.mjs film craft  only these
//   SHOWCASE_URL=http://127.0.0.1:5176 node ...                          another server
//
// Files land in playground/public/showcase as 960 × 600 JPEGs.
import fs from "node:fs"
import { createRequire } from "node:module"
import path from "node:path"
import { fileURLToPath } from "node:url"

const playground = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..").replaceAll("\\", "/")
const require = createRequire(`${playground}/package.json`)
const { chromium } = require("playwright")

const only = process.argv.slice(2)
const base = (process.env.SHOWCASE_URL ?? "http://127.0.0.1:5174").replace(/\/$/, "")
const outDir = `${playground}/public/showcase`
const profileDir = `${playground}/output/showcase-automation-profile`
const viewport = { width: 1440, height: 900 }
const thumbnail = { width: 960, height: 600 }
// Pages that open on a heading: scroll this far (CSS px) first, so the frame shows the work.
const scrollBy = { "chart-blocks": 380, covers: 230, craft: 560, demos: 300, reveal: 500 }
// Films that need longer than the default to draw something worth showing (ms).
const waitMs = { reveal: 7000 }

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
  // Scroll first: some films only start once they are in view.
  if (scrollBy[item.id]) await page.evaluate((y) => window.scrollTo(0, y), scrollBy[item.id])
  // Let intros and lazy screens play in before the frame is taken.
  await page.waitForTimeout(Number(process.env.SHOWCASE_WAIT ?? waitMs[item.id] ?? 3500))
  const file = `${outDir}/${item.id}.jpg`
  const main = page.locator("main#main-content")
  if (await main.count()) {
    // Docs pages: the content column only, without the sidebar and top bar.
    const box = await main.boundingBox()
    const header = await page.locator("header").first().boundingBox()
    const top = Math.max(box.y, header ? header.y + header.height : 0)
    const ratio = thumbnail.height / thumbnail.width
    const height = Math.min(box.width * ratio, viewport.height - top)
    await page.screenshot({
      path: file,
      type: "jpeg",
      quality: 82,
      clip: { x: box.x, y: top, width: height / ratio, height },
    })
  } else {
    await page.screenshot({ path: file, type: "jpeg", quality: 82 })
  }
  console.log(file)
}

await context.close()
