// Package the finished film, poster, chapter thumbnails and both shot lists in one offline file.
import { execFileSync } from "node:child_process"
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import path from "node:path"

const project = fileURLToPath(new URL("../", import.meta.url))
const assets = path.join(project, "../output/ping")
const source = path.join(project, "src/film/ping")
const file = path.join(assets, "Banhaten-Ping.mp4")
const read = (name, encoding = "utf8") => readFileSync(path.join(source, name), encoding)
const base64 = name => readFileSync(path.join(assets, name), "base64")
const shots = JSON.parse(read("shots.json"))
for (const shot of shots) {
  const data = execFileSync("ffmpeg", [
    "-loglevel", "error", "-ss", String(shot.still), "-i", file,
    "-vf", "scale=352:198:flags=lanczos", "-frames:v", "1", "-c:v", "mjpeg", "-q:v", "3",
    "-f", "image2pipe", "pipe:1",
  ])
  if (!data.length) throw new Error("Missing thumbnail at " + shot.still)
  shot.src = "data:image/jpeg;base64," + data.toString("base64")
}

const fonts = [["Inter", "inter", "latin"], ["Noto Sans Arabic", "noto-sans-arabic", "arabic"]]
const faces = fonts.flatMap(([name, id, subset]) => [400, 600].map(weight => {
  const directory = path.join(project, "node_modules/@fontsource", id)
  const url = readFileSync(path.join(directory, "files", `${id}-${subset}-${weight}-normal.woff2`), "base64")
  const license = readFileSync(path.join(directory, "LICENSE"), "utf8")
  return `/* ${license} */\n@font-face{font-family:"${name}";font-weight:${weight};src:url(data:font/woff2;base64,${url}) format("woff2")}`
})).join("\n")
const html = read("review.html")
  .replace("/* fonts */", () => faces)
  .replace("__LOGO__", "data:image/png;base64," + base64("../../Logo/Banhaten logo.png"))
  .replace("__POSTER__", "data:image/png;base64," + base64("Banhaten-Ping.png"))
  .replace("__SHOTS__", () => JSON.stringify(shots).replaceAll("<", "\\u003c"))
  .replace("__FILM__", () => base64("Banhaten-Ping.mp4"))
const release = path.join(assets, "presentation")
mkdirSync(release, { recursive: true })
for (const name of ["Banhaten-Ping.mp4", "Banhaten-Ping.png"]) {
  copyFileSync(path.join(assets, name), path.join(release, name))
}
const target = path.join(release, "Banhaten-Ping.html")
writeFileSync(target, html)
console.log(target)
