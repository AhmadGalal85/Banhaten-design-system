import { ImageIcon } from "lucide-react"

import { AspectRatio } from "@/components/ui/aspect-ratio"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const natureImage = new URL("../assets/images/nature-01.jpg", import.meta.url).href
const artImage = new URL("../assets/images/art-01.jpg", import.meta.url).href

const ratioImages = {
  "21:9": new URL("../assets/images/nature-02.jpg", import.meta.url).href,
  "16:9": new URL("../assets/images/nature-03.jpg", import.meta.url).href,
  "4:3": new URL("../assets/images/nature-04.jpg", import.meta.url).href,
  "1:1": new URL("../assets/images/nature-05.jpg", import.meta.url).href,
  "3:4": new URL("../assets/images/nature-06.jpg", import.meta.url).href,
}

const prints = [
  { title: "Postcard", src: new URL("../assets/images/art-02.jpg", import.meta.url).href },
  { title: "A3 print", src: new URL("../assets/images/art-03.jpg", import.meta.url).href },
  { title: "Framed print", src: new URL("../assets/images/art-04.jpg", import.meta.url).href },
]

const ratios = [
  { label: "21:9", value: 21 / 9 },
  { label: "16:9", value: 16 / 9 },
  { label: "4:3", value: 4 / 3 },
  { label: "1:1", value: 1 },
  { label: "3:4", value: 3 / 4 },
] as const

const baseCode = `import { AspectRatio } from "@/components/ui/aspect-ratio"

const natureImage = new URL("../assets/images/nature-01.jpg", import.meta.url).href

export function AspectRatioBase() {
  return (
    <div className="w-full max-w-xl">
      <AspectRatio ratio={16 / 9}>
        <img
          alt="Landscape photo"
          className="size-full object-cover"
          src={natureImage}
        />
      </AspectRatio>
    </div>
  )
}`

