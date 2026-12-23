// From the repo root: python playground/scripts/pulse-score.py && node playground/scripts/render-pulse.mjs
import { readFileSync } from "node:fs"
import { renderReel } from "./render-reel.mjs"

const cuts = JSON.parse(readFileSync(new URL("../src/film/pulse/cuts.json", import.meta.url), "utf8"))
const beat = 60 / 150
await renderReel({
  id: "pulse",
  title: "Pulse",
  seconds: Number((cuts.at(-1)[0] * beat).toFixed(1)),
  seek: "seekPulse",
  previews: cuts.slice(0, -1).map(([start], i) => Number(((start + (cuts[i + 1][0] - start) * 0.8) * beat).toFixed(3))),
})
