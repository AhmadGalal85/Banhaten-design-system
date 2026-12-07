import * as React from "react"
import { Add as AddIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  ModalActionButton,
  ModalActions,
  ModalBody,
  ModalCloseButton,
  ModalDescription,
  ModalDivider,
  ModalFooter,
  ModalFooterCheckbox,
  ModalHeader,
  ModalRoot,
  ModalSurface,
  ModalTitle,
} from "@/components/ui/modal"
import { DimH, DimV, ViewTitle, type Row } from "./kit"
import { bottom, boxIn, deepest, envelope, fmt, half, parseShadow, px, radiusOf, right, type Box, type ShadowLayer } from "./measure"
import { ChainH, ChainV, Shape, type Frame, type Part, type Spec } from "./Sheet"

/**
 * A subject is one component on a sheet: the live part to render, and how to read it.
 * Every number on the sheet is measured from that part; token names are the ones the component's source uses.
 */
export type Reading = { keys: [string, string][]; spec: Spec }
export type Subject = {
  dwg: string
  id: string
  name: string
  read: (host: HTMLElement) => Reading | null
  scope: string
  source: string
  specimen: React.ReactNode
}

const noop = () => {}

/** A hairline's width: browsers snap it to device pixels, so a 1px line reads 0.67 or 0.8 on a scaled screen. */
const line = (value: number) => Math.round(value) || value

function find(host: Element, selector: string) {
  return host.querySelector<HTMLElement>(selector)
}

function shadowRows(layers: ShadowLayer[], token: string): Row[] {
  const deep = deepest(layers)
  const env = envelope(layers)
  if (!deep || !env) return []
  return [
    ["Y", "shadow-y", fmt(deep.y), token],
    ["BL", "shadow-blur", fmt(deep.blur), token],
    ["SP", "shadow-spread", fmt(deep.spread), token],
    ["E1", "env-top", `BL+SP−Y = ${fmt(env.top)}`, "max of layers"],
    ["E2", "env-side", `BL+SP = ${fmt(env.side)}`, "max of layers"],
    ["E3", "env-bottom", `BL+SP+Y = ${fmt(env.bottom)}`, "max of layers"],
  ]
}

/* ------------------------------------------------------------------ Button */

const buttonSizes = ["sm", "md", "lg", "xl", "2xl"] as const

