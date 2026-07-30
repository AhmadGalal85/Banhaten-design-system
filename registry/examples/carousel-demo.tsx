import {
  arabicCarouselMessages,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

export function CarouselDemo() {
  return (
    <div className="grid gap-[var(--bh-space-5xl-24)]">
      <Carousel className="w-full max-w-sm">
        <CarouselSlides />
      </Carousel>
      <Carousel
        className="w-full max-w-sm"
        dir="rtl"
        messages={arabicCarouselMessages}
      >
        <CarouselSlides />
      </Carousel>
    </div>
  )
}

function CarouselSlides() {
  return (
    <>
      <CarouselContent>
        {[1, 2, 3].map((item) => (
          <CarouselItem key={item}>
            <div className="flex aspect-video items-center justify-center rounded-xl bg-[var(--bh-bg-neutral-subtle)] text-lg font-semibold">
              {item}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </>
  )
}
