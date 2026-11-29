import { AspectRatio } from "@/components/ui/aspect-ratio"

export function AspectRatioDemo() {
  return (
    <div className="w-full max-w-xl">
      <AspectRatio ratio={16 / 9}>
        <div className="flex size-full items-center justify-center text-[var(--bh-content-subtle)]">
          16:9
        </div>
      </AspectRatio>
    </div>
  )
}
