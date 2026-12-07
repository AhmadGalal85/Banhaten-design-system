/**
 * The film: a pen draws the sheet while a camera moves over it, in four steps.
 * After the reference's motion scene (dimensional-drawing-motion/templates/scene-dialog.js, MIT):
 * same camera path, same element timing, same draw-and-fade rules. The scene is a pure function
 * of time, so it can start from any step.
 *
 *   1  0 – 2.3    close-up on the component's most telling corner; its lines draw in
 *   2  2.3 – 4.2  pull back to the plan while the rest of it and its dimensions draw
 *   3  4.2 – 7.2  the layers lift off the plan into the exploded view (strokes first, fills after)
 *   4  7.2 – end  pull back to the full sheet; border, notes, tables and details draw in bursts
 */

/** Scene seconds. On screen everything runs 1 / speed faster, as in the reference. */
export const FILM = { beats: [0, 2.3, 4.2, 7.2], end: 11.7, speed: 0.85 } as const
export const FILM_STEPS = ["Close-up", "Plan", "Layers lift", "Full sheet"] as const

export type FilmGeometry = {
  /** Where the camera sits for the exploded view, in sheet units, and how close. */
  exploded: { x: number; y: number; z: number }
  /** The last shot: the whole sheet, fitted to the stage. */
  final: { x: number; y: number; z: number }
  /** Where the film opens: a point on the plan in sheet units, and how close. */
  focus: { x: number; y: number; z: number }
  /** The lifting layers' final matrix, before each layer's z is taken off. */
  iso: [number, number, number, number, number, number]
  /** The plan's matrix: the lifting layers start flat on it. */
  flat: [number, number, number, number, number, number]
  plan: { x: number; y: number; z: number }
  /** The frame the camera looks through, in the SVG's own units. */
  stage: { height: number; width: number }
}

type Key = { cx: number; cy: number; t: number; z: number }
type Item = { a: number; b: number; e: SVGElement; kind: "d" | "f"; last: number }
type Morph = { a: number; fills: SVGElement[]; fo: number; g: SVGGElement; rest: string; restU: string; z: number }

/** Group, start, stagger between its elements, and how long each takes. A long group's stagger shrinks to fit. */
const TIMELINE: [key: string, start: number, stagger: number, duration: number][] = [
  ["outline", -0.6, 0, 2.4],
  ["parts-a", 0.15, 0.22, 0.55],
  ["chain-top", 1.3, 0.07, 0.45],
  ["parts-b", 2.4, 0.08, 0.5],
  ["chain-bottom", 2.9, 0.05, 0.5],
  ["chain-left", 3.15, 0.05, 0.5],
  ["chain-right", 3.45, 0.05, 0.5],
  ["overall", 3.7, 0.05, 0.45],
  ["callouts", 3.85, 0.04, 0.4],
  ["plan-title", 4.1, 0.05, 0.45],
  ["iso-guides", 6.15, 0.12, 0.8],
  ["iso-labels", 6.85, 0.04, 0.45],
  ["iso-title", 7.0, 0.07, 0.45],
  ["notes", 7.5, 0.05, 0.5],
  ["border", 7.7, 0, 1.6],
  ["tables", 8.55, 0.006, 0.25],
  ["envelope", 9.0, 0.05, 0.45],
  ["radii", 9.4, 0.05, 0.45],
  ["details", 9.8, 0.03, 0.5],
  ["poster", 9.3, 0.08, 0.6],
]
const LONGEST_GROUP = 1.2
/** Every layer starts flat on the plan and lifts off it, the bottom one first. */
const MORPH = { duration: 1.5, start: 5.3, step: 0.1 } as const

const clamp01 = (value: number) => Math.max(0, Math.min(1, value))
const seg = (t: number, a: number, b: number) => clamp01((t - a) / (b - a))
const lerp = (a: number, b: number, p: number) => a + (b - a) * p
const easeOut = (p: number) => 1 - (1 - p) ** 3
const easeInOut = (p: number) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2)

/** Which step a scene time falls in, 0 to 3. */
export function beatAt(t: number) {
  let beat = 0
  for (let i = 0; i < FILM.beats.length; i++) if (t >= FILM.beats[i]) beat = i
  return beat
}

/** The camera path: close-up, plan, exploded view, full sheet. Each stop drifts a little so no frame is dead. */
export function cameraKeys(geo: FilmGeometry): Key[] {
  const { exploded, final, focus, plan } = geo
  return [
    { cx: focus.x, cy: focus.y, t: 0, z: focus.z },
    { cx: focus.x + 8, cy: focus.y + 2, t: 2.3, z: focus.z * 0.96 },
    { cx: plan.x, cy: plan.y, t: 4.2, z: plan.z },
    { cx: plan.x + 1, cy: plan.y + 2, t: 5.3, z: plan.z * 0.98 },
    { cx: exploded.x, cy: exploded.y, t: 7.2, z: exploded.z },
    { cx: exploded.x + 2, cy: exploded.y + 2, t: 7.8, z: exploded.z * 0.985 },
    { cx: final.x, cy: final.y, t: 9.2, z: final.z },
    { cx: final.x, cy: final.y, t: FILM.end, z: final.z },
  ]
}