function readButton(host: HTMLElement): Reading | null {
  const el = find(host, "[data-dd='main'] [data-slot='button']")
  const iconEl = el?.querySelector("svg")
  const labelEl = el ? find(el, "[data-slot='button-label']") : null
  if (!el || !iconEl || !labelEl) return null
  const origin = el.getBoundingClientRect()
  if (origin.width === 0) return null

  const size = { h: half(origin.height), w: half(origin.width) }
  const icon = boxIn(iconEl, origin)
  const label = boxIn(labelEl, origin)
  const r = radiusOf(el, { ...size, x: 0, y: 0 })
  const lead = icon.x
  const gap = half(label.x - right(icon))
  const trail = half(size.w - right(label))
  const trailCode = trail === lead ? "S1" : "S3"
  const shadow = parseShadow(getComputedStyle(el).boxShadow)

  const sizes = buttonSizes.flatMap((name) => {
    const button = find(host, `[data-dd='sizes'] [data-size='${name}']`)
    if (!button) return []
    const rect = button.getBoundingClientRect()
    const box = { h: half(rect.height), w: half(rect.width), x: 0, y: 0 }
    const text = find(button, "[data-slot='button-label']")
    if (!text) return []
    return [{ ...box, name, pad: half(px(getComputedStyle(button).paddingLeft)), r: radiusOf(button, box), text: boxIn(text, rect) }]
  })

  // Size range, drawn to one scale on a shared baseline.
  const q = 1.25
  const base = 950
  let cursor = 640
  const strip = sizes.map((item) => {
    const x = cursor
    cursor += item.w * q + 76
    return { ...item, x }
  })
  const details = (
    <g data-view="sizes">
      <line className="dd-cl" x1={620} x2={cursor - 40} y1={base} y2={base} />
      {strip.map((item) => (
        <g key={item.name}>
          <rect className="dd-obj" height={item.h * q} rx={item.r * q} width={item.w * q} x={item.x} y={base - item.h * q} />
          <rect className="dd-slot" height={item.text.h * q} rx={2} width={item.text.w * q} x={item.x + item.text.x * q} y={base - (item.h - item.text.y) * q} />
          <DimV e1={item.x + item.w * q} e2={item.x + item.w * q} label={item.name.toUpperCase()} side="r" x={item.x + item.w * q + 16} y1={base - item.h * q} y2={base} />
          <text className="dd-dts" x={item.x} y={base + 18}>{`H ${fmt(item.h)} · PAD ${fmt(item.pad)}`}</text>
        </g>
      ))}
      <ViewTitle sub={`Scale ${q}:1 · one baseline`} title="Size range" x={(640 + cursor - 76) / 2} y={base + 46} />
    </g>
  )

  const centre = "(H1−I1)÷2"
  const spec: Spec = {
    chains: {
      bottom: [],
      left: [{ a: 0, b: size.h, label: "H1" }],
      right: [
        { a: 0, b: icon.y, ext: right(icon), label: centre },
        { a: icon.y, b: bottom(icon), ext: right(icon), label: "I1" },
        { a: bottom(icon), b: size.h, ext: right(icon), label: centre },
      ],
      top: [
        { a: 0, b: icon.x, ext: icon.y, label: "S1" },
        { a: icon.x, b: right(icon), ext: icon.y, label: "I1" },
        { a: right(icon), b: label.x, ext: label.y, label: "S2" },
        { a: label.x, b: right(label), ext: label.y, label: "HUG", word: true },
        { a: right(label), b: size.w, ext: label.y, label: trailCode },
      ],
    },
    details,
    focus: { x: icon.x + icon.w / 2 + 12, y: size.h / 2 },
    layers: [{ sub: "Lead icon · label", title: "Slots" }],
    marks: [
      { n: 1, x: right(label) - 3, y: size.h / 2 },
      { n: 2, x: icon.x + icon.w / 2, y: icon.y - 3 },
    ],
    notes: [
      [1, "LABEL SLOT HUGS ITS TEXT. THE BUTTON HUGS ITS CONTENT."],
      [2, "THE ICON IS OPTIONAL, I1 SQUARE, CENTRED ON THE HEIGHT."],
      [3, "SIDE PADDING IS THE SAME WITH OR WITHOUT AN ICON."],
      [4, `ONE HEIGHT SCALE ACROSS CONTROLS: ${sizes.map((item) => fmt(item.h)).join(" / ")}.`],
      [5, "PILL SHAPE: R2 = H1 ÷ 2. SIDE PADDING THEN GROWS BY THE PILL EDGE."],
      [6, "THE FOCUS RING IS A SHADOW OUTSIDE THE BOX. IT TAKES NO SPACE."],
    ],
    overall: { w: "W · HUG" },
    parts: [
      { box: icon, kind: "cross", layer: 1 },
      { box: label, kind: "slot", label: "Label slot · hug", layer: 1 },
    ],
    radii: [
      { code: "R1", name: "Control", r },
      { code: "R2", name: "Pill (H1 ÷ 2)", r: size.h / 2 },
    ],
    radiiAt: { x: 700, y: 770 },
    radius: r,
    rads: [{ corner: "bl", label: "R1", r, x: 0, y: size.h }],
    regions: [],
    shadow,
    size,
    tables: [
      {
        rows: [
          ["S1", "pad-x", fmt(lead), "button-md-padding-x"],
          ["S2", "icon-gap", fmt(gap), "button-gap"],
          ...(trailCode === "S3" ? [["S3", "pad-x-end", fmt(trail), "button-md-padding-x"] as Row] : []),
        ],
        title: "Spacing",
      },
      {
        rows: [
          ["H1", "height", fmt(size.h), "button-md-height"],
          ["I1", "icon", fmt(icon.w), "icon-size-default"],
          ["W", "width", "HUG", "—"],
        ],
        title: "Size",
      },
      {
        rows: [
          ["R1", "r-control", fmt(r), "control-default"],
          ["R2", "r-pill", `H1÷2 = ${fmt(size.h / 2)}`, "radius-full"],
        ],
        title: "Radius",
      },
      ...(shadow.length ? [{ rows: shadowRows(shadow, "elev-button-raised"), title: "Shadow" }] : []),
      {
        rows: sizes.map((item) => [item.name.toUpperCase(), "height · pad-x", `${fmt(item.h)} · ${fmt(item.pad)}`, `button-${item.name}-height`] as Row),
        title: "Size range",
      },
    ],
  }

  return {
    keys: [
      ["H1 · height", fmt(size.h)],
      ["S1 · pad-x", fmt(lead)],
      ["S2 · icon-gap", fmt(gap)],
      ["I1 · icon", fmt(icon.w)],
      ["R1 · r-control", fmt(r)],
      ["W · width", "hug"],
    ],
    spec,
  }
}

