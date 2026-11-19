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

const nature01 = new URL("../assets/images/nature-01.jpg", import.meta.url).href
const nature02 = new URL("../assets/images/nature-02.jpg", import.meta.url).href
const nature03 = new URL("../assets/images/nature-03.jpg", import.meta.url).href
const nature04 = new URL("../assets/images/nature-04.jpg", import.meta.url).href
const nature05 = new URL("../assets/images/nature-05.jpg", import.meta.url).href

const photos = [
  { alt: "Soft light", src: nature01 },
  { alt: "Pink bloom", src: nature02 },
  { alt: "After the rain", src: nature03 },
  { alt: "Blossom on a branch", src: nature04 },
  { alt: "Hibiscus flowers", src: nature05 },
]

const arabicPhotos = [
  { alt: "ضوء ناعم", src: nature01 },
  { alt: "زهرة وردية", src: nature02 },
  { alt: "بعد المطر", src: nature03 },
]

const photosCode = (count: number) => `const photos = [
${[
  `  { alt: "Soft light", src: "/assets/images/nature-01.jpg" },`,
  `  { alt: "Pink bloom", src: "/assets/images/nature-02.jpg" },`,
  `  { alt: "After the rain", src: "/assets/images/nature-03.jpg" },`,
  `  { alt: "Blossom on a branch", src: "/assets/images/nature-04.jpg" },`,
  `  { alt: "Hibiscus flowers", src: "/assets/images/nature-05.jpg" },`,
]
  .slice(0, count)
  .join("\n")}
]`

const slideClassName =
  "aspect-video w-full rounded-[var(--bh-radius-2xl-12)] object-cover"

const baseCode = `import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

${photosCode(3)}

export function CarouselBase() {
  return (
    <div className="px-12">
      <Carousel className="w-full max-w-sm">
        <CarouselContent>
          {photos.map((photo) => (
            <CarouselItem key={photo.src}>
              <img
                alt={photo.alt}
                className="${slideClassName}"
                src={photo.src}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  )
}`

const multipleCode = `${photosCode(5)}

<div className="px-12">
  <Carousel className="w-full max-w-md" opts={{ align: "start" }}>
    <CarouselContent>
      {photos.map((photo) => (
        <CarouselItem key={photo.src} className="basis-1/2 lg:basis-1/3">
          <img
            alt={photo.alt}
            className="aspect-square w-full rounded-[var(--bh-radius-2xl-12)] object-cover"
            src={photo.src}
          />
        </CarouselItem>
      ))}
    </CarouselContent>
    <CarouselPrevious />
    <CarouselNext />
  </Carousel>
</div>`

const verticalCode = `${photosCode(3)}

<div className="py-12">
  <Carousel className="w-full max-w-xs" orientation="vertical">
    <CarouselContent className="h-56">
      {photos.map((photo) => (
        <CarouselItem key={photo.src}>
          <img
            alt={photo.alt}
            className="h-full w-full rounded-[var(--bh-radius-2xl-12)] object-cover"
            src={photo.src}
          />
        </CarouselItem>
      ))}
    </CarouselContent>
    <CarouselPrevious />
    <CarouselNext />
  </Carousel>
</div>`

const loopCode = `${photosCode(3)}

<div className="px-12">
  <Carousel className="w-full max-w-sm" opts={{ loop: true }}>
    <CarouselContent>
      {photos.map((photo) => (
        <CarouselItem key={photo.src}>
          <img
            alt={photo.alt}
            className="${slideClassName}"
            src={photo.src}
          />
        </CarouselItem>
      ))}
    </CarouselContent>
    <CarouselPrevious />
    <CarouselNext />
  </Carousel>
</div>`

const startIndexCode = `${photosCode(3)}

<div className="px-12">
  <Carousel className="w-full max-w-sm" opts={{ startIndex: 1 }}>
    <CarouselContent>
      {photos.map((photo) => (
        <CarouselItem key={photo.src}>
          <img
            alt={photo.alt}
            className="${slideClassName}"
            src={photo.src}
          />
        </CarouselItem>
      ))}
    </CarouselContent>
    <CarouselPrevious />
    <CarouselNext />
  </Carousel>
</div>`

const apiCode = `${photosCode(3)}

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
          {photos.map((photo) => (
            <CarouselItem key={photo.src}>
              <img
                alt={photo.alt}
                className="${slideClassName}"
                src={photo.src}
              />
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
          size="icon-sm"
          type="button"
          variant={index === current ? "default" : "outline"}
        >
          {index + 1}
        </Button>
      ))}
    </div>
  </div>
)`