export function AspectRatioPage() {
  return (
    <ComponentDocPage
      componentId="aspect-ratio"
      title="Aspect Ratio"
      description="Keeps images, video and previews at a fixed width-to-height ratio."
      base={{
        children: (
          <div className="w-full max-w-xl">
            <AspectRatio ratio={16 / 9}>
              <img
                alt="Landscape photo"
                className="size-full object-cover"
                src={natureImage}
              />
            </AspectRatio>
          </div>
        ),
        code: baseCode,
      }}
      alternatives={aspectRatioAlternatives}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const aspectRatioAlternatives: DocAlternative[] = [
  {
    id: "ratios",
    title: "Ratios",
    code: `const ratioImages = {
  "21:9": new URL("../assets/images/nature-02.jpg", import.meta.url).href,
  "16:9": new URL("../assets/images/nature-03.jpg", import.meta.url).href,
  "4:3": new URL("../assets/images/nature-04.jpg", import.meta.url).href,
  "1:1": new URL("../assets/images/nature-05.jpg", import.meta.url).href,
  "3:4": new URL("../assets/images/nature-06.jpg", import.meta.url).href,
}

const ratios = [
  { label: "21:9", value: 21 / 9 },
  { label: "16:9", value: 16 / 9 },
  { label: "4:3", value: 4 / 3 },
  { label: "1:1", value: 1 },
  { label: "3:4", value: 3 / 4 },
] as const

return (
  <div className="grid w-full gap-4 sm:grid-cols-2 xl:grid-cols-3">
    {ratios.map((ratio) => (
      <div key={ratio.label} className="grid content-start gap-2">
        <AspectRatio ratio={ratio.value}>
          <img
            alt={\`Landscape photo at \${ratio.label}\`}
            className="size-full object-cover"
            src={ratioImages[ratio.label]}
          />
        </AspectRatio>
        <p className="text-sm text-[var(--bh-content-subtle)]">{ratio.label}</p>
      </div>
    ))}
  </div>
)`,
    children: (
      <div className="grid w-full gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {ratios.map((ratio) => (
          <div key={ratio.label} className="grid content-start gap-2">
            <AspectRatio ratio={ratio.value}>
              <img
                alt={`Landscape photo at ${ratio.label}`}
                className="size-full object-cover"
                src={ratioImages[ratio.label]}
              />
            </AspectRatio>
            <p className="text-sm text-[var(--bh-content-subtle)]">{ratio.label}</p>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "media",
    title: "Cropped image",
    code: `const artImage = new URL("../assets/images/art-01.jpg", import.meta.url).href

<div className="w-full max-w-60">
  <AspectRatio ratio={1}>
    <img
      alt="Painting from a student art show, cropped to a square"
      className="size-full object-cover"
      src={artImage}
    />
  </AspectRatio>
</div>`,
    children: (
      <div className="w-full max-w-60">
        <AspectRatio ratio={1}>
          <img
            alt="Painting from a student art show, cropped to a square"
            className="size-full object-cover"
            src={artImage}
          />
        </AspectRatio>
      </div>
    ),
  },
  {
    id: "placeholder",
    title: "Empty state",
    code: `import { ImageIcon } from "lucide-react"

<div className="w-full max-w-xl">
  <AspectRatio ratio={16 / 9}>
    <div className="flex size-full flex-col items-center justify-center gap-[var(--bh-space-md-8)] text-[var(--bh-content-subtle)]">
      <ImageIcon aria-hidden="true" className="size-6" />
      <span className="text-sm">No cover photo yet</span>
    </div>
  </AspectRatio>
</div>`,
    children: (
      <div className="w-full max-w-xl">
        <AspectRatio ratio={16 / 9}>
          <div className="flex size-full flex-col items-center justify-center gap-[var(--bh-space-md-8)] text-[var(--bh-content-subtle)]">
            <ImageIcon aria-hidden="true" className="size-6" />
            <span className="text-sm">No cover photo yet</span>
          </div>
        </AspectRatio>
      </div>
    ),
  },
  {
    id: "overlay",
    title: "With caption",
    code: `const artImage = new URL("../assets/images/art-01.jpg", import.meta.url).href

<div className="w-full max-w-xl">
  <AspectRatio ratio={16 / 9}>
    <img
      alt="Painting from the art show"
      className="size-full object-cover"
      src={artImage}
    />
    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-[var(--bh-space-3xl-16)] bg-[var(--bh-bg-backdrop)] p-[var(--bh-space-3xl-16)] text-[var(--bh-content-inverse)]">
      <span className="text-sm font-semibold">Banha art show</span>
      <span className="text-xs">26 November</span>
    </div>
  </AspectRatio>
</div>`,
    children: (
      <div className="w-full max-w-xl">
        <AspectRatio ratio={16 / 9}>
          <img
            alt="Painting from the art show"
            className="size-full object-cover"
            src={artImage}
          />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-[var(--bh-space-3xl-16)] bg-[var(--bh-bg-backdrop)] p-[var(--bh-space-3xl-16)] text-[var(--bh-content-inverse)]">
            <span className="text-sm font-semibold">Banha art show</span>
            <span className="text-xs">26 November</span>
          </div>
        </AspectRatio>
      </div>
    ),
  },
  {
    id: "grid",
    title: "In a grid",
    code: `const prints = [
  { title: "Postcard", src: new URL("../assets/images/art-02.jpg", import.meta.url).href },
  { title: "A3 print", src: new URL("../assets/images/art-03.jpg", import.meta.url).href },
  { title: "Framed print", src: new URL("../assets/images/art-04.jpg", import.meta.url).href },
]

return (
  <div className="grid w-full gap-4 sm:grid-cols-3">
    {prints.map((print) => (
      <div key={print.title} className="grid min-w-0 content-start gap-2">
        <AspectRatio ratio={4 / 3}>
          <img
            alt={\`\${print.title} preview\`}
            className="size-full object-cover"
            src={print.src}
          />
        </AspectRatio>
        <p className="text-sm text-[var(--bh-content-subtle)]">{print.title}</p>
      </div>
    ))}
  </div>
)`,
    children: (
      <div className="grid w-full gap-4 sm:grid-cols-3">
        {prints.map((print) => (
          <div key={print.title} className="grid min-w-0 content-start gap-2">
            <AspectRatio ratio={4 / 3}>
              <img
                alt={`${print.title} preview`}
                className="size-full object-cover"
                src={print.src}
              />
            </AspectRatio>
            <p className="text-sm text-[var(--bh-content-subtle)]">{print.title}</p>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `const artImage = new URL("../assets/images/art-01.jpg", import.meta.url).href

<div dir="rtl" className="w-full max-w-xl">
  <AspectRatio ratio={16 / 9}>
    <img
      alt="لوحة من المعرض الفني"
      className="size-full object-cover"
      src={artImage}
    />
    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-[var(--bh-space-3xl-16)] bg-[var(--bh-bg-backdrop)] p-[var(--bh-space-3xl-16)] text-[var(--bh-content-inverse)]">
      <span className="text-sm font-semibold">معرض بنها الفني</span>
      <span className="text-xs">26 نوفمبر</span>
    </div>
  </AspectRatio>
</div>`,
    children: (
      <div dir="rtl" className="w-full max-w-xl">
        <AspectRatio ratio={16 / 9}>
          <img
            alt="لوحة من المعرض الفني"
            className="size-full object-cover"
            src={artImage}
          />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-[var(--bh-space-3xl-16)] bg-[var(--bh-bg-backdrop)] p-[var(--bh-space-3xl-16)] text-[var(--bh-content-inverse)]">
            <span className="text-sm font-semibold">معرض بنها الفني</span>
            <span className="text-xs">26 نوفمبر</span>
          </div>
        </AspectRatio>
      </div>
    ),
  },
]
