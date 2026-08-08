import {
  SegmentedControl,
  SegmentedControlItem,
  SegmentedControlLabel,
} from "@/components/ui/segmented-control"

export function SegmentedControlDemo() {
  return (
    <div className="grid gap-[var(--bh-space-3xl-16)]">
      <SegmentedControl
        aria-label="Cards per row"
        defaultValue="4"
        density="default"
      >
        <SegmentedControlLabel>Cards / row</SegmentedControlLabel>
        {[3, 4, 5, 6].map((count) => (
          <SegmentedControlItem key={count} value={String(count)}>
            {count}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>

      <div dir="rtl">
        <SegmentedControl
          aria-label="عدد البطاقات في الصف"
          defaultValue="4"
          density="compact"
        >
          <SegmentedControlLabel>بطاقات / صف</SegmentedControlLabel>
          {[3, 4, 5, 6].map((count) => (
            <SegmentedControlItem key={count} value={String(count)}>
              {count}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
    </div>
  )
}
