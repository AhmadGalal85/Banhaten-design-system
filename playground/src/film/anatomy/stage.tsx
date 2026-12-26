import { flushSync } from "react-dom"
import { createRoot } from "react-dom/client"
import "../../../showcase/index.css"
import "./stage.css"
import { Screen } from "../../app/examples/screens/elements/upcoming-call-card"
import { BOUNDS, cameraAt, ease, mix, visible } from "./camera"
import { poseCard, readCard, type Card } from "./card"
import { Blueprint } from "./blueprint"

/** Largest side of the flat sheet. SwiftShader takes textures up to 8192. */
const LIMIT = 4600
const paper = { left: BOUNDS.left, top: BOUNDS.top, width: BOUNDS.right - BOUNDS.left, height: BOUNDS.bottom - BOUNDS.top }

/** Just outside the opening frame, so the wipe enters and leaves unseen. */
const LEFT = -275, RIGHT = 595

/** The dark sheet, the light one, and the line that wipes between them. */
const wipe = (t: number) => t < 12
  ? { x: mix(LEFT, RIGHT, ease(t, .7, 1.2)), dark: "left" as const }
  : { x: mix(LEFT, RIGHT, ease(t, 22.1, 1.2)), dark: "right" as const }

let sheet: HTMLElement
let card: Card

function Sheet({ t }: { t: number }) {
  const { x, dark } = wipe(t)
  return <>
    <div className="anatomy-paper dark" data-theme="blue" style={paper} />
    <div className="anatomy-card dark" data-theme="blue"><Screen /></div>
    {card && <Blueprint card={card} t={t} />}
    <div className="anatomy-lit" style={{ ...paper, clipPath: dark === "left" ? `inset(0 0 0 ${x - BOUNDS.left}px)` : `inset(0 ${BOUNDS.right - x}px 0 0)` }}>
      <div className="anatomy-card" style={{ left: -BOUNDS.left, top: -BOUNDS.top }}><Screen /></div>
    </div>
    {x > LEFT && x < RIGHT && <div className="anatomy-scan" style={{ left: x, top: BOUNDS.top, height: paper.height }} />}
  </>
}

async function prepare() {
  await Promise.all([400, 500, 600, 700].map(weight => document.fonts.load(`${weight} 24px Inter`, "Banhaten")))
  sheet = document.createElement("div")
  sheet.id = "sheet"
  document.getElementById("root")!.append(sheet)
  const root = createRoot(sheet)
  flushSync(() => root.render(<Sheet t={0} />))
  await document.fonts.ready
  await Promise.all(Array.from(document.images, image => image.decode()))
  await new Promise(resolve => setTimeout(resolve, 400))
  card = readCard(sheet.querySelector<HTMLElement>(".anatomy-card.dark")!)
  window.seekAnatomy = t => {
    flushSync(() => root.render(<Sheet t={t} />))
    poseCard(card, t)
    const plate = visible(cameraAt(t), LIMIT)
    sheet.style.transform = `scale(${plate.scale}) translate(${-plate.x}px, ${-plate.y}px)`
    return { ...plate, dark: ease(t, .7, 1.2) * (1 - ease(t, 22.1, 1.2)) }
  }
}

if (new URLSearchParams(location.search).has("lens")) void import("./lens").then(({ develop }) => { window.developAnatomy = develop })
else void prepare()

declare global {
  interface Window {
    seekAnatomy: (t: number) => import("./lens").Plate
    developAnatomy: typeof import("./lens").develop
  }
}
