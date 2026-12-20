// Records the Showcase film (#film) from a running dev server with headless
// Chromium. The film is not recorded live: every frame is set by its time and
// photographed, so the video is a true 60 frames a second however slow the
// headless renderer is. ffmpeg (on PATH) encodes MP4 and WebM at 1920x1080
// for #film, or a 1920x1440 MP4 for #store-film.
//
//   node playground/scripts/record-film.mjs                 the whole film
//   node playground/scripts/record-film.mjs stills          one PNG per scene, no video
//   node playground/scripts/record-film.mjs stills 6.5 12   PNGs at those seconds
//   FILM_URL=http://127.0.0.1:5174/#film node ...           another dev server
//   FILM_URL=http://127.0.0.1:5174/#store-film node playground/scripts/record-film.mjs
//
// Output lands in playground/output/film or playground/output/store-film, which git ignores.
import { execFileSync } from "node:child_process"
import fs from "node:fs"
import { createRequire } from "node:module"
import path from "node:path"
import { fileURLToPath } from "node:url"

const playground = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..").replaceAll("\\", "/")
const require = createRequire(`${playground}/package.json`)
const { chromium } = require("playwright")

const url = process.env.FILM_URL ?? "http://127.0.0.1:5177/#film"
const store = url.endsWith("#store-film")
const stageHeight = store ? 960 : 720
const outDir = `${playground}/output/${store ? "store-film" : "film"}`
const framesDir = `${outDir}/.frames`
const profileDir = store ? `${outDir}/.profile` : `${playground}/output/craft-automation-profile`
const [mode, ...rest] = process.argv.slice(2)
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

const context = await chromium.launchPersistentContext(profileDir, {
  headless: true,
  viewport: store ? { width: 1280, height: stageHeight } : { width: 1440, height: 1000 },
  deviceScaleFactor: 1.5,
  colorScheme: "light",
  locale: "en-US",
  ignoreDefaultArgs: [`--disable-features=${defaults.join(",")}`],
  args: [`--disable-features=${merged.join(",")}`],
})

/** A page parked on the film, with the stage's box. Component transitions are off, so a frame never catches one half way. */
async function open(page) {
  await page.goto(url)
  await page.waitForSelector("[data-slot='film-stage'][data-ready]")
  await page.waitForLoadState("networkidle")
  // Let any dev-server reload from a recent edit happen before recording starts.
  await page.waitForTimeout(1500)
  await page.waitForSelector("[data-slot='film-stage'][data-ready]")
  await page.addStyleTag({ content: "html { scrollbar-width: none; } [data-slot='film-stage'] { border-radius: 0 !important; outline: none !important; } [data-slot='film-stage'] * { transition: none !important; }" })
  if (store) await page.addStyleTag({ content: "[data-store-controls] { display: none !important; }" })
  const box = await page.locator("[data-slot='film-stage']").boundingBox()
  if (!box || Math.round(box.width) !== 1280 || Math.round(box.height) !== stageHeight) throw new Error(`The stage is ${box?.width}x${box?.height}, not 1280x${stageHeight}`)
  return box
}

/** Shows the frame at `ms`: the film's own clock, and every running CSS animation (spinners) set to the same time. */
async function shoot(page, box, ms, file) {
  await page.evaluate(async (time) => {
    window.__bhFilm.seek(time)
    for (const animation of document.querySelector("[data-slot='film-stage']").getAnimations({ subtree: true })) {
      animation.pause()
      animation.currentTime = time
    }
    // A page that is not in front may not get animation frames, so the wait has a ceiling.
    await new Promise((done) => { requestAnimationFrame(() => requestAnimationFrame(done)); setTimeout(done, 60) })
  }, ms)
  await page.screenshot({ clip: box, path: file, ...(file.endsWith(".jpg") ? { quality: 96, type: "jpeg" } : {}) })
}

const first = context.pages()[0] ?? await context.newPage()
const firstBox = await open(first)
const duration = await first.evaluate(() => window.__bhFilm.duration)

if (mode === "stills") {
  // With no times given: the middle and the end of every second, enough to see each scene.
  const times = rest.length ? rest.map(Number) : Array.from({ length: Math.ceil(duration / 700) }, (_, index) => (index * 700 + 500) / 1000).filter((time) => time * 1000 < duration)
  for (const time of times) {
    await shoot(first, firstBox, time * 1000, `${outDir}/still-${time.toFixed(2).padStart(5, "0")}.png`)
  }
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

const input = ["-y", "-loglevel", "error", "-framerate", String(fps), "-i", `${framesDir}/%05d.jpg`, "-an", "-vf", `scale=1920:${stageHeight * 1.5}:flags=lanczos,format=yuv420p`]
const movie = store ? "banhaten-store" : "banhaten-showcase-film"
execFileSync("ffmpeg", [...input, "-c:v", "libx264", "-preset", "slow", "-crf", "14", "-movflags", "+faststart", `${outDir}/${movie}.mp4`])
if (!store) execFileSync("ffmpeg", [...input, "-c:v", "libvpx-vp9", "-b:v", "0", "-crf", "24", "-row-mt", "1", `${outDir}/${movie}.webm`])
fs.rmSync(framesDir, { recursive: true, force: true })
console.log(`${count} frames at ${fps} a second written to ${outDir}`)