const buttonSubject: Subject = {
  dwg: "BH-BUTTON-001",
  id: "button",
  name: "Button",
  read: readButton,
  scope: "Architecture only: slots, padding, radius and the height scale. Colour and copy are out of scope.",
  source: "registry/components/button.tsx",
  specimen: (
    <div className="grid justify-items-start gap-[var(--bh-space-3xl-16)]">
      <div data-dd="main">
        <Button size="md"><AddIcon aria-hidden="true" data-icon="inline-start" />Button</Button>
      </div>
      <div className="flex flex-wrap items-end gap-[var(--bh-space-xl-12)]" data-dd="sizes">
        {buttonSizes.map((size) => <Button key={size} size={size}>Button</Button>)}
      </div>
    </div>
  ),
}

/* ------------------------------------------------------------------- Modal */

function readModal(host: HTMLElement): Reading | null {
  const el = find(host, "[data-slot='modal-surface']")
  if (!el) return null
  const origin = el.getBoundingClientRect()
  if (origin.width === 0) return null
  const get = (selector: string) => {
    const node = find(el, selector)
    return node ? { box: boxIn(node, origin), node } : null
  }
  const header = get("[data-slot='modal-header']")
  const title = get("[data-slot='modal-title']")
  const close = get("[data-slot='modal-close']")
  const closeIcon = get("[data-slot='modal-close'] svg")
  const body = get("[data-slot='modal-body']")
  const desc = get("[data-slot='modal-description']")
  const divider = get("[data-slot='modal-divider']")
  const footer = get("[data-slot='modal-footer']")
  const check = get("[data-slot='modal-checkbox']")
  const checkLabel = get("[data-slot='modal-checkbox-label']")
  const actions = Array.from(el.querySelectorAll<HTMLElement>("[data-slot='modal-action']")).map((node) => ({ box: boxIn(node, origin), node }))
  if (!header || !title || !close || !closeIcon || !body || !desc || !divider || !footer || !check || !checkLabel || actions.length < 2) return null
  const checkControl = check.node.firstElementChild ? boxIn(check.node.firstElementChild, origin) : null
  if (!checkControl) return null

  const size = { h: half(origin.height), w: half(origin.width) }
  const [first, second] = actions
  const r = radiusOf(el, { ...size, x: 0, y: 0 })
  const rAction = radiusOf(second.node, second.box)
  const Z = close.box.w
  const I = closeIcon.box.w
  const shadow = parseShadow(getComputedStyle(el).boxShadow)
  const maxHeight = px(getComputedStyle(el).maxHeight)
  const margin = maxHeight > 0 ? half((window.innerHeight - maxHeight) / 2) : null

  const S = {
    s1: title.box.x,
    s2: title.box.y,
    s3: half(bottom(header.box) - bottom(title.box)),
    s4: half(desc.box.y - body.box.y),
    s5: half(bottom(body.box) - bottom(desc.box)),
    s6: half(second.box.y - footer.box.y),
    s7: half(second.box.x - right(first.box)),
    s8: half(size.w - right(close.box)),
    s9: half(close.box.x - right(title.box)),
    s10: half(checkLabel.box.x - right(checkControl)),
  }
  const footerH = footer.box.h

  // Detail C: the close control, 4:1.
  const K = 4
  const cx = 745
  const cy = 815
  const zr = (Z / 2) * K
  const ir = (I / 2) * K
  const edge = cx + zr + S.s8 * K
  // Viewport placement, schematic.
  const VX = 1020
  const VY = 850
  const VW = 230
  const VH = 126
  const inset = 16
  const details = (
    <>
      <g data-view="close">
        <line className="dd-ph" x1={edge} x2={edge} y1={cy - zr - 34} y2={cy + zr + 20} />
        <circle className="dd-hug" cx={cx} cy={cy} r={zr} />
        <rect className="dd-slot" height={ir * 2} width={ir * 2} x={cx - ir} y={cy - ir} />
        <path className="dd-thin" d={`M${cx - ir},${cy - ir} l${ir * 2},${ir * 2} M${cx + ir},${cy - ir} l${-ir * 2},${ir * 2}`} />
        <line className="dd-cl" x1={cx - zr - 14} x2={cx + zr + 14} y1={cy} y2={cy} />
        <line className="dd-cl" x1={cx} x2={cx} y1={cy - zr - 14} y2={cy + zr + 14} />
        <DimH e1={cy - ir} e2={cy - ir} label="(Z1−I1)÷2" dx={-34} x1={cx - zr} x2={cx - ir} y={cy - zr - 20} />
        <DimH e1={cy - ir} e2={cy - ir} label="I1" x1={cx - ir} x2={cx + ir} y={cy - zr - 20} />
        <DimH below e1={cy} e2={cy} label="Z1" x1={cx - zr} x2={cx + zr} y={cy + zr + 22} />
        <DimH below e1={cy} e2={cy + zr + 20} label="S8" x1={cx + zr} x2={edge} y={cy + zr + 22} />
        <ViewTitle sub={`Scale ${K}:1 · icon centred, pinned to the end edge`} title="Detail C · close control" x={cx + 20} y={cy + zr + 66} />
      </g>
      <g data-view="viewport">
        <rect className="dd-well" height={VH} width={VW} x={VX} y={VY} />
        <rect className="dd-ph" height={VH - inset * 2} width={VW - inset * 2} x={VX + inset} y={VY + inset} />
        <rect className="dd-obj" height={52} rx={4} width={84} x={VX + VW / 2 - 42} y={VY + VH / 2 - 26} />
        <line className="dd-cl" x1={VX - 12} x2={VX + VW + 12} y1={VY + VH / 2} y2={VY + VH / 2} />
        <line className="dd-cl" x1={VX + VW / 2} x2={VX + VW / 2} y1={VY - 12} y2={VY + VH + 12} />
        <text className="dd-sl" x={VX + 6} y={VY + 12}>Scrim · full bleed</text>
        <DimV e1={VX} e2={VX + inset} label="V1" side="l" x={VX - 20} y1={VY} y2={VY + inset} />
        <DimV e1={VX + VW - inset} e2={VX + VW - inset} label="MH" side="r" x={VX + VW + 22} y1={VY + inset} y2={VY + VH - inset} />
        <ViewTitle sub="Schematic, not to scale · centred on both axes" title="Viewport placement" x={VX + VW / 2} y={VY + VH + 30} />
      </g>
    </>
  )

  const hug: Part[] = [
    { box: close.box, kind: "hug", layer: 1, r: Z / 2 },
    { box: checkControl, kind: "thin", layer: 1 },
    { box: first.box, kind: "hug", label: "Action", layer: 1, r: rAction },
    { box: second.box, kind: "hug", label: "Action", layer: 1, r: rAction },
  ]
  const slots: Part[] = [
    { align: "l", box: title.box, kind: "slot", label: "Title slot · flex", layer: 2 },
    { box: closeIcon.box, kind: "cross", layer: 2 },
    { box: desc.box, kind: "slot", label: "Content slot · fill", layer: 2 },
    { align: "l", box: checkLabel.box, kind: "slot", label: "Label slot · flex", layer: 2 },
  ]

  const spec: Spec = {
    chains: {
      bottom: [
        { a: 0, b: check.box.x, ext: bottom(second.box), label: "S1" },
        { a: check.box.x, b: right(check.box), ext: bottom(second.box), label: "FLEX", word: true },
        { a: right(check.box), b: first.box.x, ext: bottom(second.box), label: "S7" },
        { a: first.box.x, b: right(first.box), ext: bottom(second.box), label: "HUG", word: true },
        { a: right(first.box), b: second.box.x, ext: bottom(second.box), label: "S7" },
        { a: second.box.x, b: right(second.box), ext: bottom(second.box), label: "HUG", word: true },
        { a: right(second.box), b: size.w, ext: bottom(second.box), label: "S1" },
      ],
      left: [
        { a: 0, b: bottom(header.box), label: "HUG", word: true },
        { a: body.box.y, b: bottom(body.box), label: "HUG", word: true },
        { a: footer.box.y, b: size.h, label: "H2" },
      ],
      right: [
        { a: 0, b: title.box.y, label: "S2" },
        { a: title.box.y, b: bottom(title.box), label: "HUG", word: true },
        { a: bottom(title.box), b: bottom(header.box), label: "S3" },
        { a: body.box.y, b: desc.box.y, label: "S4" },
        { a: desc.box.y, b: bottom(desc.box), label: "HUG", word: true },
        { a: bottom(desc.box), b: bottom(body.box), label: "S5" },
        { a: footer.box.y, b: second.box.y, label: "S6" },
        { a: second.box.y, b: bottom(second.box), label: "H1" },
        { a: bottom(second.box), b: size.h, label: "S6" },
      ],
      top: [
        { a: 0, b: title.box.x, ext: title.box.y, label: "S1" },
        { a: title.box.x, b: right(title.box), ext: title.box.y, label: "FLEX", word: true },
        { a: right(title.box), b: close.box.x, ext: close.box.y, label: "S9" },
        { a: close.box.x, b: right(close.box), ext: close.box.y, label: "Z1" },
        { a: right(close.box), b: size.w, ext: close.box.y, label: "S8" },
      ],
    },
    details,
    focus: { x: size.w - 96, y: close.box.y + Z / 2 + 6 },
    layers: [
      { sub: "Close · lead · actions", title: "Controls" },
      { sub: "Title · content · label", title: "Slots" },
    ],
    marks: [
      { n: 2, x: right(title.box) - 10, y: title.box.y + title.box.h / 2 },
      { n: 4, x: right(desc.box) - 10, y: desc.box.y + desc.box.h / 2 },
      { n: 5, x: right(checkLabel.box) - 10, y: checkLabel.box.y + checkLabel.box.h / 2 },
    ],
    notes: [
      [1, "WIDTH W IS FIXED PER SIZE: SM 448 · MD 576 · LG 672."],
      [2, "TITLE SLOT FLEXES AND WRAPS. THE HEADER HUGS IT."],
      [3, "CLOSE IS PINNED S8 FROM THE END EDGE, CENTRED ON THE HEADER."],
      [4, "BODY HUGS ITS CONTENT. THE PANEL IS CAPPED AT MH."],
      [5, "ACTIONS HUG AT THE END. THE LEAD SLOT TAKES THE REST."],
      [6, "THE RING IS A 1 PX OUTLINE OUTSIDE THE BOX, NOT A SHADOW."],
      [7, "CENTRED ON BOTH AXES OVER A FULL-BLEED SCRIM."],
    ],
    overall: { h: `(REF ${fmt(size.h)})`, w: "W", wNote: `W = ${fmt(size.w)} · size sm` },
    parts: [...hug, ...slots, { box: divider.box, kind: "line", layer: 0 }],
    radii: [
      { code: "R1", name: "Panel", r },
      { code: "R2", name: "Action", r: rAction },
      { code: "R3", name: "Close (Z1 ÷ 2)", r: Z / 2 },
    ],
    radiiAt: { x: 950, y: 770 },
    radius: r,
    rads: [
      { corner: "bl", label: "R1", r, x: 0, y: size.h },
      { corner: "tr", label: "R2", r: rAction, x: right(second.box), y: second.box.y },
    ],
    refs: [{ dx: -56, dy: -52, label: "DETAIL C", r: (Z / 2) * 1.5 + 8, x: close.box.x + Z / 2, y: close.box.y + Z / 2 }],
    regions: [bottom(header.box)],
    scrim: true,
    shadow,
    size,
    tables: [
      {
        rows: [
          ["S1", "pad-x", fmt(S.s1), "space-4xl-20"],
          ["S2", "header-pad-top", fmt(S.s2), "space-4xl-20"],
          ["S3", "header-pad-bottom", fmt(S.s3), "space-md-8"],
          ["S4", "body-pad-top", fmt(S.s4), "space-lg-10"],
          ["S5", "body-pad-bottom", fmt(S.s5), "space-4xl-20"],
          ["S6", "footer-pad-y", fmt(S.s6), "space-3xl-16"],
          ["S7", "footer-gap", fmt(S.s7), "space-lg-10"],
          ["S8", "close-inset", fmt(S.s8), "space-3xl-16"],
          ["S9", "title-gap", fmt(S.s9), "space-xl-12"],
          ["S10", "lead-gap", fmt(S.s10), "space-md-8"],
        ],
        title: "Spacing",
      },
      {
        rows: [
          ["W", "panel-w", fmt(size.w), "width-md-448"],
          ["H1", "action-h", fmt(second.box.h), "button-md-height"],
          ["H2", "footer-h", `2·S6+H1 = ${fmt(footerH)}`, "—"],
          ["Z1", "close-size", fmt(Z), "space-6xl-32"],
          ["I1", "close-icon", fmt(I), "space-5xl-24"],
          ["B", "divider", fmt(line(px(getComputedStyle(divider.node).borderTopWidth))), "border-width-default"],
        ],
        title: "Size",
      },
      {
        rows: [
          ["R1", "r-panel", fmt(r), "radius-2xl-12"],
          ["R2", "r-action", fmt(rAction), "control-default"],
          ["R3", "r-close", `Z1÷2 = ${fmt(Z / 2)}`, "radius-full"],
        ],
        title: "Radius",
      },
      ...(shadow.length ? [{ rows: shadowRows(shadow, "elevation-06"), title: "Shadow" }] : []),
      {
        rows: [
          ["V1", "viewport-margin", margin === null ? "[TBD]" : fmt(margin), "space-8xl-48"],
          ["MH", "max-height", "100vh − 2·V1", "—"],
        ],
        title: "Viewport",
      },
    ],
  }

  return {
    keys: [
      ["W · panel-w", fmt(size.w)],
      ["S1 · pad-x", fmt(S.s1)],
      ["S6 · footer-pad-y", fmt(S.s6)],
      ["H2 · footer-h", "2·S6 + H1"],
      ["R1 · r-panel", fmt(r)],
      ["Z1 · close-size", fmt(Z)],
      ["MH · max-height", "100vh − 2·V1"],
    ],
    spec,
  }
}

