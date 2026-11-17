import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import {
  Skeleton,
  SkeletonAvatar,
  SkeletonButton,
  SkeletonCard,
  SkeletonForm,
  SkeletonInput,
  SkeletonList,
  SkeletonTable,
  SkeletonText,
} from "@/components/ui/skeleton"

const skeletonSizes = ["xs", "sm", "md", "lg", "xl"] as const
const skeletonTones = ["default", "subtle", "surface", "brand"] as const
const skeletonAvatarSizes = ["xs", "sm", "md", "lg", "xl"] as const
const skeletonButtonSizes = ["md", "default", "xl", "2xl", "icon"] as const

const specRowClassName =
  "grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-4 text-xs text-muted-foreground"

const baseCode = `import { Skeleton } from "@/components/ui/skeleton"

export function SkeletonBase() {
  return <Skeleton className="w-full max-w-sm" />
}`

const shapesCode = `const specRow = "grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-4 text-xs text-muted-foreground"

<div className="grid w-full max-w-sm gap-4">
  <div className={specRow}>
    <span>block</span>
    <Skeleton className="w-full" shape="block" />
  </div>
  <div className={specRow}>
    <span>text</span>
    <Skeleton className="w-full" shape="text" />
  </div>
  <div className={specRow}>
    <span>circle</span>
    <Skeleton className="size-12" shape="circle" />
  </div>
</div>`

const sizesCode = `<div className="grid w-full max-w-sm gap-3">
  {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
    <div key={size} className={specRow}>
      <span>{size}</span>
      <Skeleton className="w-full" data-size={size} size={size} />
    </div>
  ))}
</div>`

const tonesCode = `<div className="grid w-full max-w-sm gap-3">
  {(["default", "subtle", "surface", "brand"] as const).map((tone) => (
    <div key={tone} className={specRow}>
      <span>{tone}</span>
      <Skeleton className="w-full" tone={tone} />
    </div>
  ))}
</div>`

const animationCode = `<div className="grid w-full max-w-sm gap-3">
  <div className={specRow}>
    <span>shimmer</span>
    <Skeleton className="w-full" />
  </div>
  <div className={specRow}>
    <span>static</span>
    <Skeleton animated={false} className="w-full" />
  </div>
</div>`

const textCode = `<div className="grid w-full max-w-md gap-6">
  <SkeletonText lineCount={3} />
  <SkeletonText lineCount={4} widths={["100%", "92%", "76%", "48%"]} />
  <SkeletonText lineCount={3} lineSize="sm" tone="subtle" />
</div>`

const avatarCode = `<div className="flex flex-wrap items-end gap-4">
  {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
    <SkeletonAvatar key={size} size={size} />
  ))}
</div>`

const buttonCode = `<div className="flex flex-wrap items-center gap-3">
  {(["md", "default", "xl", "2xl", "icon"] as const).map((size) => (
    <SkeletonButton key={size} size={size} />
  ))}
</div>`

const inputCode = `<div className="grid w-full max-w-md gap-6">
  <SkeletonInput />
  <SkeletonInput helper={false} />
  <SkeletonInput helper={false} label={false} />
</div>`

const cardCode = `<div className="grid w-full gap-4 lg:grid-cols-2">
  <SkeletonCard />
  <SkeletonCard actions={false} avatar={false} lines={2} media={false} />
</div>`

const listCode = `<div className="grid w-full gap-4 lg:grid-cols-2">
  <SkeletonList rows={4} />
  <SkeletonList rows={3} withAvatar={false} withMeta={false} tone="subtle" />
</div>`

const tableCode = `<div className="grid w-full gap-4">
  <SkeletonTable columns={4} rows={4} />
  <SkeletonTable columns={3} rows={2} showHeader={false} tone="subtle" />
</div>`

const formCode = `<div className="grid w-full gap-4 lg:grid-cols-2">
  <SkeletonForm fields={3} />
  <SkeletonForm actions={false} fields={2} tone="surface" />
</div>`

const loadingRegionCode = `<section
  aria-busy="true"
  aria-label="Loading project details"
  className="grid w-full gap-4 rounded-[var(--bh-radius-lg-8)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-raised)] p-[var(--bh-space-5xl-24)]"
>
  <div className="flex items-start gap-[var(--bh-space-xl-12)]">
    <SkeletonAvatar />
    <SkeletonText className="flex-1" lineCount={3} widths={["76%", "92%", "52%"]} />
  </div>
  <div className="flex flex-wrap gap-[var(--bh-space-md-8)]">
    <SkeletonButton size="md" />
    <SkeletonButton size="icon" />
  </div>
</section>`

