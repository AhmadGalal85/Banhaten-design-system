// Records one clip per Craft chapter (#craft) from the running dev server, with
// headless Chromium. Frames come from the DevTools screencast, so each clip starts
// exactly when its sequence starts, and ffmpeg (on PATH) encodes MP4 and WebM.
//
//   node playground/scripts/record-craft-clips.mjs            all clips
//   node playground/scripts/record-craft-clips.mjs 04 06      only the named ones
//   CRAFT_URL=http://127.0.0.1:5174/#craft node ...           another dev server
//
// Clips land in playground/output/craft-clips, which git ignores.
import { execFileSync } from "node:child_process"
import fs from "node:fs"
import { createRequire } from "node:module"
import path from "node:path"
import { fileURLToPath } from "node:url"

const playground = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..").replaceAll("\\", "/")
const require = createRequire(`${playground}/package.json`)
const { chromium } = require("playwright")

const outDir = `${playground}/output/craft-clips`
const framesRoot = `${outDir}/.frames`
const profileDir = `${playground}/output/craft-automation-profile`
const url = process.env.CRAFT_URL ?? "http://127.0.0.1:5177/#craft"
const only = process.argv.slice(2)

// Chromium keeps only the last --disable-features, so Playwright's own list is
// replaced by one merged list that also turns off the two autofill features.
const bundle = fs.readFileSync(`${playground}/node_modules/playwright-core/lib/coreBundle.js`, "utf8")
const listSource = bundle.slice(bundle.indexOf("disabledFeatures = ["), bundle.indexOf("].filter(Boolean)", bundle.indexOf("disabledFeatures = [")))
const defaults = [...listSource.matchAll(/^\s*"([A-Za-z]+)",?\s*$/gm)].map((match) => match[1])
if (defaults.length < 5) throw new Error("Could not read Playwright's default disabled features")
const merged = [...defaults, "AutofillAiWalletPrivatePasses", "AutofillAmbientAutofill"]

fs.mkdirSync(outDir, { recursive: true })
fs.mkdirSync(profileDir, { recursive: true })
fs.rmSync(framesRoot, { recursive: true, force: true })

const context = await chromium.launchPersistentContext(profileDir, {
  headless: true,
  viewport: { width: 1280, height: 800 },
  deviceScaleFactor: 1.5,
  colorScheme: "light",
  locale: "en-US",
  ignoreDefaultArgs: [`--disable-features=${defaults.join(",")}`],
  args: [`--disable-features=${merged.join(",")}`],
})
const page = context.pages()[0] ?? await context.newPage()
const cdp = await context.newCDPSession(page)

// Installed on every load, so a dev-server reload cannot drop the clip chrome.
await context.addInitScript(() => {
  const install = () => {
    if (document.getElementById("clip-cursor")) return
    const style = document.createElement("style")
    style.textContent = '[data-slot="app-header"] { display: none !important; } html { scrollbar-width: none; }'
    document.head.append(style)
    const cursor = document.createElement("div")
    cursor.id = "clip-cursor"
    cursor.style.cssText = "position:fixed;left:-40px;top:-40px;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:rgba(17,17,17,.28);border:1.5px solid rgba(255,255,255,.95);box-shadow:0 1px 5px rgba(0,0,0,.35);pointer-events:none;z-index:2147483647;transition:transform 120ms ease-out"
    document.body.append(cursor)
    document.addEventListener("mousemove", (event) => { cursor.style.left = event.clientX + "px"; cursor.style.top = event.clientY + "px" }, true)
    document.addEventListener("mousedown", () => { cursor.style.transform = "scale(.72)" }, true)
    document.addEventListener("mouseup", () => { cursor.style.transform = "scale(1)" }, true)
  }
  if (document.body) install()
  else document.addEventListener("DOMContentLoaded", install)
})

await page.goto(url)
await page.waitForSelector("#craft-parts")
await page.waitForLoadState("networkidle")
await page.evaluate(() => document.fonts.ready)
// Let any dev-server reload from a recent edit happen before recording starts.
await page.waitForTimeout(2500)
await page.waitForSelector("#craft-parts")
if (!(await page.locator("#clip-cursor").count())) throw new Error("Clip chrome was not installed")

const wait = (ms) => page.waitForTimeout(ms)
let mouse = { x: 640, y: 400 }

/** Moves the pointer over time, so the motion shows in the clip. */
async function glide(x, y, ms = 380) {
  const from = { ...mouse }
  const started = Date.now()
  // Timed by the clock, so capture overhead cannot stretch the move.
  for (;;) {
    const t = Math.min(1, (Date.now() - started) / ms)
    const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2
    mouse = { x: from.x + (x - from.x) * eased, y: from.y + (y - from.y) * eased }
    await page.mouse.move(mouse.x, mouse.y)
    if (t >= 1) break
    await wait(12)
  }
}

async function center(locator) {
  const box = await locator.boundingBox()
  if (!box) throw new Error("No box for a clip target")
  return { x: box.x + box.width / 2, y: box.y + box.height / 2, box }
}

