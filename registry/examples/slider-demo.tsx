import { Slider } from "@/components/ui/slider"

export function SliderDemo() {
  return (
    <div className="grid gap-6">
      <Slider aria-label="Budget amount" defaultValue={[45]} />

      <Slider
        aria-label="Savings range"
        ariaLabels={["Minimum savings", "Maximum savings"]}
        defaultValue={[25, 72]}
        minStepsBetweenThumbs={4}
        tone="success"
      />

      <div className="flex h-44 items-center">
        <Slider
          aria-label="Risk tolerance"
          className="h-40"
          defaultValue={[60]}
          orientation="vertical"
          tone="warning"
        />
      </div>
    </div>
  )
}
