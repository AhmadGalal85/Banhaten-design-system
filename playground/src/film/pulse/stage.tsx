import { flushSync } from "react-dom"
import { createRoot } from "react-dom/client"

import "../../../showcase/index.css"
import { Mark } from "@/covers/parts"
import { cast } from "@/lib/portraits"
import { ease, out, pop } from "../ping/motion"
import sequence from "./cuts.json"
import { IconScale, Menus, Palette, Surfaces, SwitchStudy, TypeScale, Weights } from "./foundations"
import { Invitation } from "./invitation"

const cuts = sequence as [number, string][]
const root = createRoot(document.getElementById("root")!)
const captions: Record<string, string> = {
  menus: "Menu  /  Radio groups",
  icons: "Icon sizes  /  Search",
  switch: "Toggle  /  Medium",
  people: "Avatar group  /  2xl",
  calendar: "Calendar  /  December 2026",
  conversation: "Chat  /  English + العربية",
  heatmap: "Activity heatmap  /  28 weeks",
  settings: "Toggle field  /  Notifications",
}
const center = "absolute inset-0 flex items-center justify-center"

function Signature({ p }: { p: number }) {
  const reveal = ease(p, 0.25, 0.28)
  return (
    <div className={center}>
      <div className="flex items-center gap-[var(--bh-space-5xl-24)]" style={{ transform: `translateX(${(1 - reveal) * 40}%)` }}>
        <div style={{ transform: `rotate(${(out(p, 0, 0.32) - 1) * 180}deg) scale(${pop(p, 0, 0.3)})` }}>
          <Mark className="size-[var(--bh-space-11xl-96)]" />
        </div>
        <span className="bh-text-display-xl" style={{ clipPath: `inset(0 ${100 * (1 - reveal)}% 0 0)` }}>Banhaten</span>
      </div>
    </div>
  )
}

function Shot({ id, p }: { id: string; p: number }) {
  switch (id) {
    case "weights": return <Weights p={p} />
    case "scale": return <TypeScale p={p} />
    case "surfaces": return <Surfaces p={p} />
    case "menus": return <Menus p={p} />
    case "icons": return <IconScale p={p} />
    case "switch": return <SwitchStudy p={p} />
    case "palette": return <Palette p={p} />
    case "english":
    case "arabic-title": {
      const arabic = id === "arabic-title"
      const crop = (1 - out(p + 0.04, 0, 0.55)) * 100
      return (
        <div className={center} lang={arabic ? "ar" : "en"} dir={arabic ? "rtl" : "ltr"}>
          <div className="bh-text-display-md" style={{ clipPath: arabic ? `inset(0 0 0 ${crop}%)` : `inset(0 ${crop}% 0 0)` }}>
            {arabic ? <>نظام تصميم <span className="text-[var(--bh-content-brand-default)]">واحد.</span></> : "Two languages."}
          </div>
        </div>
      )
    }
    case "signature": return <Signature p={p} />
    default: return <Invitation id={id} p={p} />
  }
}

declare global {
  interface Window { seekPulse: (seconds: number) => Promise<void> }
}

async function prepare() {
  await Promise.all(cast.map(({ portrait }) => {
    const image = new Image()
    image.src = portrait
    return image.decode()
  }))
  window.seekPulse = async (seconds) => {
    // 150 beats per minute at 60 fps. All cut boundaries are whole frames.
    const beat = Math.round(seconds * 60) / 24
    const index = cuts.findIndex(([start]) => start > beat) - 1
    const [start, id] = cuts[index]
    const p = (beat - start) / (cuts[index + 1][0] - start)
    const dark = id === "weights" || (beat >= 24 && beat < 34) || (beat >= 45 && beat < 60)
    const theme = id === "themes" ? ["purple", "green", "orange", "blue"][Math.floor(p * 4)] : "blue"
    document.documentElement.classList.toggle("dark", dark)
    document.documentElement.dataset.theme = theme
    flushSync(() => root.render(
      <main key={id} data-shot={id} className="absolute inset-0 overflow-hidden bg-[var(--bh-bg-default)] text-[var(--bh-content-default)]">
        <Shot id={id} p={p} />
        {captions[id] && (
          <span className="absolute bottom-[var(--bh-space-5xl-24)] start-[var(--bh-space-6xl-32)] bh-text-code-xs-regular text-[var(--bh-content-muted)]" style={{ zoom: 1.6 }}>
            {captions[id]}
          </span>
        )}
      </main>
    ))
    for (const animation of document.getAnimations()) {
      animation.pause()
      // Play the Toggle's own thumb transition at the exact cut time on each render worker.
      animation.currentTime = id === "switch" ? Math.max(0, p - 0.42) * 1200 : (beat - start) * 400
    }
    // Radix inserts AvatarImage only after its preload has finished.
    for (let i = 0; i < 12 && document.querySelector('[data-slot="avatar"]:empty'); i++) {
      await new Promise(requestAnimationFrame)
    }
    await Promise.all(Array.from(document.images, (image) => image.decode()))
    await document.fonts.ready
  }
  await window.seekPulse(Number(new URLSearchParams(location.search).get("t") ?? 0))
}

void prepare()
