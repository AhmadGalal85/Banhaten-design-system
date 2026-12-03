import { Image as ImageIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { AspectRatio } from "@/components/ui/aspect-ratio"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const natureImage = new URL("../assets/images/nature-01.jpg", import.meta.url).href
const artImage = new URL("../assets/images/art-01.jpg", import.meta.url).href
const posterImage = new URL("../assets/images/nature-08.jpg", import.meta.url).href
const clipVideo = new URL("../assets/video/nature-clip.webm", import.meta.url).href
const clipCaptions = new URL("../assets/video/nature-clip.en.vtt", import.meta.url).href

const ratioImages = {
  "21:9": new URL("../assets/images/nature-02.jpg", import.meta.url).href,
  "16:9": new URL("../assets/images/nature-03.jpg", import.meta.url).href,
  "4:3": new URL("../assets/images/nature-04.jpg", import.meta.url).href,
  "1:1": new URL("../assets/images/nature-05.jpg", import.meta.url).href,
  "3:4": new URL("../assets/images/nature-06.jpg", import.meta.url).href,
  "9:16": new URL("../assets/images/nature-07.jpg", import.meta.url).href,
}

const prints = [
  { title: "Postcard", src: new URL("../assets/images/art-02.jpg", import.meta.url).href },
  { title: "A3 print", src: new URL("../assets/images/art-03.jpg", import.meta.url).href },
  { title: "Framed print", src: new URL("../assets/images/art-04.jpg", import.meta.url).href },
]

const uploads = [
  {
    title: "Opening night",
    meta: "24 photos · 12 MB",
    src: new URL("../assets/images/art-05.jpg", import.meta.url).href,
  },
  {
    title: "Workshop day",
    meta: "9 photos · 4 MB",
    src: new URL("../assets/images/art-06.jpg", import.meta.url).href,
  },
  {
    title: "Garden walk",
    meta: "31 photos · 18 MB",
    src: new URL("../assets/images/nature-09.jpg", import.meta.url).href,
  },
]

const ratios = [
  { label: "21:9", value: 21 / 9 },
  { label: "16:9", value: 16 / 9 },
  { label: "4:3", value: 4 / 3 },
  { label: "1:1", value: 1 },
  { label: "3:4", value: 3 / 4 },
  { label: "9:16", value: 9 / 16 },
] as const

const baseCode = `import { AspectRatio } from "@/components/ui/aspect-ratio"

const natureImage = new URL("../assets/images/nature-01.jpg", import.meta.url).href

export function AspectRatioBase() {
  return (
    <div className="w-full max-w-xl">
      <AspectRatio ratio={16 / 9}>
        <img alt="Landscape photo" src={natureImage} />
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
              <img alt="Landscape photo" src={natureImage} />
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
  "9:16": new URL("../assets/images/nature-07.jpg", import.meta.url).href,
}

const ratios = [
  { label: "21:9", value: 21 / 9 },
  { label: "16:9", value: 16 / 9 },
  { label: "4:3", value: 4 / 3 },
  { label: "1:1", value: 1 },
  { label: "3:4", value: 3 / 4 },
  { label: "9:16", value: 9 / 16 },
] as const

return (
  <div className="grid w-full items-end gap-4 sm:grid-cols-2 xl:grid-cols-3">
    {ratios.map((ratio) => (
      <div key={ratio.label} className="grid content-start gap-2">
        <AspectRatio ratio={ratio.value}>
          <img alt={\`Landscape photo at \${ratio.label}\`} src={ratioImages[ratio.label]} />
        </AspectRatio>
        <p className="text-sm text-[var(--bh-content-subtle)]">{ratio.label}</p>
      </div>
    ))}
  </div>
)`,
    children: (
      <div className="grid w-full items-end gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {ratios.map((ratio) => (
          <div key={ratio.label} className="grid content-start gap-2">
            <AspectRatio ratio={ratio.value}>
              <img alt={`Landscape photo at ${ratio.label}`} src={ratioImages[ratio.label]} />
            </AspectRatio>
            <p className="text-sm text-[var(--bh-content-subtle)]">{ratio.label}</p>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "responsive",
    title: "Responsive ratio",
    code: `const natureImage = new URL("../assets/images/nature-01.jpg", import.meta.url).href

// Square on phones, 4:3 from 640px, 16:9 from 768px.
<div className="w-full max-w-xl">
  <AspectRatio ratio={{ base: 1, sm: 4 / 3, md: 16 / 9 }}>
    <img alt="Landscape photo" src={natureImage} />
  </AspectRatio>
</div>`,
    children: (
      <div className="w-full max-w-xl">
        <AspectRatio ratio={{ base: 1, sm: 4 / 3, md: 16 / 9 }}>
          <img alt="Landscape photo" src={natureImage} />
        </AspectRatio>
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
      src={artImage}
    />
  </AspectRatio>
</div>`,
    children: (
      <div className="w-full max-w-60">
        <AspectRatio ratio={1}>
          <img
            alt="Painting from a student art show, cropped to a square"
            src={artImage}
          />
        </AspectRatio>
      </div>
    ),
  },
  {
    id: "contain",
    title: "Whole image",
    code: `const artImage = new URL("../assets/images/art-01.jpg", import.meta.url).href

<div className="w-full max-w-xl">
  <AspectRatio ratio={16 / 9}>
    <img
      alt="Painting from a student art show, shown in full"
      className="object-contain"
      src={artImage}
    />
  </AspectRatio>
</div>`,
    children: (
      <div className="w-full max-w-xl">
        <AspectRatio ratio={16 / 9}>
          <img
            alt="Painting from a student art show, shown in full"
            className="object-contain"
            src={artImage}
          />
        </AspectRatio>
      </div>
    ),
  },
  {
    id: "video",
    title: "Video",
    code: `const posterImage = new URL("../assets/images/nature-08.jpg", import.meta.url).href
const clipVideo = new URL("../assets/video/nature-clip.webm", import.meta.url).href
const clipCaptions = new URL("../assets/video/nature-clip.en.vtt", import.meta.url).href

<div className="w-full max-w-xl">
  <AspectRatio ratio={16 / 9}>
    <video
      aria-label="Close-up of a flower"
      controls
      playsInline
      poster={posterImage}
      preload="none"
    >
      <source src={clipVideo} type="video/webm" />
      <track default kind="captions" label="English" src={clipCaptions} srcLang="en" />
    </video>
  </AspectRatio>
</div>`,
    children: (
      <div className="w-full max-w-xl">
        <AspectRatio ratio={16 / 9}>
          <video
            aria-label="Close-up of a flower"
            controls
            playsInline
            poster={posterImage}
            preload="none"
          >
            <source src={clipVideo} type="video/webm" />
            <track default kind="captions" label="English" src={clipCaptions} srcLang="en" />
          </video>
        </AspectRatio>
      </div>
    ),
  },
  {
    id: "row",
    title: "In a row",
    code: `const uploads = [
  { title: "Opening night", meta: "24 photos · 12 MB", src: new URL("../assets/images/art-05.jpg", import.meta.url).href },
  { title: "Workshop day", meta: "9 photos · 4 MB", src: new URL("../assets/images/art-06.jpg", import.meta.url).href },
  { title: "Garden walk", meta: "31 photos · 18 MB", src: new URL("../assets/images/nature-09.jpg", import.meta.url).href },
]

// A width class on the box sizes it; shrink-0 keeps it from being squeezed.
return (
  <ul className="grid w-full max-w-md gap-3">
    {uploads.map((upload) => (
      <li key={upload.title} className="flex items-center gap-3">
        <AspectRatio className="w-24 shrink-0" ratio={4 / 3}>
          <img alt="" src={upload.src} />
        </AspectRatio>
        <div className="grid min-w-0 gap-0.5">
          <span className="truncate text-sm font-semibold text-[var(--bh-content-default)]">
            {upload.title}
          </span>
          <span className="text-xs text-[var(--bh-content-subtle)]">{upload.meta}</span>
        </div>
      </li>
    ))}
  </ul>
)`,
    children: (
      <ul className="grid w-full max-w-md gap-3">
        {uploads.map((upload) => (
          <li key={upload.title} className="flex items-center gap-3">
            <AspectRatio className="w-24 shrink-0" ratio={4 / 3}>
              <img alt="" src={upload.src} />
            </AspectRatio>
            <div className="grid min-w-0 gap-0.5">
              <span className="truncate text-sm font-semibold text-[var(--bh-content-default)]">
                {upload.title}
              </span>
              <span className="text-xs text-[var(--bh-content-subtle)]">{upload.meta}</span>
            </div>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: "placeholder",
    title: "Empty state",
    code: `import { Image as ImageIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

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
    <img alt="Painting from the art show" src={artImage} />
    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-[var(--bh-space-3xl-16)] bg-[var(--bh-bg-backdrop)] p-[var(--bh-space-3xl-16)] text-[var(--bh-content-inverse)]">
      <span className="text-sm font-semibold">Banha art show</span>
      <span className="text-xs">26 November</span>
    </div>
  </AspectRatio>
</div>`,
    children: (
      <div className="w-full max-w-xl">
        <AspectRatio ratio={16 / 9}>
          <img alt="Painting from the art show" src={artImage} />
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
          <img alt={\`\${print.title} preview\`} src={print.src} />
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
              <img alt={`${print.title} preview`} src={print.src} />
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
    <img alt="لوحة من المعرض الفني" src={artImage} />
    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-[var(--bh-space-3xl-16)] bg-[var(--bh-bg-backdrop)] p-[var(--bh-space-3xl-16)] text-[var(--bh-content-inverse)]">
      <span className="text-sm font-semibold">معرض بنها الفني</span>
      <span className="text-xs">26 نوفمبر</span>
    </div>
  </AspectRatio>
</div>`,
    children: (
      <div dir="rtl" className="w-full max-w-xl">
        <AspectRatio ratio={16 / 9}>
          <img alt="لوحة من المعرض الفني" src={artImage} />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-[var(--bh-space-3xl-16)] bg-[var(--bh-bg-backdrop)] p-[var(--bh-space-3xl-16)] text-[var(--bh-content-inverse)]">
            <span className="text-sm font-semibold">معرض بنها الفني</span>
            <span className="text-xs">26 نوفمبر</span>
          </div>
        </AspectRatio>
      </div>
    ),
  },
]
