// From the repo root, generate the score with python playground/scripts/anatomy-score.py.
// node playground/scripts/render-anatomy.mjs [stills 0.3 1 6.5 | frames 4 9 | encode]
// No arguments renders and encodes the full film. Frame ranges are [start, end) in seconds.
//
// Each frame is photographed twice: Chromium draws the flat sheet at high resolution, then the lens
// page adds the camera, focus and motion blur (see playground/src/film/anatomy/README.md).
import { execFileSync } from "node:child_process"
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { chromium } from "playwright"
import { createServer } from "vite"

const project = fileURLToPath(new URL("../", import.meta.url))
const folder = path.resolve(project, "../output/anatomy")
const frames = path.join(folder, "frames")
const score = path.join(folder, "score.wav")
const target = path.join(folder, "Banhaten-Anatomy.mp4")
const fps = 60
const duration = 25
const [mode = "all", ...args] = process.argv.slice(2)
const stills = mode === "stills"
const times = args.length ? args.map(Number) : [0, 1.3, 2.4, 3.7, 4.8, 6, 7.6, 9.4, 11, 12.8, 15, 16.6, 18, 19.6, 21.6, 22.8]
const first = mode === "frames" ? Number(args[0] ?? 0) : 0
const end = mode === "frames" ? Number(args[1] ?? duration) : duration
const frameAt = seconds => Math.ceil(seconds * fps - 1e-8)
const framePath = n => path.join(frames, String(n).padStart(4, "0") + ".jpg")
if (!["all", "stills", "frames", "encode"].includes(mode) || !(0 <= first && first < end && end <= duration) ||
    (stills && times.some(t => !(0 <= t && t < duration)))) {
  throw new Error(`Use stills <seconds...>, frames [start] [end], encode, or no arguments. Duration is ${duration} seconds.`)
}

function encode() {
  if (!existsSync(score)) throw new Error("Generate score.wav with python playground/scripts/anatomy-score.py first.")
  for (let n = 0; n < duration * fps; n++) if (!existsSync(framePath(n))) throw new Error(`Missing frame ${n} at ${n / fps}s`)
  execFileSync("ffmpeg", [
    "-loglevel", "error", "-y", "-framerate", String(fps), "-i", path.join(frames, "%04d.jpg"),
    "-i", score, "-t", String(duration), "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
    "-colorspace", "bt709", "-color_trc", "bt709", "-color_primaries", "bt709",
    "-c:v", "libx264", "-crf", "17", "-preset", "slow",
    "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", "-metadata", "title=Banhaten — Anatomy", target,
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
  return chromium.launchPersistentContext(path.join(project, "output/anatomy-render-profile"), {
    timeout: 30000,
    headless: true, colorScheme: "light", locale: "en-US", viewport: { width: 1920, height: 1080 },
    ignoreDefaultArgs: [`--disable-features=${defaults.join(",")}`],
    args: [`--disable-features=${[...merged].join(",")}`, "--disable-background-timer-throttling",
      // The lens is a heavy shader. Use the graphics card for it when there is one.
      "--ignore-gpu-blocklist", "--enable-gpu",
        `--use-angle=${process.platform === "win32" ? "d3d11" : "default"}`],
  })
}

async function shoot(url) {
  mkdirSync(frames, { recursive: true })
  const context = await launch()
  try {
    const count = stills ? times.length : frameAt(end) - frameAt(first)
    const crews = Math.min(Number(process.env.CREWS ?? 5), count)
    let next = 0, done = 0
    async function crew() {
      const open = async (search, ready, size) => {
        const page = await context.newPage()
        page.on("pageerror", error => { console.error(error); process.exitCode = 1 })
        page.on("console", msg => { if (msg.type() === "error" || msg.text().startsWith("lens")) console.log(msg.text().slice(0, 480)) })
        await page.setViewportSize(size)
        await page.goto(new URL(`/scripts/anatomy.html${search}`, url).href, { timeout: 90000 })
        await page.waitForFunction(name => typeof window[name] === "function", ready, { timeout: 90000 })
        return page
      }
      const stage = await open("", "seekAnatomy", { width: 4600, height: 4600 })
      const lens = await open("?lens", "developAnatomy", { width: 1920, height: 1080 })
      const session = await context.newCDPSession(stage)
      while (next < count) {
        const i = next++
        const n = frameAt(first) + i
        const time = stills ? times[i] : n / fps
        const clock = [performance.now()]
        const plate = await stage.evaluate(t => window.seekAnatomy(t), time)
        clock.push(performance.now())
        const { data } = await session.send("Page.captureScreenshot", {
          format: "jpeg", quality: 95, optimizeForSpeed: true,
          clip: { x: 0, y: 0, width: plate.width, height: plate.height, scale: 1 },
        })
        clock.push(performance.now())
        const photo = await lens.evaluate(([sheet, t, p]) => window.developAnatomy(sheet, t, p), [data, time, plate])
        clock.push(performance.now())
        if (process.env.PROFILE) console.log(time, plate.width, plate.height, clock.slice(1).map((v, k) => Math.round(v - clock[k])).join(" "))
        writeFileSync(stills ? path.join(folder, `still-${time}.jpg`) : framePath(n), Buffer.from(photo, "base64"))
        if (process.env.PLATES) writeFileSync(path.join(folder, `plate-${time}.jpg`), Buffer.from(data, "base64"))
        done++
        if (done % 120 === 0 || done === count) console.log(`${done} / ${count} frames`)
      }
    }
    await Promise.all(Array.from({ length: crews }, crew))
  } finally {
    await context.close()
  }
}

async function render() {
  const server = await createServer({
    root: path.join(project, "showcase"),
    server: { host: "127.0.0.1", port: 0, open: false, hmr: false },
  })
  try {
    await server.listen()
    await shoot(server.resolvedUrls.local[0])
  } finally {
    server.httpServer?.closeAllConnections()
    await server.close()
  }
}

if (mode !== "encode") await render()
if (mode === "encode" || mode === "all") encode()
