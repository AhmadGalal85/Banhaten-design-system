// node playground/scripts/mark-reel.mjs [--render [landscape square vertical]]
import { execFile } from "node:child_process"
import { copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import path from "node:path"
import { json } from "node:stream/consumers"
import { fileURLToPath } from "node:url"
import { promisify } from "node:util"
import { chromium } from "playwright"
import { createServer } from "vite"
import { defaultShots, fps } from "../src/film/mark/cut.ts"
import { sampleRate, score } from "../src/film/mark/sound.ts"
import { formats } from "../src/film/mark/formats.ts"

const root = fileURLToPath(new URL("../", import.meta.url))
const output = path.resolve(root, "../output/mark")
const renderOnly = process.argv.includes("--render")
const file = i => `frames/${String(i + 1).padStart(2, "0")}.png`
const basename = aspect => aspect === "landscape" ? "Banhaten" : `Banhaten-${aspect}`

// Chromium reads only the last --disable-features argument. Preserve Playwright's
// defaults and add the two Windows autofill safeguards in the same argument.
async function launch(viewport) {
  const bundle = await readFile(path.join(root, "node_modules/playwright-core/lib/coreBundle.js"), "utf8")
  const source = bundle.match(/disabledFeatures = \[([\s\S]*?)\]\.filter\(Boolean\)/)?.[1]
  const defaults = [...(source ?? "").matchAll(/^\s*"([^"]+)",?\s*$/gm)].map(m => m[1])
  if (defaults.length < 5) throw new Error("Unable to read Playwright's disabled features")
  const merged = new Set([...defaults, "AutofillAiWalletPrivatePasses", "AutofillAmbientAutofill"])
  return chromium.launchPersistentContext(path.join(root, "output/mark-render-profile"), {
    headless: true, colorScheme: "light", viewport,
    ignoreDefaultArgs: [`--disable-features=${defaults.join(",")}`],
    args: [`--disable-features=${[...merged].join(",")}`],
  })
}

async function capture(folder, shots, aspect) {
  const { width, height } = formats[aspect]
  await mkdir(path.join(folder, "frames"))
  const context = await launch({ width, height })
  try {
    const page = context.pages()[0] ?? await context.newPage()
    page.on("pageerror", error => console.error(error))
    await page.goto(`${editor}?render`, { timeout: 90000 })
    await page.waitForFunction(() => typeof window.renderMark === "function", null, { timeout: 60000 })
    shots ??= await page.evaluate(() => window.defaultShots)
    for (const [i, shot] of shots.entries()) {
      await page.evaluate(([shot, aspect]) => window.renderMark(shot, aspect), [shot, aspect])
      const box = await page.locator("[data-locked-mark]").boundingBox()
      if (!box || Math.abs(box.x + box.width / 2 - width / 2) > .5 || Math.abs(box.y + box.height / 2 - height / 2) > .5) {
        throw new Error(`Mark is off center in ${shot.id}`)
      }
      await page.screenshot({ path: path.join(folder, file(i)) })
    }
    return shots.map(shot => shot.frames)
  } finally {
    await context.close()
  }
}

async function encode(folder, holds, sound) {
  // One lossless still per cut. The extra timestamp closes the last hold at exactly its end.
  const still = i => `file '${file(i)}'\noption framerate ${fps}\n`
  const list = holds.map((frames, i) => still(i) + `duration ${frames / fps}\n`).join("")
  await writeFile(path.join(folder, "cuts.txt"), list + still(holds.length - 1))
  if (sound) await writeFile(path.join(folder, "score.f32"), score(holds))
  const seconds = holds.reduce((sum, frames) => sum + frames, 0) / fps
  await promisify(execFile)("ffmpeg", [
    "-nostdin", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", "cuts.txt",
    ...(sound ? ["-f", "f32le", "-ar", String(sampleRate), "-ac", "1", "-i", "score.f32"] : []),
    "-t", String(seconds), "-vf", `fps=${fps},scale=out_color_matrix=bt709:out_range=tv,format=yuv420p`,
    "-colorspace", "bt709", "-color_trc", "bt709", "-color_primaries", "bt709",
    "-c:v", "libx264", "-crf", "14", "-movflags", "+faststart",
    ...(sound ? ["-c:a", "aac", "-b:a", "192k"] : []), "Banhaten.mp4",
  ], { cwd: folder })
}

async function render({ shots, format = "mp4", sound = true, aspect = "landscape" } = {}) {
  if (!Object.hasOwn(formats, aspect)) throw new Error(`Unknown aspect ratio: ${aspect}`)
  const folder = await mkdtemp(path.join(tmpdir(), "banhaten-mark-"))
  try {
    const holds = await capture(folder, format === "png" ? shots.slice(0, 1) : shots, aspect)
    if (format === "png") return await readFile(path.join(folder, file(0)))
    await encode(folder, holds, sound)
    if (!renderOnly) return await readFile(path.join(folder, "Banhaten.mp4"))
    const stills = aspect === "landscape" ? output : path.join(output, aspect)
    await mkdir(path.join(stills, "frames"), { recursive: true })
    for (const i of holds.keys()) {
      await copyFile(path.join(folder, file(i)), path.join(stills, file(i)))
    }
    const target = path.join(output, basename(aspect) + ".mp4")
    await copyFile(path.join(folder, "Banhaten.mp4"), target)
    console.log(target)
  } finally {
    await rm(folder, { recursive: true, force: true })
  }
}

function validJob(job) {
  const text = (value, max) => typeof value === "string" && value.length <= max
  return ["png", "mp4"].includes(job?.format) && typeof job.sound === "boolean" &&
    (job.aspect === undefined || (typeof job.aspect === "string" && Object.hasOwn(formats, job.aspect))) &&
    Array.isArray(job.shots) && job.shots.length >= 1 && job.shots.length <= defaultShots.length &&
    job.shots.every(s => defaultShots.some(shot => shot.id === s?.id) && text(s.label, 64) && text(s.brand, 32) &&
      typeof s.dark === "boolean" && Number.isInteger(s.frames) && s.frames >= 2 && s.frames <= 60)
}

let exporting = false
async function download(req, res) {
  const fail = (code, message) => res.writeHead(code, { "Content-Type": "text/plain" }).end(message)
  if (req.method !== "POST" || req.headers.origin !== editor.origin) return fail(403, "Use the local editor.")
  if (req.headers["content-type"]?.split(";")[0] !== "application/json") return fail(415, "Expected JSON.")
  const bytes = Number(req.headers["content-length"])
  if (!(bytes > 0 && bytes <= 32768)) return fail(413, "Send up to 32 KB of JSON.")
  const job = await json(req).catch(() => null)
  if (!validJob(job)) return fail(400, "Check the shot list and frame durations.")
  if (exporting) return fail(409, "An export is already running.")
  exporting = true
  try {
    const data = await render(job)
    res.writeHead(200, {
      "Content-Type": job.format === "png" ? "image/png" : "video/mp4",
      "Content-Disposition": `attachment; filename="${basename(job.aspect ?? "landscape")}.${job.format}"`,
    }).end(data)
  } catch (error) {
    console.error(error)
    fail(500, error.message.slice(0, 240))
  } finally {
    exporting = false
  }
}

const server = await createServer({
  root: path.join(root, "showcase"),
  server: { host: "127.0.0.1", port: renderOnly ? 5198 : 5197, strictPort: !renderOnly },
  plugins: renderOnly ? [] : [{
    name: "mark-export",
    configureServer(vite) { vite.middlewares.use("/__mark/export", download) },
  }],
})
await server.listen()
const editor = new URL("/scripts/mark.html", server.resolvedUrls.local[0])
if (renderOnly) {
  try {
    const aspects = process.argv.slice(process.argv.indexOf("--render") + 1)
    for (const aspect of aspects.length ? aspects : ["landscape"]) await render({ aspect })
  } finally {
    await server.close()
  }
} else {
  console.log(`Banhaten editor · ${editor}`)
}
