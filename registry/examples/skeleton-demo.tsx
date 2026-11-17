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

export function SkeletonDemo() {
  return (
    <div className="grid w-full max-w-5xl gap-[var(--bh-space-5xl-24)]">
      <div className="grid gap-[var(--bh-space-4xl-20)] lg:grid-cols-2">
        <div className="grid gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-lg-8)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-raised)] p-[var(--bh-space-5xl-24)]">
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
        </div>

        <SkeletonForm fields={3} />
      </div>

      <div className="grid gap-[var(--bh-space-4xl-20)] xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <SkeletonCard />
        <SkeletonTable columns={4} rows={4} />
      </div>

      <div className="grid gap-[var(--bh-space-4xl-20)] lg:grid-cols-2">
        <SkeletonList rows={4} />
        <div
          dir="rtl"
          className="grid gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-lg-8)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-raised)] p-[var(--bh-space-5xl-24)]"
        >
          <SkeletonInput />
          <div className="flex flex-wrap gap-[var(--bh-space-md-8)]">
            <SkeletonButton />
            <SkeletonButton size="md" tone="brand" />
          </div>
          <Skeleton className="rounded-[var(--bh-radius-full)]" tone="brand" />
        </div>
      </div>
    </div>
  )
}
