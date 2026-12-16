// From the repo root, generate the score with python playground/scripts/ping-score.py.
// node playground/scripts/render-ping.mjs [stills 0.3 1 6.5 | frames 4 9 | encode]
// No arguments renders and encodes the full film plus a poster. Frame ranges are [start, end) in seconds.
import { execFileSync } from "node:child_process"
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"
import { chromium } from "playwright"
import { createServer } from "vite"

const project = fileURLToPath(new URL("../", import.meta.url))
const folder = path.resolve(project, "../output/ping")
const frames = path.join(folder, "frames")
const score = path.join(folder, "score.wav")
const target = path.join(folder, "Banhaten-Ping.mp4")
const fps = 30
const duration = 40
const [mode = "all", ...args] = process.argv.slice(2)
const stills = mode === "stills"
const times = args.length ? args.map(Number) : [0.3, 1, 2.8, 5.5, 7.5, 10, 13, 15, 16.5, 18, 21, 25.8, 28, 31, 34, 38]
const first = mode === "frames" ? Number(args[0] ?? 0) : 0
const end = mode === "frames" ? Number(args[1] ?? duration) : duration
const frameAt = seconds => Math.ceil(seconds * fps - 1e-8)
const framePath = n => path.join(frames, String(n).padStart(4, "0") + ".jpg")
if (!["all", "stills", "frames", "encode", "review"].includes(mode) ||
    (mode === "encode" && args.length) || (mode === "frames" && args.length > 2) ||
    !(0 <= first && first < end && end <= duration) ||
    (stills && times.some(t => !(0 <= t && t < duration)))) {
  throw new Error("Use stills <seconds...>, frames [start] [end], encode, review, or no arguments. Duration is 40 seconds.")
}

function encode() {
  if (!existsSync(score)) throw new Error("Generate score.wav with python playground/scripts/ping-score.py first.")
  for (let n = 0; n < duration * fps; n++) {
    if (!existsSync(framePath(n))) throw new Error(`Missing frame ${n} at ${n / fps}s`)
  }
  // Limit both streams by time. A frame limit can cut the AAC tail off early.
  execFileSync("ffmpeg", [
    "-loglevel", "error", "-y", "-framerate", String(fps), "-i", path.join(frames, "%04d.jpg"),
    "-i", score, "-t", String(duration), "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
    "-colorspace", "bt709", "-color_trc", "bt709", "-color_primaries", "bt709",
    "-c:v", "libx264", "-crf", "15", "-preset", "medium",
    "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", "-metadata", "title=Banhaten — Ping", target,
  ], { stdio: "inherit" })
  console.log(target)
}

function launch() {
  // Chromium reads only the last --disable-features argument. Preserve Playwright's
  // defaults and add the two Windows autofill safeguards in the same argument.
  const bundle = readFileSync(path.join(project, "node_modules/playwright-core/lib/coreBundle.js"), "utf8")
  const source = bundle.match(/disabledFeatures = \[([\s\S]*?)\]\.filter\(Boolean\)/)?.[1]
  const defaults = [...(source ?? "").matchAll(/^\s*"([^"]+)",?\s*$/gm)].map(m => m[1])
  if (defaults.length < 5) throw new Error("Unable to read Playwright's disabled features")
  const merged = new Set([...defaults, "AutofillAiWalletPrivatePasses", "AutofillAmbientAutofill"])
  return chromium.launchPersistentContext(path.join(project, "output/ping-render-profile"), {
    timeout: 30000,
    headless: true, colorScheme: "light", locale: "en-US", viewport: { width: 1920, height: 1080 },
    channel: process.platform === "win32" && !existsSync(chromium.executablePath()) ? "msedge" : "chromium",
    ignoreDefaultArgs: [`--disable-features=${defaults.join(",")}`],
    args: [`--disable-features=${[...merged].join(",")}`, "--disable-background-timer-throttling"],
  })
}

async function shoot(url) {
  mkdirSync(frames, { recursive: true })
  console.log("Loading stage", url)
  const context = await launch()
  try {
    const count = stills ? times.length : frameAt(end) - frameAt(first)
    const pages = [context.pages()[0] ?? await context.newPage()]
    while (pages.length < Math.min(3, count)) pages.push(await context.newPage())
    const failed = new Promise((_, reject) => {
      for (const page of pages) {
        page.on("pageerror", reject)
        page.on("requestfailed", request => console.error(request.url(), request.failure()?.errorText))
        page.on("response", response => { if (response.status() >= 400) console.error(response.status(), response.url()) })
        page.on("console", msg => { if (msg.type() === "error") console.error(msg.text().slice(0, 480)) })
      }
    })
    let next = 0
    let done = 0
    async function capture(page) {
      const session = await context.newCDPSession(page)
      console.log("Opening render page")
      await page.goto(new URL("/scripts/ping.html", url).href, { timeout: 90000 })
      console.log("Page loaded", await page.title())
      await page.waitForFunction(() => typeof window.seekPing === "function", null, { timeout: 60000 })
      await page.waitForLoadState("networkidle")
      if (page === pages[0] && !stills && !first) {
        await page.evaluate(() => window.seekPing(-1))
        await page.screenshot({ path: path.join(folder, "Banhaten-Ping.png") })
      }
      while (next < count) {
        const i = next++
        const n = frameAt(first) + i
        const time = stills ? times[i] : n / fps
        await page.evaluate(t => window.seekPing(t), time)
        if (stills) {
          await page.screenshot({ path: path.join(folder, `still-${time}.png`) })
        } else {
          const { data } = await session.send("Page.captureScreenshot", { format: "jpeg", quality: 98, optimizeForSpeed: true })
          writeFileSync(framePath(n), Buffer.from(data, "base64"))
          done++
          if (done % 120 === 0 || done === count) console.log(`${done} / ${count} frames`)
        }
      }
    }
    await Promise.race([failed, Promise.all(pages.map(capture))])
    console.log(stills ? folder : frames)
  } finally {
    await context.close()
  }
}

async function render() {
  if (process.env.BANHATEN_URL) return shoot(process.env.BANHATEN_URL)
  const server = await createServer({
    root: project, configFile: path.join(project, "vite.config.ts"),
    server: { host: "127.0.0.1", port: 0, open: false, hmr: false },
  })
  try {
    await server.listen()
    await shoot(server.resolvedUrls.local[0])
  } catch (error) {
    console.error(error)
    throw error
  } finally {
    server.httpServer?.closeAllConnections()
    await server.close()
  }
}

// Capture the offline companion in both languages after package-ping.mjs.
async function review() {
  const context = await launch()
  try {
    const page = context.pages()[0] ?? await context.newPage()
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(pathToFileURL(path.join(folder, "presentation/Banhaten-Ping.html")).href)
    await page.waitForFunction(() => document.querySelector("video").readyState >= 1)
    await page.screenshot({ path: path.join(folder, "review-en.png") })
    await page.locator("#lang").click()
    await page.locator(".shot").nth(3).click()
    await page.waitForFunction(() => {
      const film = document.querySelector("video")
      return !film.paused && !film.seeking && film.currentTime >= 7.5
    })
    await page.evaluate(() => document.querySelector("video").pause())
    await page.screenshot({ path: path.join(folder, "review-ar.png") })
    console.log(await page.locator("h1").innerText())
  } finally {
    await context.close()
  }
}

if (mode === "review") await review()
else if (mode !== "encode") await render()
if (mode === "encode" || mode === "all") encode()
