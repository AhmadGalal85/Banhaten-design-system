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

const baseCode = `import { Skeleton } from "@/components/ui/skeleton"

export function SkeletonBase() {
  return <Skeleton className="w-full max-w-sm" />
}`

export function SkeletonPage() {
  return (
    <ComponentDocPage
      componentId="skeleton"
      title="Skeleton"
      description="Placeholder shapes that stand in for content while it loads."
      base={{
        children: <Skeleton className="w-full max-w-sm" />,
        code: baseCode,
      }}
      alternatives={skeletonAlternatives}
    />
  )
}

const skeletonAlternatives: DocAlternative[] = [
  {
    id: "shapes",
    title: "Shapes",
    code: `<div className="grid w-full max-w-sm gap-4">
  <div className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-4">
    <span className="text-sm text-[var(--bh-content-subtle)]">block</span>
    <Skeleton className="w-full" shape="block" />
  </div>
  <div className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-4">
    <span className="text-sm text-[var(--bh-content-subtle)]">text</span>
    <Skeleton className="w-full" shape="text" />
  </div>
  <div className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-4">
    <span className="text-sm text-[var(--bh-content-subtle)]">circle</span>
    <Skeleton className="size-12" shape="circle" />
  </div>
</div>`,
    children: (
      <div className="grid w-full max-w-sm gap-4">
        <div className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-4">
          <span className="text-sm text-[var(--bh-content-subtle)]">block</span>
          <Skeleton className="w-full" shape="block" />
        </div>
        <div className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-4">
          <span className="text-sm text-[var(--bh-content-subtle)]">text</span>
          <Skeleton className="w-full" shape="text" />
        </div>
        <div className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-4">
          <span className="text-sm text-[var(--bh-content-subtle)]">circle</span>
          <Skeleton className="size-12" shape="circle" />
        </div>
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    code: `<div className="grid w-full max-w-sm gap-3">
  {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
    <div key={size} className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-4">
      <span className="text-sm text-[var(--bh-content-subtle)]">{size}</span>
      <Skeleton className="w-full" size={size} />
    </div>
  ))}
</div>`,
    children: (
      <div className="grid w-full max-w-sm gap-3">
        {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
          <div key={size} className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-4">
            <span className="text-sm text-[var(--bh-content-subtle)]">{size}</span>
            <Skeleton className="w-full" size={size} />
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "tones",
    title: "Tones",
    code: `<div className="grid w-full max-w-sm gap-3">
  {(["default", "subtle", "surface", "brand"] as const).map((tone) => (
    <div key={tone} className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-4">
      <span className="text-sm text-[var(--bh-content-subtle)]">{tone}</span>
      <Skeleton className="w-full" tone={tone} />
    </div>
  ))}
</div>`,
    children: (
      <div className="grid w-full max-w-sm gap-3">
        {(["default", "subtle", "surface", "brand"] as const).map((tone) => (
          <div key={tone} className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-4">
            <span className="text-sm text-[var(--bh-content-subtle)]">{tone}</span>
            <Skeleton className="w-full" tone={tone} />
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "animation",
    title: "Without animation",
    code: `<Skeleton animated={false} className="w-full max-w-sm" />`,
    children: <Skeleton animated={false} className="w-full max-w-sm" />,
  },
  {
    id: "text",
    title: "Text",
    code: `<SkeletonText className="w-full max-w-md" lineCount={3} />`,
    children: <SkeletonText className="w-full max-w-md" lineCount={3} />,
  },
  {
    id: "text-widths",
    title: "Line widths",
    code: `<SkeletonText
  className="w-full max-w-md"
  lineCount={4}
  widths={["100%", "92%", "76%", "48%"]}
/>`,
    children: (
      <SkeletonText
        className="w-full max-w-md"
        lineCount={4}
        widths={["100%", "92%", "76%", "48%"]}
      />
    ),
  },
  {
    id: "text-line-size",
    title: "Line size",
    code: `<div className="grid w-full max-w-md gap-6">
  <SkeletonText lineCount={2} lineSize="xs" />
  <SkeletonText lineCount={2} lineSize="sm" />
  <SkeletonText lineCount={2} lineSize="md" />
</div>`,
    children: (
      <div className="grid w-full max-w-md gap-6">
        <SkeletonText lineCount={2} lineSize="xs" />
        <SkeletonText lineCount={2} lineSize="sm" />
        <SkeletonText lineCount={2} lineSize="md" />
      </div>
    ),
  },
  {
    id: "avatar",
    title: "Avatar",
    code: `<div className="flex flex-wrap items-end gap-4">
  {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
    <SkeletonAvatar key={size} size={size} />
  ))}
</div>`,
    children: (
      <div className="flex flex-wrap items-end gap-4">
        {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
          <SkeletonAvatar key={size} size={size} />
        ))}
      </div>
    ),
  },
  {
    id: "button",
    title: "Button",
    code: `<div className="flex flex-wrap items-center gap-3">
  {(["md", "default", "xl", "2xl", "icon"] as const).map((size) => (
    <SkeletonButton key={size} size={size} />
  ))}
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-3">
        {(["md", "default", "xl", "2xl", "icon"] as const).map((size) => (
          <SkeletonButton key={size} size={size} />
        ))}
      </div>
    ),
  },
  {
    id: "input",
    title: "Input",
    code: `<SkeletonInput className="w-full max-w-md" />`,
    children: <SkeletonInput className="w-full max-w-md" />,
  },
  {
    id: "input-no-helper",
    title: "Input without helper",
    code: `<SkeletonInput className="w-full max-w-md" helper={false} />`,
    children: <SkeletonInput className="w-full max-w-md" helper={false} />,
  },
  {
    id: "input-control-only",
    title: "Input without label",
    code: `<SkeletonInput className="w-full max-w-md" helper={false} label={false} />`,
    children: <SkeletonInput className="w-full max-w-md" helper={false} label={false} />,
  },
  {
    id: "card",
    title: "Card",
    code: `<SkeletonCard className="w-full max-w-sm" />`,
    children: <SkeletonCard className="w-full max-w-sm" />,
  },
  {
    id: "card-text-only",
    title: "Text-only card",
    code: `<SkeletonCard
  actions={false}
  avatar={false}
  className="w-full max-w-sm"
  lines={2}
  media={false}
/>`,
    children: (
      <SkeletonCard
        actions={false}
        avatar={false}
        className="w-full max-w-sm"
        lines={2}
        media={false}
      />
    ),
  },
  {
    id: "list",
    title: "List",
    code: `<SkeletonList className="w-full max-w-md" rows={4} />`,
    children: <SkeletonList className="w-full max-w-md" rows={4} />,
  },
  {
    id: "list-plain",
    title: "List without avatars",
    code: `<SkeletonList
  className="w-full max-w-md"
  rows={3}
  withAvatar={false}
  withMeta={false}
/>`,
    children: (
      <SkeletonList
        className="w-full max-w-md"
        rows={3}
        withAvatar={false}
        withMeta={false}
      />
    ),
  },
  {
    id: "table",
    title: "Table",
    code: `<SkeletonTable className="w-full" columns={4} rows={4} />`,
    children: <SkeletonTable className="w-full" columns={4} rows={4} />,
  },
  {
    id: "table-no-header",
    title: "Table without header",
    code: `<SkeletonTable className="w-full" columns={3} rows={2} showHeader={false} />`,
    children: <SkeletonTable className="w-full" columns={3} rows={2} showHeader={false} />,
  },
  {
    id: "form",
    title: "Form",
    code: `<SkeletonForm className="w-full max-w-md" fields={3} />`,
    children: <SkeletonForm className="w-full max-w-md" fields={3} />,
  },
  {
    id: "form-no-actions",
    title: "Form without actions",
    code: `<SkeletonForm actions={false} className="w-full max-w-md" fields={2} />`,
    children: <SkeletonForm actions={false} className="w-full max-w-md" fields={2} />,
  },
  {
    id: "loading-region",
    title: "Loading region",
    code: `<section
  aria-busy="true"
  aria-label="Loading project details"
  className="grid w-full max-w-md gap-4"
>
  <div className="flex items-start gap-[var(--bh-space-xl-12)]">
    <SkeletonAvatar />
    <SkeletonText className="flex-1" lineCount={3} widths={["76%", "92%", "52%"]} />
  </div>
  <div className="flex flex-wrap gap-[var(--bh-space-md-8)]">
    <SkeletonButton size="md" />
    <SkeletonButton size="icon" />
  </div>
</section>`,
    children: (
      <section
        aria-busy="true"
        aria-label="Loading project details"
        className="grid w-full max-w-md gap-4"
      >
        <div className="flex items-start gap-[var(--bh-space-xl-12)]">
          <SkeletonAvatar />
          <SkeletonText className="flex-1" lineCount={3} widths={["76%", "92%", "52%"]} />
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
    title: "Right to left",
    code: `<div dir="rtl" className="grid w-full max-w-md gap-[var(--bh-space-4xl-20)]">
  <div className="flex items-start gap-[var(--bh-space-xl-12)]">
    <SkeletonAvatar />
    <SkeletonText className="flex-1" lineCount={2} widths={["88%", "54%"]} />
  </div>
  <SkeletonInput />
  <div className="flex flex-wrap gap-[var(--bh-space-md-8)]">
    <SkeletonButton />
    <SkeletonButton size="md" tone="brand" />
  </div>
</div>`,
    children: (
      <div dir="rtl" className="grid w-full max-w-md gap-[var(--bh-space-4xl-20)]">
        <div className="flex items-start gap-[var(--bh-space-xl-12)]">
          <SkeletonAvatar />
          <SkeletonText className="flex-1" lineCount={2} widths={["88%", "54%"]} />
        </div>
        <SkeletonInput />
        <div className="flex flex-wrap gap-[var(--bh-space-md-8)]">
          <SkeletonButton />
          <SkeletonButton size="md" tone="brand" />
        </div>
      </div>
    ),
  },
]