async function press(locator, hold = 900) {
  const { x, y } = await center(locator)
  await glide(x, y)
  await wait(120)
  await page.mouse.down()
  await wait(70)
  await page.mouse.up()
  await wait(hold)
}

const chapter = (id) => page.locator(`#craft-${id}`)
const button = (id, name) => chapter(id).getByRole("button", { name, exact: true })
const toggle = (id, name) => chapter(id).getByRole("switch", { name, exact: true })

/**
 * Shows one chapter alone, centred in the frame. When the chapter is taller than
 * the frame, its heading goes first and then its footnote, so the stage always fits.
 */
async function frame(id, extraCss = "") {
  // Show the chapter first and let it measure itself, then fit it.
  await page.evaluate(([chapterId, extra]) => {
    const style = document.getElementById("clip-isolate") ?? document.head.appendChild(Object.assign(document.createElement("style"), { id: "clip-isolate" }))
    style.textContent = `main > :not(#craft-${chapterId}), footer { display: none !important; } main { padding-block: 0 !important; } ${extra}`
  }, [id, extraCss])
  await wait(450)
  await page.evaluate(([chapterId, extra]) => {
    const style = document.getElementById("clip-isolate") ?? document.head.appendChild(Object.assign(document.createElement("style"), { id: "clip-isolate" }))
    const section = document.getElementById(`craft-${chapterId}`)
    const base = `main > :not(#craft-${chapterId}), footer { display: none !important; } main { padding-block: 0 !important; } ${extra}`
    const fit = (more) => { style.textContent = base + more; section.style.marginTop = "0px"; return section.getBoundingClientRect().height }
    let height = fit("")
    if (height > window.innerHeight - 48) height = fit(`#craft-${chapterId} > header { display: none !important; }`)
    if (height > window.innerHeight - 48) height = fit(`#craft-${chapterId} > header, #craft-${chapterId} > p { display: none !important; }`)
    section.style.marginTop = `${Math.max(24, (window.innerHeight - height) / 2)}px`
    window.scrollTo(0, 0)
  }, [id, extraCss])
  await wait(350)
}

async function record(name, run) {
  const dir = path.join(framesRoot, name)
  fs.mkdirSync(dir, { recursive: true })
  const frames = []
  const onFrame = ({ data, metadata, sessionId }) => {
    const file = path.join(dir, `${String(frames.length).padStart(5, "0")}.jpg`)
    frames.push({ file, time: metadata.timestamp })
    fs.writeFileSync(file, Buffer.from(data, "base64"))
    cdp.send("Page.screencastFrameAck", { sessionId }).catch(() => {})
  }
  cdp.on("Page.screencastFrame", onFrame)
  await cdp.send("Page.startScreencast", { format: "jpeg", quality: 96, everyNthFrame: 1 })
  await run()
  await wait(500)
  const end = Date.now() / 1000
  await cdp.send("Page.stopScreencast")
  cdp.off("Page.screencastFrame", onFrame)

  const lines = []
  frames.forEach((item, index) => {
    const next = frames[index + 1]?.time ?? Math.max(end, item.time + 0.3)
    lines.push(`file '${item.file.replaceAll("\\", "/")}'`, `duration ${Math.max(0.001, next - item.time).toFixed(4)}`)
  })
  lines.push(`file '${frames.at(-1).file.replaceAll("\\", "/")}'`)
  const list = path.join(dir, "frames.txt")
  fs.writeFileSync(list, lines.join("\n"))

  const length = (end - frames[0].time).toFixed(2)
  const input = ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", list, "-vf", "fps=30,scale=1920:-2:flags=lanczos,format=yuv420p", "-an", "-t", length]
  execFileSync("ffmpeg", [...input, "-c:v", "libx264", "-preset", "slow", "-crf", "17", "-movflags", "+faststart", `${outDir}/${name}.mp4`])
  execFileSync("ffmpeg", [...input, "-c:v", "libvpx-vp9", "-b:v", "0", "-crf", "30", "-row-mt", "1", `${outDir}/${name}.webm`])
  const seconds = (end - frames[0].time).toFixed(2)
  console.log(`${name}: ${frames.length} frames, ${seconds}s`)
}