const rtlCode = `<div
  dir="rtl"
  className="grid w-full max-w-md gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-lg-8)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-raised)] p-[var(--bh-space-5xl-24)]"
>
  <SkeletonInput />
  <div className="flex flex-wrap gap-[var(--bh-space-md-8)]">
    <SkeletonButton />
    <SkeletonButton size="md" tone="brand" />
  </div>
  <SkeletonText lineCount={2} widths={["88%", "54%"]} />
  <Skeleton className="w-full rounded-[var(--bh-radius-full)]" tone="brand" />
</div>`

export function SkeletonPage() {
  return (
    <ComponentDocPage
      componentId="skeleton"
      title="Skeleton"
      description="Token-built loading placeholders: block, text, and circle shapes across five sizes and four tones, shimmer and static motion, plus composed text, avatar, button, input, card, list, table, and form surfaces with an RTL example."
      base={{
        children: <Skeleton className="w-full max-w-sm" />,
        code: baseCode,
        description:
          "A block placeholder at size md on the default tone, with the shimmer running. Skeleton carries no intrinsic width, so the surface around it supplies one; everything below varies a single axis of this same primitive.",
      }}
      alternatives={skeletonAlternatives}
    />
  )
}

const skeletonAlternatives: DocAlternative[] = [
  {
    id: "shapes",
    title: "Shapes",
    description:
      "`block` uses the md radius, `text` collapses to a body line height with a pill radius, and `circle` locks a 1:1 aspect ratio for avatars and dots.",
    code: shapesCode,
    children: (
      <div className="grid w-full max-w-sm gap-4">
        <div className={specRowClassName}>
          <span>block</span>
          <Skeleton className="w-full" shape="block" />
        </div>
        <div className={specRowClassName}>
          <span>text</span>
          <Skeleton className="w-full" shape="text" />
        </div>
        <div className={specRowClassName}>
          <span>circle</span>
          <Skeleton className="size-12" shape="circle" />
        </div>
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    description:
      "Five heights mapped straight onto spacing tokens, from an 8px meta line up to a 40px control-height block.",
    code: sizesCode,
    children: (
      <div className="grid w-full max-w-sm gap-3">
        {skeletonSizes.map((size) => (
          <div key={size} className={specRowClassName}>
            <span>{size}</span>
            <Skeleton className="w-full" data-size={size} size={size} />
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "tones",
    title: "Tones",
    description:
      "Each tone pairs a fill token with its own shimmer highlight, so a placeholder stays legible on default, subtle, raised, and brand surfaces.",
    code: tonesCode,
    children: (
      <div className="grid w-full max-w-sm gap-3">
        {skeletonTones.map((tone) => (
          <div key={tone} className={specRowClassName}>
            <span>{tone}</span>
            <Skeleton className="w-full" tone={tone} />
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "animation",
    title: "Motion",
    description:
      "`animated={false}` drops the shimmer pseudo-element for dense lists and print. The shimmer is also disabled automatically under `prefers-reduced-motion`.",
    code: animationCode,
    children: (
      <div className="grid w-full max-w-sm gap-3">
        <div className={specRowClassName}>
          <span>shimmer</span>
          <Skeleton className="w-full" />
        </div>
        <div className={specRowClassName}>
          <span>static</span>
          <Skeleton animated={false} className="w-full" />
        </div>
      </div>
    ),
  },
  {
    id: "text",
    title: "Text lines",
    description:
      "`SkeletonText` stacks pill lines on a 4px gap. Without explicit `widths` the last line falls back to 66% so the block reads as a paragraph.",
    code: textCode,
    children: (
      <div className="grid w-full max-w-md gap-6">
        <SkeletonText lineCount={3} />
        <SkeletonText lineCount={4} widths={["100%", "92%", "76%", "48%"]} />
        <SkeletonText lineCount={3} lineSize="sm" tone="subtle" />
      </div>
    ),
  },
  {
    id: "avatar",
    title: "Avatars",
    description:
      "`SkeletonAvatar` is the circle shape locked to the five avatar sizes, from a 24px list glyph to a 64px profile.",
    code: avatarCode,
    children: (
      <div className="flex flex-wrap items-end gap-4">
        {skeletonAvatarSizes.map((size) => (
          <SkeletonAvatar key={size} data-size={size} size={size} />
        ))}
      </div>
    ),
  },
  {
    id: "button",
    title: "Buttons",
    description:
      "`SkeletonButton` reuses the Button height tokens and the control radius, including the square `icon` footprint.",
    code: buttonCode,
    children: (
      <div className="flex flex-wrap items-center gap-3">
        {skeletonButtonSizes.map((size) => (
          <SkeletonButton key={size} data-size={size} size={size} />
        ))}
      </div>
    ),
  },
  {
    id: "input",
    title: "Fields",
    description:
      "`SkeletonInput` renders a label line, an xl control, and a helper line; both text rows can be turned off for compact forms.",
    code: inputCode,
    children: (
      <div className="grid w-full max-w-md gap-6">
        <SkeletonInput />
        <SkeletonInput helper={false} />
        <SkeletonInput helper={false} label={false} />
      </div>
    ),
  },
  {
    id: "card",
    title: "Cards",
    description:
      "`SkeletonCard` composes media, avatar, text, and actions on the card padding token; each region can be dropped independently.",
    code: cardCode,
    children: (
      <div className="grid w-full gap-4 lg:grid-cols-2">
        <SkeletonCard />
        <SkeletonCard actions={false} avatar={false} lines={2} media={false} />
      </div>
    ),
  },
  {
    id: "list",
    title: "Lists",
    description:
      "`SkeletonList` repeats an avatar, a two-line body, and a meta column inside a bordered surface, for feeds and menus.",
    code: listCode,
    children: (
      <div className="grid w-full gap-4 lg:grid-cols-2">
        <SkeletonList rows={4} />
        <SkeletonList rows={3} tone="subtle" withAvatar={false} withMeta={false} />
      </div>
    ),
  },
  {
    id: "table",
    title: "Tables",
    description:
      "`SkeletonTable` builds an equal-fraction grid from `columns`, with an optional muted header row above the body rows.",
    code: tableCode,
    children: (
      <div className="grid w-full gap-4">
        <SkeletonTable columns={4} rows={4} />
        <SkeletonTable columns={3} rows={2} showHeader={false} tone="subtle" />
      </div>
    ),
  },
  {
    id: "form",
    title: "Forms",
    description:
      "`SkeletonForm` repeats `SkeletonInput` and closes with end-aligned action placeholders; only the last field keeps its helper line.",
    code: formCode,
    children: (
      <div className="grid w-full gap-4 lg:grid-cols-2">
        <SkeletonForm fields={3} />
        <SkeletonForm actions={false} fields={2} tone="surface" />
      </div>
    ),
  },
  {
    id: "loading-region",
    title: "Loading region",
    description:
      "Skeletons are decorative and already `aria-hidden`. Announce the pending state on the region instead, with `aria-busy` and an accessible name.",
    code: loadingRegionCode,
    children: (
      <section
        aria-busy="true"
        aria-label="Loading project details"
        className="grid w-full gap-4 rounded-[var(--bh-radius-lg-8)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-raised)] p-[var(--bh-space-5xl-24)]"
      >
        <div className="flex items-start gap-[var(--bh-space-xl-12)]">
          <SkeletonAvatar />
          <SkeletonText
            className="flex-1"
            lineCount={3}
            widths={["76%", "92%", "52%"]}
          />
        </div>
        <div className="flex flex-wrap gap-[var(--bh-space-md-8)]">
          <SkeletonButton size="md" />
          <SkeletonButton size="icon" />
        </div>
      </section>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Inside `dir=\"rtl\"` the composed placeholders mirror their logical gaps and alignment, and the shimmer sweeps right to left.",
    code: rtlCode,
    children: (
      <div
        dir="rtl"
        className="grid w-full max-w-md gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-lg-8)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-raised)] p-[var(--bh-space-5xl-24)]"
      >
        <SkeletonInput />
        <div className="flex flex-wrap gap-[var(--bh-space-md-8)]">
          <SkeletonButton />
          <SkeletonButton size="md" tone="brand" />
        </div>
        <SkeletonText lineCount={2} widths={["88%", "54%"]} />
        <Skeleton className="w-full rounded-[var(--bh-radius-full)]" tone="brand" />
      </div>
    ),
  },
]
