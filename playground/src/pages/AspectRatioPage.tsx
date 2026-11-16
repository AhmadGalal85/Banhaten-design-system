/// <reference types="vite/client" />

import { ImageIcon } from "lucide-react"

import { AspectRatio } from "@/components/ui/aspect-ratio"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const artAssetUrls = import.meta.glob("../assets/images/*.jpg", {
  eager: true,
  import: "default",
  query: "?url",
}) as Record<string, string>

const artImageUrl = artAssetUrls["../assets/images/art-01.jpg"] || ""

const ratios: { id: string; label: string; value: number }[] = [
  { id: "ultrawide", label: "21:9", value: 21 / 9 },
  { id: "wide", label: "16:9", value: 16 / 9 },
  { id: "classic", label: "4:3", value: 4 / 3 },
  { id: "square", label: "1:1", value: 1 },
  { id: "portrait", label: "3:4", value: 3 / 4 },
]

const baseCode = `import { AspectRatio } from "@/components/ui/aspect-ratio"

export function AspectRatioBase() {
  return (
    <div className="w-full max-w-xl">
      <AspectRatio ratio={16 / 9}>
        <div className="flex size-full items-center justify-center text-[var(--bh-content-subtle)]">
          16:9
        </div>
      </AspectRatio>
    </div>
  )
}`

const ratiosCode = `const ratios = [
  { id: "ultrawide", label: "21:9", value: 21 / 9 },
  { id: "wide", label: "16:9", value: 16 / 9 },
  { id: "classic", label: "4:3", value: 4 / 3 },
  { id: "square", label: "1:1", value: 1 },
  { id: "portrait", label: "3:4", value: 3 / 4 },
]

<div className="grid w-full gap-4 sm:grid-cols-2 xl:grid-cols-3">
  {ratios.map((ratio) => (
    <AspectRatio key={ratio.id} ratio={ratio.value}>
      <div className="flex size-full items-center justify-center text-[var(--bh-content-subtle)]">
        {ratio.label}
      </div>
    </AspectRatio>
  ))}
</div>`

const mediaCode = `<div className="grid w-full gap-4 sm:grid-cols-2">
  <AspectRatio ratio={16 / 9}>
    <img
      alt="Banha University art show painting, cropped to 16:9"
      className="size-full object-cover"
      src={artImageUrl}
    />
  </AspectRatio>
  <AspectRatio ratio={1}>
    <img
      alt="The same painting, cropped to a square"
      className="size-full object-cover"
      src={artImageUrl}
    />
  </AspectRatio>
</div>`

const placeholderCode = `<div className="grid w-full gap-4 sm:grid-cols-2">
  <AspectRatio ratio={16 / 9} />
  <AspectRatio ratio={16 / 9}>
    <div className="flex size-full flex-col items-center justify-center gap-[var(--bh-space-md-8)] text-[var(--bh-content-subtle)]">
      <ImageIcon aria-hidden="true" className="size-6" />
      <span className="text-sm">No preview yet</span>
    </div>
  </AspectRatio>
</div>`

const overlayCode = `<div className="w-full max-w-xl">
  <AspectRatio ratio={16 / 9}>
    <img
      alt="Painting of an old stone city at dusk"
      className="size-full object-cover"
      src={artImageUrl}
    />
    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-[var(--bh-space-3xl-16)] bg-[var(--bh-bg-backdrop)] p-[var(--bh-space-3xl-16)] text-[var(--bh-content-inverse)]">
      <span className="text-sm font-semibold">Banha University art show</span>
      <span className="text-xs">Nov 26, 2026</span>
    </div>
  </AspectRatio>
</div>`

const gridCode = `<div className="grid w-full gap-4 sm:grid-cols-3">
  {["Postcard", "A3 print", "Framed print"].map((title) => (
    <article
      key={title}
      className="min-w-0 overflow-hidden rounded-md border border-border bg-background"
    >
      <AspectRatio ratio={4 / 3}>
        <img
          alt={\`\${title} preview\`}
          className="size-full object-cover"
          src={artImageUrl}
        />
      </AspectRatio>
      <div className="p-3 text-sm font-medium">{title}</div>
    </article>
  ))}
</div>`

const rtlCode = `<div dir="rtl" className="grid w-full gap-4 sm:grid-cols-2">
  <AspectRatio ratio={16 / 9}>
    <img
      alt="لوحة من معرض جامعة بنها بنسبة ١٦:٩"
      className="size-full object-cover"
      src={artImageUrl}
    />
  </AspectRatio>
  <AspectRatio ratio={16 / 9}>
    <div className="flex size-full items-center justify-center text-[var(--bh-content-subtle)]">
      معاينة اللوحة
    </div>
  </AspectRatio>
</div>`

