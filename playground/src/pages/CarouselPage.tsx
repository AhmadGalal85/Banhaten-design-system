import * as React from "react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { Button } from "@/components/ui/button"
import {
  arabicCarouselMessages,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"

const baseCode = `import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

export function CarouselBase() {
  return (
    <div className="px-12">
      <Carousel className="w-full max-w-sm">
        <CarouselContent>
          {[1, 2, 3].map((slide) => (
            <CarouselItem key={slide}>
              <div className="flex aspect-video items-center justify-center rounded-xl bg-[var(--bh-bg-neutral-subtle)] text-lg font-semibold">
                {slide}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  )
}`

const multipleCode = `<div className="px-12">
  <Carousel className="w-full max-w-md" opts={{ align: "start" }}>
    <CarouselContent>
      {[1, 2, 3, 4, 5].map((slide) => (
        <CarouselItem key={slide} className="basis-1/2 lg:basis-1/3">
          <div className="flex aspect-square items-center justify-center rounded-xl bg-[var(--bh-bg-neutral-subtle)] text-lg font-semibold">
            {slide}
          </div>
        </CarouselItem>
      ))}
    </CarouselContent>
    <CarouselPrevious />
    <CarouselNext />
  </Carousel>
</div>`

const verticalCode = `<div className="py-12">
  <Carousel className="w-full max-w-xs" orientation="vertical">
    <CarouselContent className="h-56">
      {[1, 2, 3].map((slide) => (
        <CarouselItem key={slide}>
          <div className="flex h-full items-center justify-center rounded-xl bg-[var(--bh-bg-neutral-subtle)] text-lg font-semibold">
            {slide}
          </div>
        </CarouselItem>
      ))}
    </CarouselContent>
    <CarouselPrevious />
    <CarouselNext />
  </Carousel>
</div>`

const optionsCode = `<div className="px-12">
  <Carousel
    className="w-full max-w-md"
    opts={{ align: "start", loop: true, startIndex: 1 }}
  >
    <CarouselContent>
      {[1, 2, 3, 4].map((slide) => (
        <CarouselItem key={slide} className="basis-1/2">
          <div className="flex aspect-video items-center justify-center rounded-xl bg-[var(--bh-bg-neutral-subtle)] text-lg font-semibold">
            {slide}
          </div>
        </CarouselItem>
      ))}
    </CarouselContent>
    <CarouselPrevious />
    <CarouselNext />
  </Carousel>
</div>`

const apiCode = `import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"

export function CarouselApiExample() {
  const [api, setApi] = React.useState<CarouselApi>()
  const [count, setCount] = React.useState(0)
  const [current, setCurrent] = React.useState(0)

  React.useEffect(() => {
    if (!api) return

    const sync = () => {
      setCount(api.scrollSnapList().length)
      setCurrent(api.selectedScrollSnap())
    }

    sync()
    api.on("reInit", sync)
    api.on("select", sync)

    return () => {
      api.off("reInit", sync)
      api.off("select", sync)
    }
  }, [api])

  return (
    <div className="grid gap-4">
      <div className="px-12">
        <Carousel className="w-full max-w-sm" setApi={setApi}>
          <CarouselContent>
            {[1, 2, 3].map((slide) => (
              <CarouselItem key={slide}>
                <div className="flex aspect-video items-center justify-center rounded-xl bg-[var(--bh-bg-neutral-subtle)] text-lg font-semibold">
                  {slide}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
      <div className="flex items-center justify-center gap-2">
        {Array.from({ length: count }).map((_, index) => (
          <Button
            key={index}
            aria-current={index === current}
            aria-label={"Go to slide " + (index + 1)}
            onClick={() => api?.scrollTo(index)}
            size="icon-xs"
            type="button"
            variant={index === current ? "default" : "outline"}
          >
            {index + 1}
          </Button>
        ))}
      </div>
    </div>
  )
}`

const messagesCode = `<div className="px-12">
  <Carousel
    className="w-full max-w-sm"
    messages={{ nextSlide: "Next photo", previousSlide: "Previous photo" }}
  >
    <CarouselContent>
      {["Banha station", "Tell Atrib", "Nile corniche"].map((slide) => (
        <CarouselItem key={slide}>
          <div className="flex aspect-video items-center justify-center rounded-xl bg-[var(--bh-bg-neutral-subtle)] text-lg font-semibold">
            {slide}
          </div>
        </CarouselItem>
      ))}
    </CarouselContent>
    <CarouselPrevious />
    <CarouselNext />
  </Carousel>
</div>`

const rtlCode = `import { arabicCarouselMessages } from "@/components/ui/carousel"

<div className="px-12" dir="rtl">
  <Carousel
    className="w-full max-w-sm"
    dir="rtl"
    messages={arabicCarouselMessages}
  >
    <CarouselContent>
      {["محطة بنها", "تل أتريب", "كورنيش النيل"].map((slide) => (
        <CarouselItem key={slide}>
          <div className="flex aspect-video items-center justify-center rounded-xl bg-[var(--bh-bg-neutral-subtle)] text-lg font-semibold">
            {slide}
          </div>
        </CarouselItem>
      ))}
    </CarouselContent>
    <CarouselPrevious />
    <CarouselNext />
  </Carousel>
</div>`

export function CarouselPage() {
  return (
    <ComponentDocPage
      componentId="carousel"
      title="Carousel"
      description="Embla-backed carousel: horizontal and vertical orientation, multi-slide viewports, Embla options and API access, localized control labels, and RTL-safe directional controls."
      base={{
        children: (
          <div className="px-12">
            <Carousel className="w-full max-w-sm">
              <CarouselContent>
                {[1, 2, 3].map((slide) => (
                  <CarouselItem key={slide}>
                    <div className="flex aspect-video items-center justify-center rounded-xl bg-[var(--bh-bg-neutral-subtle)] text-lg font-semibold">
                      {slide}
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        ),
        code: baseCode,
        description:
          "One slide per viewport with the default previous and next controls. The controls sit outside the viewport, so the carousel needs inline room around it — here a padded wrapper supplies it.",
      }}
      alternatives={carouselAlternatives}
    />
  )
}

const carouselAlternatives: DocAlternative[] = [
  {
    id: "multiple",
    title: "Multiple slides per view",
    description:
      "`basis` utilities on CarouselItem set how many slides share the viewport; the gutter between slides stays on the --bh-space-3xl-16 token.",
    code: multipleCode,
    children: (
      <div className="px-12">
        <Carousel className="w-full max-w-md" opts={{ align: "start" }}>
          <CarouselContent>
            {[1, 2, 3, 4, 5].map((slide) => (
              <CarouselItem key={slide} className="basis-1/2 lg:basis-1/3">
                <div className="flex aspect-square items-center justify-center rounded-xl bg-[var(--bh-bg-neutral-subtle)] text-lg font-semibold">
                  {slide}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    ),
  },
  {
    id: "vertical",
    title: "Vertical orientation",
    description:
      "`orientation=\"vertical\"` switches the Embla axis, stacks the items, and rotates the controls above and below the viewport.",
    code: verticalCode,
    children: (
      <div className="py-12">
        <Carousel className="w-full max-w-xs" orientation="vertical">
          <CarouselContent className="h-56">
            {[1, 2, 3].map((slide) => (
              <CarouselItem key={slide}>
                <div className="flex h-full items-center justify-center rounded-xl bg-[var(--bh-bg-neutral-subtle)] text-lg font-semibold">
                  {slide}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    ),
  },
  {
    id: "options",
    title: "Embla options",
    description:
      "`opts` is forwarded straight to Embla — here alignment, looping, and a non-zero start index, which is why both controls are enabled from the first paint.",
    code: optionsCode,
    children: (
      <div className="px-12">
        <Carousel
          className="w-full max-w-md"
          opts={{ align: "start", loop: true, startIndex: 1 }}
        >
          <CarouselContent>
            {[1, 2, 3, 4].map((slide) => (
              <CarouselItem key={slide} className="basis-1/2">
                <div className="flex aspect-video items-center justify-center rounded-xl bg-[var(--bh-bg-neutral-subtle)] text-lg font-semibold">
                  {slide}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    ),
  },
  {
    id: "api",
    title: "Embla API",
    description:
      "`setApi` hands back the Embla instance so external controls can read the snap list and scroll to a slide.",
    code: apiCode,
    children: <CarouselApiExample />,
  },
  {
    id: "messages",
    title: "Localized control labels",
    description:
      "Direction never selects language: pass `messages` (or a direct aria-label) to name the previous and next controls for your copy deck.",
    code: messagesCode,
    children: (
      <div className="px-12">
        <Carousel
          className="w-full max-w-sm"
          messages={{ nextSlide: "Next photo", previousSlide: "Previous photo" }}
        >
          <CarouselContent>
            {["Banha station", "Tell Atrib", "Nile corniche"].map((slide) => (
              <CarouselItem key={slide}>
                <div className="flex aspect-video items-center justify-center rounded-xl bg-[var(--bh-bg-neutral-subtle)] text-lg font-semibold">
                  {slide}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic content with `dir=\"rtl\"`: Embla scrolls right to left, the controls swap sides, the arrow icons flip, and `arabicCarouselMessages` localizes their labels.",
    code: rtlCode,
    children: (
      <div className="px-12" dir="rtl">
        <Carousel
          className="w-full max-w-sm"
          dir="rtl"
          messages={arabicCarouselMessages}
        >
          <CarouselContent>
            {["محطة بنها", "تل أتريب", "كورنيش النيل"].map(
              (slide) => (
                <CarouselItem key={slide}>
                  <div className="flex aspect-video items-center justify-center rounded-xl bg-[var(--bh-bg-neutral-subtle)] text-lg font-semibold">
                    {slide}
                  </div>
                </CarouselItem>
              )
            )}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    ),
  },
]

function CarouselApiExample() {
  const [api, setApi] = React.useState<CarouselApi>()
  const [count, setCount] = React.useState(0)
  const [current, setCurrent] = React.useState(0)

  React.useEffect(() => {
    if (!api) return

    const sync = () => {
      setCount(api.scrollSnapList().length)
      setCurrent(api.selectedScrollSnap())
    }

    sync()
    api.on("reInit", sync)
    api.on("select", sync)

    return () => {
      api.off("reInit", sync)
      api.off("select", sync)
    }
  }, [api])

  return (
    <div className="grid gap-4">
      <div className="px-12">
        <Carousel className="w-full max-w-sm" setApi={setApi}>
          <CarouselContent>
            {[1, 2, 3].map((slide) => (
              <CarouselItem key={slide}>
                <div className="flex aspect-video items-center justify-center rounded-xl bg-[var(--bh-bg-neutral-subtle)] text-lg font-semibold">
                  {slide}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
      <div className="flex items-center justify-center gap-2">
        {Array.from({ length: count }).map((_, index) => (
          <Button
            key={index}
            aria-current={index === current}
            aria-label={"Go to slide " + (index + 1)}
            onClick={() => api?.scrollTo(index)}
            size="icon-xs"
            type="button"
            variant={index === current ? "default" : "outline"}
          >
            {index + 1}
          </Button>
        ))}
      </div>
    </div>
  )
}
