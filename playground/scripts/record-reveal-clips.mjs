// Records clips of the Reveal page (#reveal) from the running dev server, with
// headless Chromium: the blueprint film per scene, and each generation chapter.
// Frames come from the DevTools screencast and ffmpeg (on PATH) encodes MP4 and WebM.
//
//   node playground/scripts/record-reveal-clips.mjs            all clips
//   node playground/scripts/record-reveal-clips.mjs film 07    only the named ones
//   REVEAL_URL=http://127.0.0.1:5174/#reveal node ...          another dev server
//
// Clips land in playground/output/reveal-clips, which git ignores.
import { execFileSync } from "node:child_process"
import fs from "node:fs"
import { createRequire } from "node:module"
import path from "node:path"
import { fileURLToPath } from "node:url"

const playground = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..").replaceAll("\\", "/")
const require = createRequire(`${playground}/package.json`)
const { chromium } = require("playwright")

const outDir = `${playground}/output/reveal-clips`
const framesRoot = `${outDir}/.frames`
const profileDir = `${playground}/output/craft-automation-profile`
const url = process.env.REVEAL_URL ?? "http://127.0.0.1:5178/#reveal"
const only = process.argv.slice(2)
const base = { width: 1280, height: 800 }
const filmLength = 12000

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
  viewport: base,
  deviceScaleFactor: 2,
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
await page.waitForSelector("#craft-blueprint")
await page.waitForLoadState("networkidle")
await page.evaluate(() => document.fonts.ready)
// Let any dev-server reload from a recent edit happen before recording starts.
await page.waitForTimeout(2500)
await page.waitForSelector("#craft-blueprint")
if (!(await page.locator("#clip-cursor").count())) throw new Error("Clip chrome was not installed")

const wait = (ms) => page.waitForTimeout(ms)
let mouse = { x: 640, y: 400 }

/** Moves the pointer over time, so the motion shows in the clip. */
async function glide(x, y, ms = 380) {
  const from = { ...mouse }
  const started = Date.now()
  for (;;) {
    const t = Math.min(1, (Date.now() - started) / ms)
    const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2
    mouse = { x: from.x + (x - from.x) * eased, y: from.y + (y - from.y) * eased }
    await page.mouse.move(mouse.x, mouse.y)
    if (t >= 1) break
    await wait(12)
  }
}

async function press(locator, hold = 0) {
  const box = await locator.boundingBox()
  if (!box) throw new Error("No box for a clip target")
  await glide(box.x + box.width / 2, box.y + box.height / 2)
  await wait(120)
  await page.mouse.down()
  await wait(70)
  await page.mouse.up()
  await wait(hold)
}

const chapter = (id) => page.locator(`#craft-${id}`)
const button = (id, name) => chapter(id).getByRole("button", { name, exact: true })
/** One choice of a segmented control, by its text or its position. */
const choice = (id, group, pick) => {
  const items = chapter(id).locator(`[aria-label="${group}"]`).locator('button, [role="radio"]')
  return typeof pick === "number" ? items.nth(pick) : items.filter({ hasText: new RegExp(`^${pick}$`) })
}

/**
 * Shows one chapter alone, centred in the frame. A chapter taller than the frame
 * first loses its heading and footnote; if it is still too tall, the viewport grows
 * at the same 16:10 shape, so every clip encodes to the same size.
 */
