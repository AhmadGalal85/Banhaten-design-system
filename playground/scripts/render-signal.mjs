// node playground/scripts/render-signal.mjs [stills ...seconds | frames [from] [to] | encode]
import { readFileSync } from "node:fs"
import { renderReel } from "./render-reel.mjs"

const cuts = JSON.parse(readFileSync(new URL("../src/film/signal/cuts.json", import.meta.url), "utf8"))
const seconds = 20

await renderReel({
  id: "signal",
  title: "Signal",
  seconds,
  seek: "seekSignal",
  previews: cuts.map(([frame], i) => {
    const end = cuts[i + 1]?.[0] ?? seconds * 60
    return Number(((frame + end) / 120).toFixed(3))
  }),
})