export function AspectRatioPage() {
  return (
    <ComponentDocPage
      componentId="aspect-ratio"
      title="Aspect Ratio"
      description="Radix Aspect Ratio wrapper for media, previews, and fixed-format product surfaces: named ratios, cropped imagery, empty placeholders, overlaid captions, responsive card grids, and direction-independent geometry."
      base={{
        children: (
          <div className="w-full max-w-xl">
            <AspectRatio ratio={16 / 9}>
              <div className="flex size-full items-center justify-center text-[var(--bh-content-subtle)]">
                16:9
              </div>
            </AspectRatio>
          </div>
        ),
        code: baseCode,
        description:
          "A 16:9 slot with the component's own radius and neutral surface, and no media inside it. Every alternative below varies one axis of this component.",
      }}
      alternatives={aspectRatioAlternatives}
    />
  )
}

const aspectRatioAlternatives: DocAlternative[] = [
  {
    id: "ratios",
    title: "Ratios",
    description:
      "`ratio` takes any number, so the same slot covers ultrawide banners, standard video, classic photography, square avatars, and portrait posters.",
    code: ratiosCode,
    children: (
      <div className="grid w-full gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {ratios.map((ratio) => (
          <AspectRatio key={ratio.id} ratio={ratio.value}>
            <div className="flex size-full items-center justify-center text-[var(--bh-content-subtle)]">
              {ratio.label}
            </div>
          </AspectRatio>
        ))}
      </div>
    ),
  },
  {
    id: "media",
    title: "Cropped media",
    description:
      "The wrapper clips its children, so one source image fills a wide slot and a square slot without letterboxing or layout shift while it loads.",
    code: mediaCode,
    children: (
      <div className="grid w-full gap-4 sm:grid-cols-2">
        <AspectRatio ratio={16 / 9}>
          <img
            alt="Banha University art show painting, cropped to 16:9"
            className="size-full object-cover"
            src={artImageUrl}
          />
        </AspectRatio>
        <AspectRatio ratio={1}>
          <img
            alt="The same painting, cropped to a square"
            className="size-full object-cover"
            src={artImageUrl}
          />
        </AspectRatio>
      </div>
    ),
  },
  {
    id: "placeholder",
    title: "Empty and placeholder states",
    description:
      "With no children the slot is already a tokenized neutral surface, which makes it the reserved space for media that has not loaded or does not exist.",
    code: placeholderCode,
    children: (
      <div className="grid w-full gap-4 sm:grid-cols-2">
        <AspectRatio ratio={16 / 9} />
        <AspectRatio ratio={16 / 9}>
          <div className="flex size-full flex-col items-center justify-center gap-[var(--bh-space-md-8)] text-[var(--bh-content-subtle)]">
            <ImageIcon aria-hidden="true" className="size-6" />
            <span className="text-sm">No preview yet</span>
          </div>
        </AspectRatio>
      </div>
    ),
  },
  {
    id: "overlay",
    title: "Overlaid caption",
    description:
      "Because the slot is a positioned box, a caption can be pinned to the media edge without measuring the image.",
    code: overlayCode,
    children: (
      <div className="w-full max-w-xl">
        <AspectRatio ratio={16 / 9}>
          <img
            alt="Painting of an old stone city at dusk"
            className="size-full object-cover"
            src={artImageUrl}
          />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-[var(--bh-space-3xl-16)] bg-[var(--bh-bg-backdrop)] p-[var(--bh-space-3xl-16)] text-[var(--bh-content-inverse)]">
            <span className="text-sm font-semibold">Banha University art show</span>
            <span className="text-xs">Nov 26, 2026</span>
          </div>
        </AspectRatio>
      </div>
    ),
  },
  {
    id: "grid",
    title: "In a responsive grid",
    description:
      "One shared ratio keeps every card in a responsive grid the same height as the columns reflow.",
    code: gridCode,
    children: (
      <div className="grid w-full gap-4 sm:grid-cols-3">
        {["Postcard", "A3 print", "Framed print"].map((title) => (
          <article
            key={title}
            className="min-w-0 overflow-hidden rounded-md border border-border bg-background"
          >
            <AspectRatio ratio={4 / 3}>
              <img
                alt={`${title} preview`}
                className="size-full object-cover"
                src={artImageUrl}
              />
            </AspectRatio>
            <div className="p-3 text-sm font-medium">{title}</div>
          </article>
        ))}
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Aspect Ratio controls geometry only: under `dir=\"rtl\"` the slot keeps its exact proportions while the Arabic content inside it mirrors normally.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="grid w-full gap-4 sm:grid-cols-2">
        <AspectRatio ratio={16 / 9}>
          <img
            alt="لوحة من معرض جامعة بنها بنسبة ١٦:٩"
            className="size-full object-cover"
            src={artImageUrl}
          />
        </AspectRatio>
        <AspectRatio ratio={16 / 9}>
          <div className="flex size-full items-center justify-center text-[var(--bh-content-subtle)]">
            معاينة اللوحة
          </div>
        </AspectRatio>
      </div>
    ),
  },
]