async function frame(id, extraCss = "", size = base) {
  await page.setViewportSize(size)
  const apply = (hide) => page.evaluate(([chapterId, extra, hidden]) => {
    const style = document.getElementById("clip-isolate") ?? document.head.appendChild(Object.assign(document.createElement("style"), { id: "clip-isolate" }))
    const section = document.getElementById(`craft-${chapterId}`)
    const rules = [`main > :not(#craft-${chapterId}), footer { display: none !important; } main { padding-block: 0 !important; } ${extra}`]
    if (hidden > 0) rules.push(`#craft-${chapterId} > header { display: none !important; }`)
    if (hidden > 1) rules.push(`#craft-${chapterId} > p { display: none !important; }`)
    style.textContent = rules.join(" ")
    section.style.marginTop = "0px"
    return section.getBoundingClientRect().height
  }, [id, extraCss, hide])
  await apply(0)
  await wait(450)
  let height = await apply(0)
  if (height > size.height - 48) height = await apply(1)
  if (height > size.height - 48) height = await apply(2)
  if (height > size.height - 48) {
    const tall = Math.ceil((height + 56) / 10) * 10
    await page.setViewportSize({ width: Math.round(tall * 1.6), height: tall })
    await wait(300)
    height = await apply(2)
  }
  await page.evaluate(([chapterId, value]) => {
    document.getElementById(`craft-${chapterId}`).style.marginTop = `${Math.max(24, (window.innerHeight - value) / 2)}px`
    window.scrollTo(0, 0)
  }, [id, height])
  const now = page.viewportSize()
  mouse = { x: now.width / 2, y: now.height - 40 }
  await page.mouse.move(mouse.x, mouse.y)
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
  await cdp.send("Page.startScreencast", { format: "jpeg", quality: 100, everyNthFrame: 1 })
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
  encode(["-f", "concat", "-safe", "0", "-i", list, "-vf", "fps=60,scale=1920:1200:flags=lanczos,format=yuv420p"], length, name)
  console.log(`${name}: ${frames.length} frames, ${length}s`)
}

const encode = (input, length, name) => {
  const args = ["-y", "-loglevel", "error", ...input, "-an", ...(length ? ["-t", length] : [])]
  execFileSync("ffmpeg", [...args, "-c:v", "libx264", "-preset", "slow", "-crf", "14", "-movflags", "+faststart", `${outDir}/${name}.mp4`])
  execFileSync("ffmpeg", [...args, "-c:v", "libvpx-vp9", "-b:v", "0", "-crf", "24", "-row-mt", "1", `${outDir}/${name}.webm`])
}

/**
 * One run of the film, with only the stage in the frame. The film is not recorded
 * live: every frame is set by its time and photographed, so the clip is a true 60
 * frames a second however slow the headless renderer is. Two things differ from the
 * page, both for the software renderer: the board is laid out three times larger and
 * scaled back (it draws 3D layers at their layout size, which looks jagged when the
 * camera moves in), and the soft-focus bands are off (they smear the cards into a halo).
 */
async function film(name, scene, look, brand) {
  const stageOnly = [
    "#craft-blueprint > :not(.bh-film) { display: none !important; }",
    "#clip-cursor, .bh-film__dof { display: none !important; }",
    ".bh-film__camera { zoom: 3; transform: scale(calc(var(--k) / 3)) !important; }",
  ].join(" ")
  await frame("blueprint")
  await choice("blueprint", "Scene", scene).click()
  await choice("blueprint", "Look", look).click()
  await choice("blueprint", "Brand", brand).click()
  await frame("blueprint", stageOnly)
  await page.waitForSelector("#craft-blueprint .bh-film[data-ready]")
  // The film plays itself once per scene; let that finish before taking it over.
  await wait(1500)
  const state = () => page.locator("#craft-blueprint .bh-film").getAttribute("data-state")
  for (let tries = 0; tries < 80 && (await state()) === "playing"; tries += 1) await wait(250)

  const dir = path.join(framesRoot, name)
  fs.mkdirSync(dir, { recursive: true })
  const fps = 60
  const count = Math.round((filmLength / 1000) * fps) + 1
  for (let index = 0; index < count; index += 1) {
    await page.evaluate(async (time) => {
      for (const animation of document.querySelector("#craft-blueprint .bh-film").getAnimations({ subtree: true })) {
        if (!String(animation.animationName).startsWith("bh-film-")) continue
        animation.pause()
        animation.currentTime = time
      }
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
    }, Math.min(filmLength, (index * 1000) / fps))
    await page.screenshot({ path: path.join(dir, `${String(index).padStart(5, "0")}.jpg`), type: "jpeg", quality: 96 })
  }
  // Half a second on the empty paper, a second and a half on the finished board.
  const filter = "tpad=start_duration=0.5:start_mode=clone:stop_duration=1.5:stop_mode=clone,scale=1920:1200:flags=lanczos,format=yuv420p"
  encode(["-framerate", String(fps), "-i", `${dir.replaceAll("\\", "/")}/%05d.jpg`, "-vf", filter], null, name)
  fs.rmSync(dir, { recursive: true, force: true })
  console.log(`${name}: ${count} frames at ${fps} a second`)
}

