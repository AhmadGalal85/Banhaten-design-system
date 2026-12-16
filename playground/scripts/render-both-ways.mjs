// Start with npm --prefix playground run dev -- --port 5188 and generate audio with banhaten-score.py.
// From the repo root: node playground/scripts/render-both-ways.mjs [stills 4 16 26 | encode]
// Set BANHATEN_URL to use a different dev server. Frames stay in ignored output/ for re-encoding.
import { chromium } from "playwright"
import { execFileSync } from "node:child_process"
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import path from "node:path"

const project = fileURLToPath(new URL("../", import.meta.url))
const stage = new URL("/scripts/both-ways.html", process.env.BANHATEN_URL ?? "http://127.0.0.1:5188")
const folder = path.resolve(project, "../output/banhaten")
const target = path.resolve(project, "public/showcase/both-ways")
const [mode, ...args] = process.argv.slice(2)
const fps = 30
const count = 60 * fps
const frames = path.join(folder, "frames")
mkdirSync(frames, { recursive: true })

function encode() {
  const ffmpeg = (...args) => execFileSync("ffmpeg", ["-loglevel", "error", "-y", ...args], { stdio: "inherit" })
  ffmpeg("-framerate", String(fps), "-i", `${frames}/%04d.jpg`, "-i", `${folder}/score.wav`,
    "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-colorspace", "bt709", "-color_trc", "bt709",
    "-color_primaries", "bt709", "-c:v", "libx264", "-preset", "medium", "-crf", "16", "-frames:v", String(count),
    "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", "-metadata", "title=Banhaten — One system. Both ways.", `${target}.mp4`)
  ffmpeg("-i", `${folder}/poster.png`, "-quality", "91", `${target}.webp`)
}

// Use a dedicated persistent profile. Chromium honors only the last disabled-features list.
const bundle = readFileSync(path.join(project, "node_modules/playwright-core/lib/coreBundle.js"), "utf8")
const start = bundle.indexOf("disabledFeatures = [")
const source = bundle.slice(start, bundle.indexOf("].filter(Boolean)", start))
const defaults = [...source.matchAll(/^\s*"([A-Za-z]+)",?\s*$/gm)].map((match) => match[1])
if (defaults.length < 5) throw new Error("Playwright's disabled features could not be read")
const merged = [...defaults, "AutofillAiWalletPrivatePasses", "AutofillAmbientAutofill"]

async function shoot() {
  const context = await chromium.launchPersistentContext(path.join(project, "output/both-ways-automation-profile"), {
    headless: true, colorScheme: "light", locale: "en-US", viewport: { width: 1920, height: 1080 },
    channel: process.platform === "win32" && !existsSync(chromium.executablePath()) ? "msedge" : undefined,
    ignoreDefaultArgs: [`--disable-features=${defaults.join(",")}`],
    args: [`--disable-features=${merged.join(",")}`, "--disable-background-timer-throttling"],
  })
  const stills = mode === "stills"
  const times = args.length ? args.map(Number) : [0, .94, 2.48, 4.7, 6.8, 8.8, 11.5, 13.3, 16.7, 20.4, 24.5, 29, 32.8, 33.2, 34.8, 35.95, 36.94, 39, 42.23, 43.82, 45.04, 47, 49.8, 51, 52.23, 53.26, 55, 58.5]
  let next = 0
  try {
    const workers = stills ? 1 : 3
    const pages = [context.pages()[0] ?? await context.newPage()]
    while (pages.length < workers) pages.push(await context.newPage())
    await Promise.all(pages.map(async (page, worker) => {
      const session = await context.newCDPSession(page)
      const errors = []
      page.on("pageerror", e => { errors.push(e); console.error(e) })
      page.on("console", msg => { if (msg.type() === "error") console.error(msg.text().slice(0, 240)) })
      await page.goto(stage.href, { timeout: 90000 })
      await page.waitForFunction(() => typeof window.seekBanhaten === "function", null, { timeout: 60000 })
      await page.waitForLoadState("networkidle")
      const seek = time => page.evaluate(time => window.seekBanhaten(time), time)
      if (!worker) {
        await seek(-1)
        await page.screenshot({ path: `${folder}/poster.png` })
      }
      let previous = ""
      for (;;) {
        const n = next++
        if (n >= (stills ? times.length : count)) break
        const time = stills ? times[n] : n / fps
        await seek(time)
        const shot = [0, 1.8, 6, 9.5, 14, 17.54, 22, 26.46, 32, 36, 40, 42.52, 44.58, 48, 50.28, 56].filter(s => time >= s).length
        if (previous !== shot) {
          await page.waitForTimeout(shot === 15 ? 1200 : 80)
          await seek(time)
          previous = shot
        }
        if (errors.length) throw errors[0]
        if (stills) {
          await page.screenshot({ path: `${folder}/still-${String(n).padStart(2, "0")}.png` })
        } else {
          const { data } = await session.send("Page.captureScreenshot", { format: "jpeg", quality: 97, optimizeForSpeed: true })
          writeFileSync(`${frames}/${String(n).padStart(4, "0")}.jpg`, Buffer.from(data, "base64"))
          if (n % 150 === 0) console.log(`${n} / ${count} frames`)
        }
      }
    }))
  } finally {
    await context.close()
  }
}

if (mode !== "encode") await shoot()
if (mode !== "stills") encode()
console.log(mode === "stills" ? folder : `${target}.mp4`)
