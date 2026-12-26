import type { Facts, StepId } from "./ground-up-model"

export type Choice = "typeface" | "height" | "corner" | "color"
export type Names = { typeface: string; arabic: string; brand: string; brands: number; screens: number }

export type Step = {
  id: StepId
  /** The brick in the tower: a short name and what was decided. */
  brick: string
  value: string
  title: string
  body: string
  /** The earlier decisions this one is made from. Their bricks light up. */
  uses: StepId[]
  /** Small numbers that add up to the new one. */
  sum?: { parts: [value: number, from: string][]; total: [value: number, name: string] }
  /** Design tokens behind the numbers. */
  tokens?: string[]
  /** What the reader can change here. */
  choices?: Choice[]
}

const n = (value: number) => String(Math.round(value * 10) / 10)

/** The story, told with the numbers measured on the stage. */
export function stepsFor(f: Facts, names: Names): Step[] {
  const space = (size: number) => f.spaces.find(item => item.size === size)?.name ?? ""
  const pill = f.radius > 0 && f.radius >= f.height / 2
  const style = f.text === 14 ? "body-sm" : "body-xs"

  const corner = pill
    ? `Every control gets fully round ends. Larger surfaces keep a gentler corner, so a card later on takes ${n(f.cardRadius)}.`
    : f.radius
      ? `Every control gets the same corner, ${n(f.radius)}, whatever its height. Larger surfaces take a larger one, so a card later on gets ${n(f.cardRadius)}.`
      : "Every control stays square, and so does every surface it sits on."

  return [
    {
      id: "word", brick: "Word", value: "Book", uses: [],
      title: "It starts with a word",
      body: "A button is a word with some room around it. A card is a few of those with more room. Scroll to build the whole system in that order, one decision at a time.",
    },
    {
      id: "typeface", brick: "Typeface", value: names.typeface, uses: ["word"], choices: ["typeface"],
      title: "Choose a typeface",
      body: `Every measurement that follows starts from the letters, so they come first. ${names.typeface} sets the English and ${names.arabic} sets the Arabic.`,
      tokens: ["font-family"],
    },
    {
      id: "size", brick: "Text size", value: n(f.text), uses: ["typeface"],
      title: "Choose the sizes",
      body: `${f.sizes.length} sizes cover all body text, from ${n(f.sizes[0])} to ${n(f.sizes[f.sizes.length - 1])}. This button takes ${n(f.text)}, fields take ${n(f.fieldText)} and longer reading takes ${n(f.readingText)}.`,
      tokens: [`text-${style}-medium-font-size`],
    },
    {
      id: "line", brick: "Line", value: n(f.line), uses: ["size"],
      title: "Give the line its height",
      body: `The capitals are ${n(f.cap)} tall and the line is ${n(f.line)}. The rest is split above and below them, so a word sits in the middle of its line.`,
      sum: { parts: [[f.above, "above"], [f.cap, "capitals"], [f.below, "below"]], total: [f.line, "line"] },
      tokens: [`text-${style}-medium-line-height`],
    },
    {
      id: "space", brick: "Space", value: `${n(f.spaces[0].size)}, ${n(f.spaces[1].size)}, ${n(f.spaces[2].size)}…`, uses: ["line"],
      title: "Make a ruler",
      body: "Every distance comes from one list of spaces. It climbs by 2 up to 16, then by 4, then by 8 and more. Small parts need fine steps and large ones don’t.",
      tokens: [f.spaces[0].name, "…", f.spaces[f.spaces.length - 1].name],
    },
    {
      id: "height", brick: "Height", value: n(f.height), uses: ["line", "space"], choices: ["height"],
      title: "Add room above and below",
      body: `Take ${n(f.padY)} from the ruler and place it on both sides of the line. That makes ${n(f.height)}, and every control of this size will share it.`,
      sum: { parts: [[f.padY, "space"], [f.line, "line"], [f.padY, "space"]], total: [f.height, "height"] },
      tokens: [space(f.padY)],
    },
    {
      id: "sides", brick: "Sides", value: n(f.padX), uses: ["line", "space", "height"],
      title: "Add room at the sides",
      body: pill
        ? `The line already leaves about ${n(f.below)} above and below the letters, so ${n(f.padY)} looks like ${n(f.padY + f.below)}. The sides take ${n(f.padX)}: enough to match, plus a little more for the round ends.`
        : `The line already leaves about ${n(f.below)} above and below the letters, so ${n(f.padY)} looks like ${n(f.padY + f.below)}. The sides take ${n(f.padX)}, and the room looks the same all round.`,
      tokens: [space(f.padX)],
    },
    {
      id: "icon", brick: "Icon", value: n(f.icon), uses: ["line", "space"],
      title: "Fit an icon",
      body: `The icon is ${n(f.icon)}, the same as the line, so the button doesn’t get any taller. It sits ${n(f.iconInset)} from the edge, which is what it already has above and below.`,
      sum: { parts: [[f.padY, "space"], [f.icon, "icon"], [f.padY, "space"]], total: [f.height, "height"] },
      tokens: ["icon-size-default", space(f.iconInset)],
    },
    {
      id: "corner", brick: "Corner", value: pill ? "Round" : n(f.radius), uses: ["height"], choices: ["corner"],
      title: f.radius ? "Round the corners" : "Keep the corners square",
      body: corner,
      tokens: ["control-default"],
    },
    {
      id: "color", brick: "Color", value: names.brand, uses: [], choices: ["color"],
      title: "Add color last",
      body: `The button already works without it. Color has one job here: to point at the main action. Any of the ${names.brands} brands can do it.`,
      tokens: ["interactive-brand-default", "content-on-brand"],
    },
    {
      id: "focus", brick: "Focus", value: n(f.ring), uses: ["corner", "color"],
      title: "Show where you are",
      body: `Reach the button with a keyboard and a ring ${n(f.ring)} wide appears around it. The ring sits outside the box, so nothing moves.`,
      tokens: ["focus-ring-width"],
    },
    {
      id: "controls", brick: "Controls", value: n(f.height), uses: ["height", "sides", "corner"],
      title: "Use the height again",
      body: `A select, a stepper and an icon button take the same ${n(f.height)} and the same corner. Put any of them in one row and they line up.`,
    },
    {
      id: "field", brick: "Field", value: n(f.fieldGap), uses: ["size", "space", "controls"],
      title: "Give each one a name",
      body: `A label sits ${n(f.fieldGap)} above its field, and the next field starts ${n(f.groupGap)} further down. Things that belong together stay closer together.`,
      tokens: [space(f.fieldGap), space(f.groupGap)],
    },
    {
      id: "card", brick: "Card", value: n(f.cardPad), uses: ["space", "corner", "field"],
      title: "Put them on a card",
      body: `The card adds ${n(f.cardPad)} on every side. That is more than any space inside a control, so the group reads as one thing.`,
      tokens: [space(f.cardPad), "radius-3xl-16"],
    },
    {
      id: "page", brick: "Page", value: `${f.columns} columns`, uses: ["space", "card"],
      title: "Lay out the page",
      body: `${f.columns} columns with ${n(f.gutter)} between them and ${n(f.margin)} at the edges. The workshop takes eight and the booking card takes four.`,
      tokens: ["layout-gutter-expanded", "layout-margin-expanded"],
    },
    {
      id: "system", brick: "System", value: `${names.screens} screens`,
      uses: ["typeface", "corner", "color"], choices: ["typeface", "corner", "color"],
      title: "Then do it again",
      body: `Banhaten has ${names.screens} example screens, and they all stand on the same decisions. Change one here and every screen follows.`,
    },
  ]
}
