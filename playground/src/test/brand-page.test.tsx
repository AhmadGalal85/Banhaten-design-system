import { render, screen, within } from "@testing-library/react"
import { beforeEach, expect, it, vi } from "vitest"

import BrandPage from "../../showcase/BrandPage"
import { directions, recommended } from "../../showcase/brand-directions"
import { cuts, setText, type Cut } from "../../showcase/brand-lettering"

// There is no canvas here, so the surfaces keep their plain color.
beforeEach(() => { vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null) })

const luminance = (hex: string) => [1, 3, 5].reduce((sum, at, i) => {
  const value = parseInt(hex.slice(at, at + 2), 16) / 255
  return sum + [0.2126, 0.7152, 0.0722][i] * (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
}, 0)
const contrast = (a: string, b: string) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

it("sets every line and name in every cut, without a missing letter", () => {
  const words = ["BANHATEN", "بنهـاتن", "0.15", ...directions.flatMap(({ name, line, lineArabic }) => [name, ...line, ...lineArabic])]
  for (const cut of Object.keys(cuts) as Cut[]) {
    for (const word of words) {
      const { strokes, box } = setText(word, { cut })
      expect(strokes, `${word} in ${cut}`).toMatch(/^M/)
      expect(strokes + JSON.stringify(box), `${word} in ${cut}`).not.toMatch(/NaN|undefined|null/)
      expect(box.w).toBeGreaterThan(0)
    }
  }
})

it("keeps English growing up and Arabic growing sideways", () => {
  const plain = setText("BANHATEN", { cut: "skyline" }).box, tall = setText("BANHATEN", { cut: "skyline", rise: () => 2 }).box
  expect(tall.h).toBeGreaterThan(plain.h)
  expect(tall.w).toBeCloseTo(plain.w)
  const short = setText("بنهـاتن", { cut: "skyline", kashida: 1 }).box, long = setText("بنهـاتن", { cut: "skyline", kashida: 5 }).box
  expect(long.w).toBeGreaterThan(short.w)
  expect(long.h).toBeCloseTo(short.h)
})

it("only pairs colors that can be read", () => {
  for (const { name, colors, page, tokens } of directions) {
    for (const { hex, ink, name: color } of colors) expect(contrast(hex, ink), `${name}: ${color}`).toBeGreaterThanOrEqual(4.5)
    const button = tokens as Record<string, string>
    for (const [a, b] of [
      [page.paper, page.ink], [page.band, page.onBand], [page.deep, page.onDeep],
      [button["--bh-interactive-brand-default"], button["--bh-content-on-brand"]],
      [button["--bh-interactive-brand-pressed"], button["--bh-content-on-brand"]],
    ]) expect(contrast(a, b), `${name}: ${a} on ${b}`).toBeGreaterThanOrEqual(4.5)
  }
})

it("shows the three directions and recommends one", () => {
  render(<BrandPage />)
  expect(screen.getByRole("heading", { level: 1, name: "Brand directions" })).toBeTruthy()
  expect(screen.getByRole("link", { name: "Back to Showcase" }).getAttribute("href")).toBe("#showcase-all")
  for (const { id, name } of directions) {
    const card = screen.getByRole("heading", { level: 3, name }).closest("article")!
    expect(within(card).getAllByRole("link").every((link) => link.getAttribute("href") === `#brand/${id}`)).toBe(true)
    expect(Boolean(within(card).queryByText("Recommended"))).toBe(id === recommended)
  }
})

it.each(directions.map(({ id }) => id))("opens %s with its line in both languages and a way to the next one", (id) => {
  const at = directions.findIndex((direction) => direction.id === id)
  render(<BrandPage hash={`#brand/${id}`} />)
  for (const line of [...directions[at].line.map((each) => each.toUpperCase()), ...directions[at].lineArabic]) {
    expect(screen.getAllByRole("img", { name: line }).length).toBeGreaterThan(0)
  }
  expect(screen.getByRole("button", { name: "Save changes" })).toBeTruthy()
  expect(screen.getByRole("link", { name: /Next direction/ }).getAttribute("href")).toBe(`#brand/${directions[(at + 1) % 3].id}`)
})