/** Waits for the generation overlays to leave, then holds on the result. */
async function settle(max, hold = 1300) {
  await wait(900)
  const started = Date.now()
  while (Date.now() - started < max && (await page.locator(".t-gen, .t-tig").count()) > 0) await wait(120)
  await wait(hold)
}

/** Frames a generation chapter and lets its first run finish. */
async function ready(id, extraCss = "", size = base) {
  await frame(id, extraCss, size)
  await settle(9000, 600)
  await frame(id, extraCss, size)
}

const clips = {
  "01-film-cards": () => film("01-film-cards", "Cards", "Blueprint", "Gray"),
  "02-film-menus": () => film("02-film-menus", "Menus", "Ink", "Blue"),
  "03-film-payments": () => film("03-film-payments", "Payments", "Blueprint", "Purple"),
  "04-film-scheduling": () => film("04-film-scheduling", "Scheduling", "Ink", "Orange"),
  "05-film-settings": () => film("05-film-settings", "Settings", "Draft paper", "Green"),
  "06-generated": async () => {
    await ready("generated")
    await record("06-generated", async () => {
      await wait(700)
      await press(button("generated", "Generate again"))
      await settle(7000)
      for (const index of [2, 4]) {
        await press(choice("generated", "Component", index))
        await settle(7000)
      }
    })
    await choice("generated", "Component", 0).click()
    await settle(7000, 300)
  },
  "07-generated-wireframe": async () => {
    await ready("generated")
    await choice("generated", "Show", 1).click()
    await settle(7000, 300)
    await record("07-generated-wireframe", async () => {
      await wait(700)
      await press(button("generated", "Generate again"))
      await settle(7000)
      await press(choice("generated", "Component", 3))
      await settle(7000)
    })
    await choice("generated", "Show", 0).click()
    await choice("generated", "Component", 0).click()
    await settle(7000, 300)
  },
  "08-wall": async () => {
    // Ten cards need a wider board than the page gives them, so the frame is larger.
    await ready("wall", "main { max-width: 2000px !important; }", { width: 2080, height: 1300 })
    await record("08-wall", async () => {
      await wait(700)
      await press(button("wall", "Generate all"))
      await settle(12000, 1600)
    })
  },
  "09-screen": async () => {
    await ready("screen")
    await record("09-screen", async () => {
      await wait(700)
      await press(button("screen", "Generate again"))
      await settle(8000)
      for (const index of [1, 2]) {
        await press(choice("screen", "Screen", index))
        await settle(8000)
      }
    })
    await choice("screen", "Screen", 0).click()
    await settle(8000, 300)
  },
  "10-photos": async () => {
    await ready("photos")
    await record("10-photos", async () => {
      await wait(700)
      await press(button("photos", "Develop again"))
      await settle(20000, 1800)
    })
  },
  "11-headline": async () => {
    await ready("headline")
    await record("11-headline", async () => {
      await wait(700)
      await press(button("headline", "Write it again"))
      await settle(8000, 1600)
    })
  },
}

for (const [name, run] of Object.entries(clips)) {
  if (only.length && !only.some((part) => name.includes(part))) continue
  await run()
}

await context.close()
fs.rmSync(framesRoot, { recursive: true, force: true })
console.log(`Clips written to ${outDir}`)