const modalSubject: Subject = {
  dwg: "BH-MODAL-001",
  id: "modal",
  name: "Modal",
  read: readModal,
  scope: "Architecture only: regions, slots, spacing, radii, layers and where it sits in the viewport.",
  source: "registry/components/modal.tsx",
  specimen: (
    <ModalRoot modal={false} open>
      <ModalSurface size="sm">
        <ModalHeader>
          <ModalTitle>Invite the Banha team</ModalTitle>
          <ModalCloseButton />
        </ModalHeader>
        <ModalBody>
          <ModalDescription>They get access to every project in this workspace. You can change their role at any time.</ModalDescription>
        </ModalBody>
        <ModalDivider />
        <ModalFooter>
          <ModalFooterCheckbox label="Notify by email" />
          <ModalActions>
            <ModalActionButton variant="soft">Cancel</ModalActionButton>
            <ModalActionButton>Send invite</ModalActionButton>
          </ModalActions>
        </ModalFooter>
      </ModalSurface>
    </ModalRoot>
  ),
}

/* -------------------------------------------------------------------- Card */

function readCard(host: HTMLElement): Reading | null {
  const el = find(host, "[data-slot='card']")
  if (!el) return null
  const origin = el.getBoundingClientRect()
  if (origin.width === 0) return null
  const get = (selector: string) => {
    const node = find(el, selector)
    return node ? { box: boxIn(node, origin), node } : null
  }
  const media = get("[data-slot='card-media']")
  const content = get("[data-slot='card-content']")
  const copy = get("[data-slot='card-copy']")
  const title = get("[data-slot='card-title']")
  const subtitle = get("[data-slot='card-subtitle']")
  const more = get("[data-slot='card-more']")
  const moreIcon = get("[data-slot='card-more'] svg")
  const desc = get("[data-slot='card-description']")
  const actionsRow = get("[data-slot='card-actions']")
  const actions = Array.from(el.querySelectorAll<HTMLElement>("[data-slot='card-actions'] [data-slot='button']")).map((node) => ({ box: boxIn(node, origin), node }))
  if (!media || !content || !copy || !title || !subtitle || !more || !moreIcon || !desc || !actionsRow || actions.length < 2) return null

  const size = { h: half(origin.height), w: half(origin.width) }
  const [first, second] = actions
  const r = radiusOf(el, { ...size, x: 0, y: 0 })
  const rAction = radiusOf(second.node, second.box)
  const rMore = radiusOf(more.node, more.box)
  const shadow = parseShadow(getComputedStyle(el).boxShadow)
  const S = {
    s1: half(title.box.x),
    s2: half(actionsRow.box.y - bottom(copy.box)),
    s3: half(desc.box.y - bottom(subtitle.box)),
    s4: half(more.box.x - right(title.box)),
    s5: half(subtitle.box.y - bottom(title.box)),
    s6: half(second.box.x - right(first.box)),
  }

  const controls: Part[] = [
    { box: more.box, kind: "hug", layer: 2, r: rMore },
    { box: first.box, kind: "hug", label: "Action", layer: 2, r: rAction },
    { box: second.box, kind: "hug", label: "Action", layer: 2, r: rAction },
  ]
  const slots: Part[] = [
    { align: "l", box: title.box, kind: "slot", label: "Title slot · flex", layer: 3 },
    { align: "l", box: subtitle.box, kind: "slot", label: "Subtitle slot · flex", layer: 3 },
    { box: moreIcon.box, kind: "cross", layer: 3 },
    { box: desc.box, kind: "slot", label: "Content slot · fill", layer: 3 },
  ]

  // Detail B: the content block on its own, larger, with the stack named link by link.
  const kd = Math.min(0.9, 190 / content.box.h)
  const DX = 650
  const DY = 790
  const frame: Frame = { k: kd, x: (v) => DX + v * kd, y: (v) => DY + (v - content.box.y) * kd }
  // Detail C: the top-left corner, where the media is clipped and the edge line is drawn over it.
  const B = line(px(getComputedStyle(el).outlineWidth))
  const KE = 6
  const EL = r + 16
  const E = (u: number, v: number) => `${140 + u * KE},${312 + v * KE}`
  const corner = (o: number) => `M${E(o, EL)} L${E(o, r)} A${(r - o) * KE} ${(r - o) * KE} 0 0 1 ${E(r, o)} L${E(EL, o)}`
  const edgeDetail = (
    <g data-view="edge">
      <path className="dd-well" d={`${corner(0)} L${E(EL, EL)} Z`} style={{ stroke: "none" }} />
      <path className="dd-obj" d={corner(0)} style={{ fill: "none" }} />
      <path className="dd-thin" d={corner(B)} />
      <path className="dd-thin" d={`M${140 + r * KE - 6},${312 + r * KE} h12 M${140 + r * KE},${312 + r * KE - 6} v12`} />
      <line className="dd-dl" markerEnd="url(#dd-arrow)" x1={140 + r * KE} x2={140 + r * KE - r * KE * Math.SQRT1_2} y1={312 + r * KE} y2={312 + r * KE - r * KE * Math.SQRT1_2} />
      <text className="dd-dt" x={140 + r * KE - 30} y={312 + r * KE - 38}>R1</text>
      <DimV e1={140 + EL * KE} e2={140 + EL * KE} label="B" side="r" x={140 + EL * KE + 18} y1={312} y2={312 + B * KE} />
      <text className="dd-sl" x={140 + (r + 2) * KE} y={312 + (r + 8) * KE}>Media</text>
      <ViewTitle sub={`Scale ${KE}:1 · the edge line sits inside R1, over the media`} title="Detail C · edge" x={140 + (EL * KE) / 2 + 30} y={312 + EL * KE + 34} />
    </g>
  )

  const details = (
    <g data-view="content">
      <line className="dd-ph" x1={frame.x(0)} x2={frame.x(0)} y1={frame.y(content.box.y) - 16} y2={frame.y(size.h) + 4} />
      <line className="dd-ph" x1={frame.x(size.w)} x2={frame.x(size.w)} y1={frame.y(content.box.y) - 16} y2={frame.y(size.h) + 4} />
      <line className="dd-thin" x1={frame.x(0)} x2={frame.x(size.w)} y1={frame.y(size.h)} y2={frame.y(size.h)} />
      {[...controls, ...slots].map((part, i) => <Shape frame={frame} key={i} labels part={part} />)}
      <ChainH
        fallbackExt={title.box.y}
        frame={frame}
        segs={[
          { a: 0, b: title.box.x, label: "S1" },
          { a: title.box.x, b: right(title.box), label: "FLEX", word: true },
          { a: right(title.box), b: more.box.x, label: "S4" },
          { a: more.box.x, b: right(more.box), label: "Z1" },
          { a: right(more.box), b: size.w, label: "S1" },
        ]}
        y={frame.y(content.box.y) - 22}
      />
      <ChainV
        fallbackExt={size.w}
        frame={frame}
        segs={[
          { a: content.box.y, b: title.box.y, label: "S1" },
          { a: title.box.y, b: bottom(title.box), label: "HUG", word: true },
          { a: bottom(title.box), b: subtitle.box.y, label: "S5" },
          { a: subtitle.box.y, b: bottom(subtitle.box), label: "HUG", word: true },
          { a: bottom(subtitle.box), b: desc.box.y, label: "S3" },
          { a: desc.box.y, b: bottom(desc.box), label: "HUG", word: true },
          { a: bottom(desc.box), b: second.box.y, label: "S2" },
          { a: second.box.y, b: bottom(second.box), label: "H2" },
          { a: bottom(second.box), b: size.h, label: "S1" },
        ]}
        side="r"
        x={frame.x(size.w) + 36}
      />
      <ViewTitle sub={`Scale ${Number(kd.toFixed(2))}:1 · the stack, link by link`} title="Detail B · content block" x={frame.x(size.w / 2)} y={frame.y(size.h) + 34} />
    </g>
  )

  const spec: Spec = {
    chains: {
      bottom: [
        { a: 0, b: first.box.x, ext: bottom(first.box), label: "S1" },
        { a: first.box.x, b: right(first.box), ext: bottom(first.box), label: "FILL ÷ 2", word: true },
        { a: right(first.box), b: second.box.x, ext: bottom(first.box), label: "S6" },
        { a: second.box.x, b: right(second.box), ext: bottom(first.box), label: "FILL ÷ 2", word: true },
        { a: right(second.box), b: size.w, ext: bottom(first.box), label: "S1" },
      ],
      left: [
        { a: 0, b: bottom(media.box), label: "H1" },
        { a: content.box.y, b: size.h, label: "HUG", word: true },
      ],
      right: [
        { a: content.box.y, b: copy.box.y, label: "S1" },
        { a: copy.box.y, b: bottom(copy.box), label: "HUG", word: true },
        { a: bottom(copy.box), b: actionsRow.box.y, label: "S2" },
        { a: actionsRow.box.y, b: bottom(actionsRow.box), label: "H2" },
        { a: bottom(actionsRow.box), b: size.h, label: "S1" },
      ],
      top: [],
    },
    details: <>{edgeDetail}{details}</>,
    focus: { x: size.w - 110, y: content.box.y + 44 },
    layers: [
      { sub: "Full bleed · clipped by R1", title: "Media" },
      { sub: "Menu · actions", title: "Controls" },
      { sub: "Title · subtitle · content", title: "Slots" },
    ],
    marks: [
      { n: 1, x: size.w - 16, y: 16 },
      { n: 6, x: 16, y: 16 },
      { n: 2, x: right(title.box) - 10, y: title.box.y + title.box.h / 2 },
      { n: 4, x: right(first.box) - 10, y: first.box.y + first.box.h / 2 },
    ],
    notes: [
      [1, "MEDIA SLOT IS FULL BLEED AND CLIPPED BY R1. ITS HEIGHT H1 IS FIXED."],
      [2, "TITLE AND SUBTITLE FLEX AND WRAP. THE MENU BUTTON NEVER SHRINKS."],
      [3, "CONTENT PADDING S1 IS THE SAME ON ALL FOUR SIDES."],
      [4, "TWO ACTIONS SPLIT THE WIDTH EVENLY. ONE ACTION TAKES ALL OF IT."],
      [5, "W IS A MAXIMUM. THE CARD SHRINKS WITH ITS CONTAINER."],
      [6, "THE EDGE IS A 1 PX INSET OUTLINE. NO SHADOW AT REST."],
      [7, "HEIGHT HUGS THE CONTENT."],
    ],
    overall: { h: `(REF ${fmt(size.h)})`, w: "W", wNote: `W = ${fmt(size.w)} max` },
    parts: [{ box: media.box, kind: "well", label: "Media slot · fill", layer: 1, roundTop: r }, ...controls, ...slots],
    radii: [
      { code: "R1", name: "Card", r },
      { code: "R2", name: "Control", r: rAction },
    ],
    radiiAt: { x: 1150, y: 850 },
    radius: r,
    rads: [{ corner: "bl", label: "R1", r, x: 0, y: size.h }],
    regions: [bottom(media.box)],
    shadow,
    size,
    tables: [
      {
        rows: [
          ["S1", "content-pad", fmt(S.s1), "space-5xl-24"],
          ["S2", "copy-to-actions", fmt(S.s2), "space-5xl-24"],
          ["S3", "copy-gap", fmt(S.s3), "space-md-8"],
          ["S4", "header-gap", fmt(S.s4), "space-3xl-16"],
          ["S5", "title-gap", fmt(S.s5), "space-xxs-2"],
          ["S6", "action-gap", fmt(S.s6), "space-xl-12"],
        ],
        title: "Spacing",
      },
      {
        rows: [
          ["W", "card-w", `${fmt(size.w)} max`, "width-md-448"],
          ["H1", "media-h", fmt(media.box.h), "card-media-height"],
          ["H2", "action-h", fmt(second.box.h), "button-md-height"],
          ["Z1", "menu-size", fmt(more.box.w), "space-6xl-32"],
          ["I1", "menu-icon", fmt(moreIcon.box.w), "space-5xl-24"],
          ["B", "edge", fmt(line(px(getComputedStyle(el).outlineWidth))), "border-width-default"],
        ],
        title: "Size",
      },
      {
        rows: [
          ["R1", "r-card", fmt(r), "radius-3xl-16"],
          ["R2", "r-control", fmt(rAction), "control-default"],
        ],
        title: "Radius",
      },
      ...(shadow.length ? [{ rows: shadowRows(shadow, "—"), title: "Shadow" }] : []),
    ],
  }

  return {
    keys: [
      ["W · card-w", `${fmt(size.w)} max`],
      ["H1 · media-h", fmt(media.box.h)],
      ["S1 · content-pad", fmt(S.s1)],
      ["S2 · copy-to-actions", fmt(S.s2)],
      ["S6 · action-gap", fmt(S.s6)],
      ["R1 · r-card", fmt(r)],
    ],
    spec,
  }
}

const cardSubject: Subject = {
  dwg: "BH-CARD-001",
  id: "card",
  name: "Card",
  read: readCard,
  scope: "Architecture only: media, content stack, actions, spacing and radii. Content is out of scope.",
  source: "registry/components/card.tsx",
  specimen: (
    <Card
      description="Fresh figs from the orchards north of the city, picked this morning and delivered by noon."
      onMoreClick={noop}
      primaryActionLabel="Order"
      secondaryActionLabel="Save"
      showImage
      subtitle="Banha market"
      title="Morning harvest"
    />
  ),
}

export const subjects: Subject[] = [modalSubject, cardSubject, buttonSubject]

export type { Box }
