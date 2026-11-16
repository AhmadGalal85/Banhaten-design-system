import { Scrubber, Slider, SteppedSlider } from "@/components/ui/slider"

export function SliderDemo() {
  return (
    <div className="grid gap-[var(--bh-space-6xl-32)]">
      <Slider
        aria-label="Budget amount"
        defaultValue={[40]}
        indicator="upper-tooltip"
      />

      <Slider
        aria-label="Savings range"
        ariaLabels={["Minimum savings", "Maximum savings"]}
        defaultValue={[25, 75]}
        indicator="lower-text"
        minStepsBetweenThumbs={4}
      />

      <div className="flex h-[calc(var(--bh-space-13xl-160)_+_var(--bh-space-3xl-16))] items-center">
        <Slider
          aria-label="Risk tolerance"
          className="h-[var(--bh-space-13xl-160)]"
          defaultValue={[60]}
          orientation="vertical"
          tone="warning"
        />
      </div>

      <SteppedSlider
        aria-label="Sugar level"
        defaultValue={3}
        endLabel="Sweet"
        markerStep={2}
        startLabel="Plain"
        steps={5}
      />

      <Scrubber defaultValue={50} label="Brightness" />
    </div>
  )
}
