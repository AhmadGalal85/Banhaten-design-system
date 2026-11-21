import { act, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import {
  arabicCarouselMessages,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"

const slides = (
  <>
    <CarouselContent>
      <CarouselItem>Revenue</CarouselItem>
      <CarouselItem>Activation</CarouselItem>
      <CarouselItem>Retention</CarouselItem>
    </CarouselContent>
    <CarouselPrevious />
    <CarouselNext />
  </>
)

// Renders through `mount`, hands it a setApi callback, and resolves with the
// Embla API once the carousel has initialised.
async function withApi(mount: (setApi: (api: CarouselApi) => void) => void) {
  let api: CarouselApi
  mount((next) => {
    api = next
  })
  await waitFor(() => expect(api).toBeDefined())
  return api!
}

describe("Carousel", () => {
  it("names every slide with its position and a slide role description", async () => {
    await withApi((setApi) => render(<Carousel setApi={setApi}>{slides}</Carousel>))

    const groups = screen.getAllByRole("group")
    expect(groups).toHaveLength(3)
    for (const slide of groups) expect(slide).toHaveAttribute("aria-roledescription", "slide")
    await waitFor(() => expect(screen.getByRole("group", { name: "2 of 3" })).toHaveTextContent("Activation"))
  })

  it("localizes slide names and keeps a direct aria-label", async () => {
    render(
      <Carousel messages={arabicCarouselMessages}>
        <CarouselContent>
          <CarouselItem>أ</CarouselItem>
          <CarouselItem aria-label="Custom name">ب</CarouselItem>
        </CarouselContent>
      </Carousel>
    )

    await waitFor(() => expect(screen.getByRole("group", { name: "1 من 2" })).toHaveTextContent("أ"))
    expect(screen.getByRole("group", { name: "Custom name" })).toHaveAttribute("aria-roledescription", "شريحة")
  })

  it("moves with the arrow keys from inside the carousel", async () => {
    const api = await withApi((setApi) => render(<Carousel setApi={setApi}>{slides}</Carousel>))
    const next = vi.spyOn(api!, "scrollNext")
    const prev = vi.spyOn(api!, "scrollPrev")
    const nextButton = screen.getByRole("button", { name: "Next slide" })

    fireEvent.keyDown(nextButton, { key: "ArrowRight" })
    fireEvent.keyDown(nextButton, { key: "ArrowLeft" })

    expect(next).toHaveBeenCalledTimes(1)
    expect(prev).toHaveBeenCalledTimes(1)
  })

  it("flips the arrow keys in right to left", async () => {
    const api = await withApi((setApi) =>
      render(<Carousel dir="rtl" setApi={setApi}>{slides}</Carousel>)
    )
    const next = vi.spyOn(api!, "scrollNext")
    const prev = vi.spyOn(api!, "scrollPrev")
    const slide = screen.getAllByRole("group")[0]

    fireEvent.keyDown(slide, { key: "ArrowLeft" })
    expect(next).toHaveBeenCalledTimes(1)
    fireEvent.keyDown(slide, { key: "ArrowRight" })
    expect(prev).toHaveBeenCalledTimes(1)
  })

  it("uses the up and down keys when vertical", async () => {
    const api = await withApi((setApi) =>
      render(<Carousel orientation="vertical" setApi={setApi}>{slides}</Carousel>)
    )
    const next = vi.spyOn(api!, "scrollNext")
    const prev = vi.spyOn(api!, "scrollPrev")
    const slide = screen.getAllByRole("group")[0]

    fireEvent.keyDown(slide, { key: "ArrowRight" })
    expect(next).not.toHaveBeenCalled()
    fireEvent.keyDown(slide, { key: "ArrowDown" })
    fireEvent.keyDown(slide, { key: "ArrowUp" })
    expect(next).toHaveBeenCalledTimes(1)
    expect(prev).toHaveBeenCalledTimes(1)
  })

  it("leaves arrow keys alone inside text fields", async () => {
    const api = await withApi((setApi) =>
      render(
        <Carousel setApi={setApi}>
          {slides}
          <input aria-label="Search slides" />
        </Carousel>
      )
    )
    const next = vi.spyOn(api!, "scrollNext")

    fireEvent.keyDown(screen.getByRole("textbox", { name: "Search slides" }), { key: "ArrowRight" })
    expect(next).not.toHaveBeenCalled()
  })

  it("announces the new position after a move, but not while autoplaying", async () => {
    const api = await withApi((setApi) => render(<Carousel setApi={setApi}>{slides}</Carousel>))
    const announcer = document.querySelector('[data-slot="carousel-announcer"]')
    expect(announcer).toHaveAttribute("aria-live", "polite")
    expect(announcer).toBeEmptyDOMElement()

    vi.spyOn(api!, "scrollSnapList").mockReturnValue([0, 0.5, 1])
    vi.spyOn(api!, "selectedScrollSnap").mockReturnValue(1)
    act(() => api!.emit("select"))
    expect(announcer).toHaveTextContent("2 of 3")

    vi.spyOn(api!, "plugins").mockReturnValue({ autoplay: { isPlaying: () => true } } as never)
    vi.spyOn(api!, "selectedScrollSnap").mockReturnValue(2)
    act(() => api!.emit("select"))
    expect(announcer).toHaveTextContent("2 of 3")
  })
})
