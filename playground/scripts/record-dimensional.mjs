// Records the Dimensional drawing film as a vertical video (1080x1920) from a running dev server
// with headless Chromium. Every frame is set by its time and photographed, so the video is a true
// 60 frames a second however slow the headless renderer is. ffmpeg (on PATH) encodes the MP4.
//
//   node playground/scripts/record-dimensional.mjs modal            the whole film
//   node playground/scripts/record-dimensional.mjs card stills      PNGs through the film, no video
//   node playground/scripts/record-dimensional.mjs card stills 4.6 5.2   PNGs at those seconds
//   DD_URL=http://127.0.0.1:5174 node ...                           another dev server
//
// Output lands in playground/output/dimensional, which git ignores.
import { execFileSync } from "node:child_process"
import fs from "node:fs"
import { createRequire } from "node:module"
import path from "node:path"
import { fileURLToPath } from "node:url"

const playground = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..").replaceAll("\\", "/")
const require = createRequire(`${playground}/package.json`)
const { chromium } = require("playwright")

const [subject = "modal", mode, ...rest] = process.argv.slice(2)
const outDir = `${playground}/output/dimensional`
const framesDir = `${outDir}/.frames-${subject}`
const profileDir = `${playground}/output/craft-automation-profile`
const url = `${process.env.DD_URL ?? "http://127.0.0.1:5178"}/#dimensional-drawing/film/${subject}`
const stage = "[data-slot='dd-film-stage']"
const fps = 60
const workers = 3

// Chromium keeps only the last --disable-features, so Playwright's own list is
// replaced by one merged list that also turns off the two autofill features.
const bundle = fs.readFileSync(`${playground}/node_modules/playwright-core/lib/coreBundle.js`, "utf8")
const listSource = bundle.slice(bundle.indexOf("disabledFeatures = ["), bundle.indexOf("].filter(Boolean)", bundle.indexOf("disabledFeatures = [")))
const defaults = [...listSource.matchAll(/^\s*"([A-Za-z]+)",?\s*$/gm)].map((match) => match[1])
if (defaults.length < 5) throw new Error("Could not read Playwright's default disabled features")
const merged = [...defaults, "AutofillAiWalletPrivatePasses", "AutofillAmbientAutofill"]

fs.mkdirSync(outDir, { recursive: true })
fs.mkdirSync(profileDir, { recursive: true })
fs.rmSync(framesDir, { recursive: true, force: true })
fs.mkdirSync(framesDir, { recursive: true })

// The stage is 540x960 CSS px; at 2x that is 1080x1920 with nothing to scale afterwards.
const context = await chromium.launchPersistentContext(profileDir, {
  headless: true,
  viewport: { width: 640, height: 1000 },
  deviceScaleFactor: 2,
  colorScheme: "light",
  locale: "en-US",
  ignoreDefaultArgs: [`--disable-features=${defaults.join(",")}`],
  args: [`--disable-features=${merged.join(",")}`],
})

async function open(page) {
  const errors = []
  page.on("pageerror", (error) => errors.push(String(error)))
  await page.goto(url)
  await page.waitForSelector(`${stage}[data-ready]`)
  await page.waitForLoadState("networkidle")
  // Let any dev-server reload from a recent edit happen before recording starts.
  await page.waitForTimeout(1500)
  await page.waitForSelector(`${stage}[data-ready]`)
  await page.addStyleTag({ content: "html { scrollbar-width: none; }" })
  const box = await page.locator(stage).boundingBox()
  if (!box || Math.round(box.width) !== 540 || Math.round(box.height) !== 960) throw new Error(`The stage is ${box?.width}x${box?.height}, not 540x960`)
  if (errors.length) throw new Error(errors.join("\n"))
  return box
}

async function shoot(page, box, ms, file) {
  await page.evaluate(async (time) => {
    window.__ddFilm.seek(time)
    // A page that is not in front may not get animation frames, so the wait has a ceiling.
    await new Promise((done) => { requestAnimationFrame(() => requestAnimationFrame(done)); setTimeout(done, 60) })
  }, ms)
  await page.screenshot({ clip: box, path: file, ...(file.endsWith(".jpg") ? { quality: 96, type: "jpeg" } : {}) })
}

const first = context.pages()[0] ?? await context.newPage()
const firstBox = await open(first)
const duration = await first.evaluate(() => window.__ddFilm.duration)

if (mode === "stills") {
  const times = rest.length ? rest.map(Number) : Array.from({ length: Math.ceil(duration / 600) }, (_, index) => (index * 600 + 300) / 1000).filter((time) => time * 1000 < duration)
  for (const time of times) await shoot(first, firstBox, time * 1000, `${outDir}/vertical-${subject}-${time.toFixed(2).padStart(5, "0")}.png`)
  console.log(`${times.length} stills written to ${outDir}`)
  await context.close()
  process.exit(0)
}

const count = Math.round((duration / 1000) * fps)
const pages = [first]
const boxes = [firstBox]
for (let index = 1; index < workers; index += 1) {
  const page = await context.newPage()
  pages.push(page)
  boxes.push(await open(page))
}

let next = 0
let done = 0
await Promise.all(pages.map(async (page, worker) => {
  for (;;) {
    const index = next
    next += 1
    if (index >= count) return
    await shoot(page, boxes[worker], (index * 1000) / fps, `${framesDir}/${String(index).padStart(5, "0")}.jpg`)
    done += 1
    if (done % 120 === 0) console.log(`${done} of ${count} frames`)
  }
}))
await context.close()

const file = `${outDir}/banhaten-dimensional-${subject}-vertical.mp4`
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(fps), "-i", `${framesDir}/%05d.jpg`, "-an", "-vf", "scale=1080:1920:flags=lanczos,format=yuv420p", "-c:v", "libx264", "-preset", "slow", "-crf", "14", "-movflags", "+faststart", file])
fs.rmSync(framesDir, { recursive: true, force: true })
console.log(`${count} frames at ${fps} a second written to ${file}`)
