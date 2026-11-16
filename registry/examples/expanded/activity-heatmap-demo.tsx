import {
  ActivityHeatmap,
  type ActivityHeatmapItem,
  type ActivityHeatmapLevel,
} from "@/components/ui/expanded/ActivityHeatmap"

const activityItems: ActivityHeatmapItem[] = Array.from(
  { length: 39 * 7 },
  (_, index) => {
    const column = Math.floor(index / 7)
    const row = index % 7
    const level = ((column * 11 + row * 7 + column * row * 3) % 5) as ActivityHeatmapLevel

    return {
      id: `activity-${index}`,
      label: `Activity level ${level} of 4`,
      level,
    }
  }
)

export function ActivityHeatmapDemo() {
  return (
    <ActivityHeatmap
      ariaLabel="Weekly visits to Atrib Clinics over the last 39 weeks"
      items={activityItems}
    />
  )
}
