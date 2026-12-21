import { flushSync } from "react-dom"
import { createRoot } from "react-dom/client"

import "../../../showcase/index.css"
import "../../reveal/reveal.css"
import "./stage.css"
import { EndCard, Opening, TypeScene } from "./type"
import { Direction, Sizing } from "./controls"
import { Assembly, Poster, Products, Themes } from "./scale"

const root = createRoot(document.getElementById("root")!)

function Film({ t }: { t: number }) {
  if (t < 0) return <Poster />
  if (t < 6) return <Opening t={t} />
  if (t < 14) return <TypeScene t={t - 6} />
  if (t < 22) return <Sizing t={t - 14} />
  if (t < 32) return <Direction t={t - 22} />
  if (t < 40) return <Assembly t={t - 32} />
  if (t < 48) return <Themes t={t - 40} />
  if (t < 56) return <Products t={t - 48} />
  return <EndCard t={t - 56} />
}

declare global {
  interface Window { seekBanhaten: (time: number) => Promise<void> }
}

async function prepare() {
  await Promise.all([400, 500, 600, 700].flatMap(weight => [
    document.fonts.load(`${weight} 28px Inter`, "Banhaten"),
    document.fonts.load(`${weight} 28px "Noto Sans Arabic"`, "بنهاتن"),
    document.fonts.load(`${weight} 28px "Geist Mono"`, "36 px"),
  ]))
  window.seekBanhaten = async (time) => {
    flushSync(() => root.render(<Film t={time} />))
    const stage = document.querySelector(".bh-film")
    if (stage) {
      if (!stage.hasAttribute("data-ready")) {
        await new Promise<void>((done, fail) => {
          const timeout = setTimeout(() => fail(new Error("Blueprint did not measure")), 4000)
          const observer = new MutationObserver(() => {
            if (stage.hasAttribute("data-ready")) {
              observer.disconnect()
              clearTimeout(timeout)
              done()
            }
          })
          observer.observe(stage, { attributes: true })
        })
        await new Promise(resolve => setTimeout(resolve, 120))
      }
      for (const animation of stage.getAnimations({ subtree: true })) {
        animation.pause()
        animation.currentTime = 420 + (time - 32) * 2060
      }
    }
    await Promise.all(Array.from(document.images, img => img.complete && img.naturalWidth ? null : img.decode()))
  }
  await window.seekBanhaten(Number(new URLSearchParams(location.search).get("t") ?? 4.8))
}

void prepare()