const clips = {
  "01-shadows": async () => {
    await frame("elevation")
    await toggle("elevation", "Compare with one blur").click()
    await frame("elevation")
    await toggle("elevation", "Compare with one blur").click()
    await wait(300)
    await record("01-shadows", async () => {
      await wait(700)
      await press(toggle("elevation", "Compare with one blur"), 1000)
      for (const surface of ["Dark", "Brand", "Gradient", "Photo"]) await press(button("elevation", surface), 1000)
      for (const level of ["02", "07"]) await press(button("elevation", level), 750)
      await press(button("elevation", "Light"), 900)
    })
  },
  "02-spacing": async () => {
    await frame("xray")
    await toggle("xray", "X-ray").click()
    await wait(400)
    await frame("xray")
    await toggle("xray", "X-ray").click()
    await wait(300)
    await record("02-spacing", async () => {
      await wait(800)
      await press(toggle("xray", "X-ray"), 1900)
      for (const value of ["24", "8", "16"]) await press(button("xray", value), 1250)
      await press(button("xray", "All"), 1300)
      await press(toggle("xray", "X-ray"), 700)
    })
  },
  "03-control-sizes": async () => {
    await frame("controls")
    await record("03-control-sizes", async () => {
      await wait(800)
      await press(button("controls", "sm"), 1300)
      await press(button("controls", "lg"), 1500)
      await press(button("controls", "md"), 1300)
    })
  },
  "04-brands-and-modes": async () => {
    await frame("brands")
    await record("04-brands-and-modes", async () => {
      await wait(700)
      for (const brand of ["Blue", "Green", "Pink", "Orange", "Teal"]) await press(button("brands", brand), 800)
      const handle = chapter("brands").locator("[data-slot='resizable-handle']")
      const stage = await chapter("brands").locator("[data-slot='craft-brands-stage']").boundingBox()
      const grip = await center(handle)
      await glide(grip.x, grip.y)
      await wait(150)
      await page.mouse.down()
      await glide(stage.x + stage.width * 0.2, grip.y, 1000)
      await wait(350)
      await glide(stage.x + stage.width * 0.82, grip.y, 1500)
      await wait(350)
      await glide(stage.x + stage.width * 0.5, grip.y, 900)
      await page.mouse.up()
      await wait(700)
    })
  },
  "05-arabic": async () => {
    // Fit the frame to the tallest card, so none of them is cut off.
    await frame("mirror")
    await button("mirror", "Team day").click()
    await wait(500)
    await frame("mirror")
    await button("mirror", "Leave request").click()
    await wait(400)
    await record("05-arabic", async () => {
      await wait(1200)
      for (const card of ["Ticket", "Team day", "Delivery"]) await press(button("mirror", card), 1500)
      await press(button("mirror", "Leave request"), 1200)
    })
  },
  "06-details": async () => {
    // Two rows fit the frame; the last three details stay on the page.
    await frame("details", "#craft-details li:nth-child(n+7) { display: none !important; }")
    await record("06-details", async () => {
      await wait(900)
      await press(button("details", "100%"), 1300)
      await press(button("details", "300%"), 1300)
      await press(button("details", "600%"), 1300)
      // The focus ring only draws for keyboard focus, so reach the Save button with Tab.
      await chapter("details").getByRole("button", { name: /^Play the/ }).focus()
      await page.keyboard.press("Tab")
      await wait(1600)
    })
  },
  "07-real-screens": async () => {
    await frame("parts")
    await record("07-real-screens", async () => {
      await wait(700)
      const frameBox = await chapter("parts").locator("[data-slot='craft-parts-frame']").boundingBox()
      const at = (fx, fy) => [frameBox.x + frameBox.width * fx, frameBox.y + frameBox.height * fy]
      for (const [fx, fy] of [[0.5, 0.18], [0.42, 0.31], [0.44, 0.47], [0.62, 0.74], [0.5, 0.93]]) {
        await glide(...at(fx, fy), 520)
        await wait(650)
      }
      await press(toggle("parts", "Outline every part"), 1300)
      await press(button("parts", "Team table"), 1400)
      const table = await chapter("parts").locator("[data-slot='craft-parts-frame']").boundingBox()
      for (const [fx, fy] of [[0.2, 0.3], [0.58, 0.3], [0.72, 0.47]]) {
        await glide(table.x + table.width * fx, table.y + table.height * fy, 520)
        await wait(650)
      }
      await press(toggle("parts", "Outline every part"), 700)
    })
  },
  "08-build-avatar": () => buildStory("08-build-avatar", "Avatar status"),
  "09-build-badge": () => buildStory("09-build-badge", "Badge padding"),
  "10-build-card": () => buildStory("10-build-card", "Card shadow"),
}

/** One build story, stepped by hand so each step has time to type, land and be read. */
async function buildStory(name, part) {
  // The stage is a little shorter in the clip, so the story fits the frame with its controls.
  const shorter = "#craft-build [data-slot='craft-build-zone'] { height: 248px !important; }"
  await frame("build", shorter)
  await button("build", part).click()
  await wait(400)
  await frame("build", shorter)
  const steps = await chapter("build").getByRole("group", { name: "Step" }).getByRole("button").count()
  await record(name, async () => {
    await wait(1400)
    for (let step = 2; step <= steps; step += 1) await press(button("build", String(step)), 2000)
    await wait(600)
  })
  await button("build", "1").click()
}

for (const [name, run] of Object.entries(clips)) {
  if (only.length && !only.some((part) => name.includes(part))) continue
  await run()
}

await context.close()
fs.rmSync(framesRoot, { recursive: true, force: true })
console.log(`Clips written to ${outDir}`)