const messagesCode = `${photosCode(3)}

<div className="px-12">
  <Carousel
    className="w-full max-w-sm"
    messages={{ nextSlide: "Next photo", previousSlide: "Previous photo" }}
  >
    <CarouselContent>
      {photos.map((photo) => (
        <CarouselItem key={photo.src}>
          <img
            alt={photo.alt}
            className="${slideClassName}"
            src={photo.src}
          />
        </CarouselItem>
      ))}
    </CarouselContent>
    <CarouselPrevious />
    <CarouselNext />
  </Carousel>
</div>`

const rtlCode = `import { arabicCarouselMessages } from "@/components/ui/carousel"

const photos = [
  { alt: "ضوء ناعم", src: "/assets/images/nature-01.jpg" },
  { alt: "زهرة وردية", src: "/assets/images/nature-02.jpg" },
  { alt: "بعد المطر", src: "/assets/images/nature-03.jpg" },
]

<div className="px-12" dir="rtl">
  <Carousel
    className="w-full max-w-sm"
    dir="rtl"
    messages={arabicCarouselMessages}
  >
    <CarouselContent>
      {photos.map((photo) => (
        <CarouselItem key={photo.src}>
          <img
            alt={photo.alt}
            className="${slideClassName}"
            src={photo.src}
          />
        </CarouselItem>
      ))}
    </CarouselContent>
    <CarouselPrevious />
    <CarouselNext />
  </Carousel>
</div>`

function PhotoSlides({
  className = "",
  count = 3,
  imageClassName = slideClassName,
  items = photos,
}: {
  className?: string
  count?: number
  imageClassName?: string
  items?: typeof photos
}) {
  return (
    <CarouselContent>
      {items.slice(0, count).map((photo) => (
        <CarouselItem key={photo.src} className={className || undefined}>
          <img alt={photo.alt} className={imageClassName} src={photo.src} />
        </CarouselItem>
      ))}
    </CarouselContent>
  )
}

export function CarouselPage() {
  return (
    <ComponentDocPage
      componentId="carousel"
      title="Carousel"
      description="Shows a set of slides one at a time, with controls to move between them."
      base={{
        children: (
          <div className="px-12">
            <Carousel className="w-full max-w-sm">
              <PhotoSlides />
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
    title: "Multiple slides",
    code: multipleCode,
    children: (
      <div className="px-12">
        <Carousel className="w-full max-w-md" opts={{ align: "start" }}>
          <PhotoSlides
            className="basis-1/2 lg:basis-1/3"
            count={5}
            imageClassName="aspect-square w-full rounded-[var(--bh-radius-2xl-12)] object-cover"
          />
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    ),
  },
  {
    id: "vertical",
    title: "Vertical",
    code: verticalCode,
    children: (
      <div className="py-12">
        <Carousel className="w-full max-w-xs" orientation="vertical">
          <CarouselContent className="h-56">
            {photos.slice(0, 3).map((photo) => (
              <CarouselItem key={photo.src}>
                <img
                  alt={photo.alt}
                  className="h-full w-full rounded-[var(--bh-radius-2xl-12)] object-cover"
                  src={photo.src}
                />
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
    id: "loop",
    title: "Loop",
    code: loopCode,
    children: (
      <div className="px-12">
        <Carousel className="w-full max-w-sm" opts={{ loop: true }}>
          <PhotoSlides />
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    ),
  },
  {
    id: "start-index",
    title: "Start index",
    code: startIndexCode,
    children: (
      <div className="px-12">
        <Carousel className="w-full max-w-sm" opts={{ startIndex: 1 }}>
          <PhotoSlides />
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    ),
  },
  {
    id: "api",
    title: "With API",
    code: apiCode,
    children: <CarouselApiExample />,
  },
  {
    id: "messages",
    title: "Custom control labels",
    code: messagesCode,
    children: (
      <div className="px-12">
        <Carousel
          className="w-full max-w-sm"
          messages={{ nextSlide: "Next photo", previousSlide: "Previous photo" }}
        >
          <PhotoSlides />
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <div className="px-12" dir="rtl">
        <Carousel
          className="w-full max-w-sm"
          dir="rtl"
          messages={arabicCarouselMessages}
        >
          <PhotoSlides items={arabicPhotos} />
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
          <PhotoSlides />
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
            size="icon-sm"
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