/** Where the camera is at scene time `t`. Zoom is interpolated in log space, so it feels even. */
export function cameraAt(keys: Key[], t: number) {
  let i = 0
  while (i < keys.length - 2 && t > keys[i + 1].t) i++
  const from = keys[i]
  const to = keys[i + 1]
  const p = easeInOut(seg(t, from.t, to.t))
  return { cx: lerp(from.cx, to.cx, p), cy: lerp(from.cy, to.cy, p), z: Math.exp(lerp(Math.log(from.z), Math.log(to.z), p)) }
}

/** Solid strokes are drawn; text, dashed lines and hatches cannot be, so they fade. */
function kindOf(element: SVGElement): "d" | "f" {
  if (element.tagName === "text") return "f"
  if (/\bdd-(slot|ph|cl|env|hs)\b/.test(element.getAttribute("class") ?? "")) return "f"
  return (element.getAttribute("fill") ?? "").startsWith("url") ? "f" : "d"
}

/** Reads a drawn sheet and returns its film: `render(t)` poses every element for scene time `t`, `reset()` puts the sheet back. */
export function createFilm(svg: SVGSVGElement, geo: FilmGeometry) {
  const camera = svg.querySelector<SVGGElement>("[data-cam]")
  const rest = camera?.getAttribute("transform") ?? ""
  const keys = cameraKeys(geo)
  const items: Item[] = []
  for (const [key, start, stagger, duration] of TIMELINE) {
    const elements = Array.from(svg.querySelectorAll<SVGElement>(`[data-film='${key}'] :is(line,rect,path,circle,polyline,text)`))
    const step = Math.min(stagger, LONGEST_GROUP / Math.max(1, elements.length))
    elements.forEach((e, i) => {
      const kind = kindOf(e)
      if (kind === "d") e.setAttribute("pathLength", "1")
      items.push({ a: start + i * step, b: start + i * step + duration, e, kind, last: -1 })
    })
  }
  const morphs: Morph[] = Array.from(svg.querySelectorAll<SVGGElement>("[data-morph]")).map((g, i) => ({
    a: MORPH.start + i * MORPH.step,
    fills: Array.from(g.querySelectorAll<SVGElement>(".dd-obj,.dd-well,.dd-hug,.dd-hs")),
    fo: -1,
    g,
    rest: g.getAttribute("transform") ?? "",
    restU: g.style.getPropertyValue("--u"),
    z: Number(g.dataset.z ?? 0),
  }))

  function render(t: number) {
    const cam = cameraAt(keys, t)
    camera?.setAttribute("transform", `translate(${geo.stage.width / 2 - cam.cx * cam.z},${geo.stage.height / 2 - cam.cy * cam.z}) scale(${cam.z})`)
    for (const item of items) {
      const v = Math.round(clamp01((t - item.a) / (item.b - item.a)) * 400) / 400
      if (v === item.last) continue
      item.last = v
      const style = item.e.style
      if (item.kind === "f") {
        style.opacity = String(easeOut(v))
        continue
      }
      style.opacity = String(Math.min(1, v * 6))
      if (v >= 1) {
        style.strokeDasharray = ""
        style.strokeDashoffset = ""
      } else {
        style.strokeDasharray = "1 2"
        style.strokeDashoffset = String(1 - easeInOut(v))
      }
      style.fillOpacity = String(easeOut(seg(v, 0.55, 1)))
    }
    for (const morph of morphs) {
      const v = easeInOut(seg(t, morph.a, morph.a + MORPH.duration))
      const M = geo.flat.map((value, n) => lerp(value, geo.iso[n], v))
      M[5] -= morph.z * v
      morph.g.style.opacity = String(easeOut(seg(t, morph.a + 0.05, morph.a + 0.5)))
      // Strokes first, fills after: a white fill arriving early would flash over the plan underneath.
      const fo = easeOut(seg(t, morph.a + 0.55, morph.a + 1.25))
      if (fo !== morph.fo) {
        morph.fo = fo
        for (const fill of morph.fills) fill.style.fillOpacity = String(fo)
      }
      morph.g.setAttribute("transform", `matrix(${M.join(",")})`)
      morph.g.style.setProperty("--u", String(1 / Math.sqrt(Math.abs(M[0] * M[3] - M[1] * M[2]))))
    }
  }

  function reset() {
    if (rest) camera?.setAttribute("transform", rest)
    else camera?.removeAttribute("transform")
    for (const item of items) {
      item.last = -1
      item.e.removeAttribute("pathLength")
      const style = item.e.style
      style.opacity = ""
      style.strokeDasharray = ""
      style.strokeDashoffset = ""
      style.fillOpacity = ""
    }
    for (const morph of morphs) {
      morph.fo = -1
      morph.g.style.opacity = ""
      morph.g.setAttribute("transform", morph.rest)
      morph.g.style.setProperty("--u", morph.restU)
      for (const fill of morph.fills) fill.style.fillOpacity = ""
    }
  }

  return { render, reset }
}
