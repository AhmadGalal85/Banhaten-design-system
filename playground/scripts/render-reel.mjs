import { execFileSync } from "node:child_process"
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { chromium } from "playwright"
import { createServer } from "vite"

const base = fileURLToPath(new URL("../", import.meta.url))

export async function renderReel({
  id,
  title,
  seconds,
  seek,
  previews,
  confettiAt = Infinity,
  viewport = { width: 1920, height: 1080 },
  silent = false,
  entry = `/scripts/${id}.html`,
  argv = process.argv.slice(2),
}) {
  const output = path.resolve(base, "../output", id)
  const frames = path.join(output, "frames")
  const fps = 60
  const [mode = "all", ...args] = argv
  const times = args.length ? args.map(Number) : previews
  const start = mode === "frames" ? Math.round(fps * Number(args[0] ?? 0)) : 0
  const end = mode === "frames" ? Math.round(fps * Number(args[1] ?? seconds)) : fps * seconds
  if (
    !["all", "stills", "frames", "encode"].includes(mode) ||
    !(0 <= start && start < end && end <= fps * seconds) ||
    (mode === "stills" && times.some((t) => !(0 <= t && t < seconds)))
  )
    throw Error("Invalid mode or time range")

  function frame(n) {
    return path.join(frames, String(n).padStart(4, "0") + ".jpg")
  }

  async function capture(url) {
    // Keep Playwright's default feature exclusions in the one argument Chromium honors.
    const bundle = readFileSync(path.join(base, "node_modules/playwright-core/lib/coreBundle.js"), "utf8")
    const source = bundle.match(/disabledFeatures = \[([\s\S]*?)\]\.filter\(Boolean\)/)?.[1]
    const defaults = [...(source ?? "").matchAll(/^\s*"([^"]+)",?\s*$/gm)].map((m) => m[1])
    if (defaults.length < 5) throw Error("Cannot determine the browser's default feature exclusions")
    const features = new Set([...defaults, "AutofillAiWalletPrivatePasses", "AutofillAmbientAutofill"])
    const context = await chromium.launchPersistentContext(path.join(base, `output/${id}-render-profile`), {
      channel: process.platform === "win32" && !existsSync(chromium.executablePath()) ? "msedge" : "chromium",
      headless: true,
      colorScheme: "light",
      reducedMotion: "no-preference",
      viewport,
      ignoreDefaultArgs: [`--disable-features=${defaults.join(",")}`],
      args: [`--disable-features=${[...features].join(",")}`, "--disable-background-timer-throttling"],
    })
    const stills = mode === "stills"
    let next = 0,
      done = 0
    const count = stills ? times.length : end - start
    async function worker(page) {
      const session = await context.newCDPSession(page)
      page.on("pageerror", (e) => console.error(e))
      page.on("response", (r) => {
        if (r.status() >= 400) console.error(r.status(), r.url())
      })
      page.on("console", (msg) => {
        if (msg.type() === "error") console.error(msg.text().slice(0, 320))
      })
      await page.goto(new URL(entry, url).href, { timeout: 60000 })
      await page.waitForFunction((name) => typeof window[name] === "function", seek, { timeout: 30000 })
      await page.waitForLoadState("networkidle")
      while (next < count) {
        const i = next++,
          n = start + i
        const t = stills ? times[i] : n / fps
        await page.evaluate(
          async ({ time, seek, confettiAt }) => {
            await window[seek](time)
            if (time >= confettiAt && !document.querySelector("canvas[data-slot=confetti]"))
              throw Error("Missing confetti layer")
          },
          { time: t, seek, confettiAt }
        )
        const { data } = await session.send("Page.captureScreenshot", {
          format: "jpeg",
          quality: 98,
          optimizeForSpeed: true,
        })
        writeFileSync(stills ? path.join(output, `still-${t}.jpg`) : frame(n), Buffer.from(data, "base64"))
        done++
        if (done % 180 === 0 || done === count) console.log(`${done}/${count} captured`)
      }
    }
    try {
      const pages = [context.pages()[0] ?? (await context.newPage())]
      while (pages.length < Math.min(4, count)) pages.push(await context.newPage())
      await Promise.all(pages.map(worker))
    } finally {
      await context.close()
    }
  }

  if (mode !== "encode") {
    mkdirSync(frames, { recursive: true })
    const server = await createServer({
      root: path.join(base, "showcase"),
      server: { host: "127.0.0.1", port: 0, open: false, hmr: false },
    })
    try {
      await server.listen()
      await capture(server.resolvedUrls.local[0])
    } finally {
      server.httpServer?.closeAllConnections()
      await server.close()
    }
  }
  if (mode === "encode" || mode === "all") {
    for (let n = 0; n < seconds * fps; n++) if (!existsSync(frame(n))) throw Error(`Missing frame ${n}`)
    const track = path.join(output, "score.wav")
    if (!silent && !existsSync(track)) throw Error(`Run python playground/scripts/${id}-score.py first.`)
    const dest = path.join(output, `Banhaten-${title}.mp4`)
    execFileSync(
      "ffmpeg",
      [
        "-nostdin",
        "-loglevel",
        "error",
        "-y",
        "-framerate",
        String(fps),
        "-i",
        path.join(frames, "%04d.jpg"),
        ...(silent ? [] : ["-i", track]),
        "-t",
        String(seconds),
        "-vf",
        "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
        "-colorspace",
        "bt709",
        "-color_trc",
        "bt709",
        "-color_primaries",
        "bt709",
        "-c:v",
        "libx264",
        "-crf",
        "16",
        "-preset",
        "medium",
        ...(silent ? ["-an"] : ["-c:a", "aac", "-b:a", "256k"]),
        "-movflags",
        "+faststart",
        "-metadata",
        `title=Banhaten ${title}`,
        dest,
      ],
      { stdio: "inherit", windowsHide: true }
    )
    console.log(dest)
  }
}
