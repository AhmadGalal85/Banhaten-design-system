import type { CSSProperties } from "react"

import type { Cut } from "./brand-lettering"

export type Swatch = { name: string; hex: string; ink: string; share: number; use: string }

export type Direction = {
  id: Cut
  name: string
  nameArabic: string
  /** The brand line, broken where the poster breaks it. */
  line: readonly string[]
  lineArabic: readonly string[]
  source: string
  story: string
  idea: string
  feels: string
  strength: string
  risk: string
  surface: string
  colors: readonly Swatch[]
  mark: { title: string; states: readonly string[] }
  voice: {
    summary: string
    saved: string
    savedArabic: string
    empty: { title: string; description: string }
    error: { title: string; description: string }
    release: string
    action: string
    pitch: string
  }
  /** Colors the page takes on: the paper, its ink and the loud band. */
  page: { paper: string; ink: string; band: string; onBand: string; deep: string; onDeep: string }
  /** The library's own tokens, so its components wear the direction without being changed. */
  tokens: CSSProperties
}

const tokens = (brand: string, hover: string, pressed: string, on: string, strong: string, subtle: string) => ({
  "--bh-interactive-brand-default": brand,
  "--bh-interactive-brand-hover": hover,
  "--bh-interactive-brand-pressed": pressed,
  "--bh-content-on-brand": on,
  "--bh-bg-brand-default": brand,
  "--bh-bg-brand-subtle": subtle,
  "--bh-content-brand-default": strong,
  "--bh-content-brand-strong": strong,
  "--bh-border-brand-strong": strong,
  "--bh-border-focus": strong,
}) as CSSProperties

