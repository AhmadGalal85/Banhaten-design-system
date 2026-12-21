import { flushSync } from "react-dom"
import { createRoot } from "react-dom/client"
import "../../../showcase/index.css"
import { defaultShots, type Shot } from "./cut"
import { Stage } from "./stage"
import type { Aspect } from "./formats"

declare global {
  interface Window {
    defaultShots: Shot[]
    renderMark: (shot: Shot, aspect: Aspect) => Promise<void>
  }
}

const root = createRoot(document.getElementById("root")!)

async function start() {
  await Promise.all([400, 500, 600, 700].flatMap(weight => [
    document.fonts.load(`${weight} 14px Inter`, "Banhaten"),
    document.fonts.load(`${weight} 14px "Noto Sans Arabic"`, "بنهاتن"),
    document.fonts.load(`${weight} 14px "Geist Mono"`, "24"),
  ]))
  if (new URLSearchParams(location.search).has("render")) {
    window.defaultShots = defaultShots
    window.renderMark = async (shot, aspect) => {
      flushSync(() => root.render(<Stage shot={shot} aspect={aspect} />))
      await document.fonts.ready
      await Promise.all(Array.from(document.images, img => img.decode()))
    }
  } else {
    const { Studio } = await import("./Studio")
    root.render(<Studio />)
  }
}

void start()