export const directions: readonly Direction[] = [
  {
    id: "skyline",
    name: "Skyline",
    nameArabic: "أفق",
    line: ["Start with", "one block."],
    lineArabic: ["ابدأ بطوبة"],
    source: "The name",
    story:
      "Say it out loud and you hear two places: Banha and Manhattan. A small Delta city with very big plans. It is a joke, and it is also what a design system does. Every skyline starts with one block.",
    idea:
      "From above, our mark is a city plan: eight buildings around a square. Tilt the camera and it rises. The roofs are our own components, so every one we ship adds a building.",
    feels: "Confident, funny, busy",
    strength: "The product is inside the picture. New components mean new buildings, so there is always something to show.",
    risk: "“Building blocks” is a common way to talk about design systems. It has to stay this specific and this playful.",
    surface: "The city. Move over it and the buildings rise to meet you.",
    colors: [
      { name: "Brick", hex: "#F2592F", ink: "#2B1150", share: 5, use: "Backgrounds and posters" },
      { name: "Night", hex: "#2B1150", ink: "#FFFFFF", share: 4, use: "Text, streets, buttons" },
      { name: "Nile", hex: "#1F43F0", ink: "#FFFFFF", share: 2, use: "Water, links, anything on" },
      { name: "Dusk", hex: "#FFC2B4", ink: "#2B1150", share: 2, use: "Quiet fills" },
      { name: "Sand", hex: "#FFEBD6", ink: "#2B1150", share: 3, use: "Paper" },
    ],
    mark: { title: "The mark is a city plan", states: ["From above", "It tilts", "It rises", "The city arrives"] },
    voice: {
      summary: "A proud local showing you around. Deadpan about the size of the place, serious about the work.",
      saved: "Saved. One floor up.",
      savedArabic: "اتحفظ. دور كمان.",
      empty: { title: "An empty lot", description: "Every project starts like this. Add your first one." },
      error: { title: "Road closed", description: "We couldn’t save your changes. Wait a minute, then try again." },
      release: "0.15 is open. Mind the wet paint.",
      action: "Lay the first block",
      pitch: "Components for products in Arabic and English. Big city parts from a small city.",
    },
    page: { paper: "#FFF6EC", ink: "#2B1150", band: "#F2592F", onBand: "#2B1150", deep: "#2B1150", onDeep: "#FFEBD6" },
    tokens: tokens("#2B1150", "#3D1A6B", "#1D0A38", "#FFFFFF", "#2B1150", "#FFEBD6"),
  },
  {
    id: "honey",
    name: "Honey",
    nameArabic: "عسل",
    line: ["Sweet work."],
    lineArabic: ["شغل عسل"],
    source: "The city",
    story:
      "Egyptians call the city Banha el-Asal, Banha of honey. Asal is also what you say about anything lovely, so شغل عسل means two things at once: honey work, and sweet work.",
    idea:
      "Honey is made the way a design system is: many small cells, the same shape, filled slowly by a lot of hands. In our mark the eight tiles are the comb, and the star fills up.",
    feels: "Warm, slow, generous",
    strength: "One word carries it in both languages, and the color is hard to forget.",
    risk: "It says a lot about how we work and little about what we make. The product has to be next to it.",
    surface: "Poured honey. It moves slowly, and your pointer drags through it like a spoon.",
    colors: [
      { name: "Honey", hex: "#FFB300", ink: "#2A1203", share: 6, use: "Backgrounds and buttons" },
      { name: "Molasses", hex: "#2A1203", ink: "#FFF3D6", share: 3, use: "Text and dark pages" },
      { name: "Amber", hex: "#E87F00", ink: "#2A1203", share: 2, use: "Depth and pressed states" },
      { name: "Cream", hex: "#FFF3D6", ink: "#2A1203", share: 4, use: "Paper" },
      { name: "Clover", hex: "#1E6B45", ink: "#FFFFFF", share: 1, use: "Success, and a rest from gold" },
    ],
    mark: { title: "The star fills up", states: ["Empty", "Loading", "Nearly", "Done"] },
    voice: {
      summary: "A generous host. Never in a hurry, never says “successfully”.",
      saved: "Saved. Sweet.",
      savedArabic: "اتحفظ. عسل.",
      empty: { title: "Nothing here yet", description: "Good things take a minute. Add your first project." },
      error: { title: "That didn’t stick", description: "We couldn’t save your changes. Wait a minute, then try again." },
      release: "0.15 is ready. We let it settle first.",
      action: "Have a taste",
      pitch: "Components for products in Arabic and English. Made slowly, in Banha.",
    },
    page: { paper: "#FFF9EA", ink: "#2A1203", band: "#FFB300", onBand: "#2A1203", deep: "#2A1203", onDeep: "#FFF3D6" },
    tokens: tokens("#FFB300", "#F5A600", "#E89800", "#2A1203", "#8A4300", "#FFF3D6"),
  },
  {
    id: "dot",
    name: "Dot",
    nameArabic: "نقطة",
    line: ["Full stop.", "New line."],
    lineArabic: ["نقطة ومن", "أول السطر"],
    source: "The mark",
    story:
      "Look at our mark again. The four diamonds are the calligrapher’s dot, the unit Arabic letters are measured with. The four squares are pixels, the unit screens are measured with. Between them is a star that nobody drew.",
    idea:
      "Turn a dot an eighth of the way round and it is a pixel. That is the whole identity: one shape, two traditions, always turning into each other.",
    feels: "Exact, quiet, clever",
    strength: "It explains the mark we already have and the thing we do best: both directions, one system.",
    risk: "It needs a sentence of explanation, and it is the closest to how we look today.",
    surface: "Dots turn into pixels and back, and always come to rest as the mark. Hover to turn them yourself.",
    colors: [
      { name: "Nile", hex: "#1B3FFF", ink: "#FFFFFF", share: 6, use: "Backgrounds and buttons" },
      { name: "Ink", hex: "#0B0C17", ink: "#FFFFFF", share: 3, use: "Text" },
      { name: "Paper", hex: "#F3F4FB", ink: "#0B0C17", share: 4, use: "Pages" },
      { name: "Sky", hex: "#B8C9FF", ink: "#0B0C17", share: 2, use: "Quiet fills" },
      { name: "Red ink", hex: "#FF5433", ink: "#0B0C17", share: 1, use: "One dot at a time" },
    ],
    mark: { title: "Two units, one star", states: ["Dots", "Pixels", "Both", "The star"] },
    voice: {
      summary: "Short sentences. Says it once. The full stop does a lot of the work.",
      saved: "Saved. Full stop.",
      savedArabic: "اتحفظ. نقطة.",
      empty: { title: "A blank page", description: "The best kind. Add your first project." },
      error: { title: "Off by one", description: "We couldn’t save your changes. Wait a minute, then try again." },
      release: "0.15. New line.",
      action: "Start here",
      pitch: "Components for products in Arabic and English. One system, measured both ways.",
    },
    page: { paper: "#F3F4FB", ink: "#0B0C17", band: "#1B3FFF", onBand: "#FFFFFF", deep: "#0B0C17", onDeep: "#FFFFFF" },
    tokens: tokens("#1B3FFF", "#1433DB", "#0E27B0", "#FFFFFF", "#1B3FFF", "#E4E9FF"),
  },
]

export const recommended: Cut = "skyline"

export const directionById = (id: string) => directions.find((direction) => direction.id === id)
