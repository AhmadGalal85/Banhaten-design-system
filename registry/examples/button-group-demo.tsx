import { Add as AddIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import {
  ButtonGroup,
  ButtonGroupItem,
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/button-group"

export function ButtonGroupDemo() {
  return (
    <div className="grid gap-[var(--bh-space-5xl-24)]">
      <ButtonGroup aria-label="Button group">
        {["Day", "Week", "Month"].map((label, index) => (
          <ButtonGroupItem
            key={label}
            aria-pressed={index === 1 || undefined}
          >
            <AddIcon data-icon="inline-start" />
            {label}
            <AddIcon data-icon="inline-end" />
          </ButtonGroupItem>
        ))}
      </ButtonGroup>

      <ButtonGroup aria-label="Small icon button group" size="md" mode="iconOnly">
        {Array.from({ length: 3 }).map((_, index) => (
          <ButtonGroupItem key={index} aria-label={`Action ${index + 1}`}>
            <AddIcon />
          </ButtonGroupItem>
        ))}
      </ButtonGroup>

      <div dir="rtl">
        <ButtonGroup aria-label="Arabic button group" size="sm">
          {["يوم", "أسبوع", "شهر"].map((label, index) => (
            <ButtonGroupItem key={label} disabled={index === 2}>
              <AddIcon data-icon="inline-start" />
              {label}
              <AddIcon data-icon="inline-end" />
            </ButtonGroupItem>
          ))}
        </ButtonGroup>
      </div>

      <ToggleGroup aria-label="Text alignment" defaultValue="start">
        <ToggleGroupItem value="start">Start</ToggleGroupItem>
        <ToggleGroupItem value="center">Center</ToggleGroupItem>
        <ToggleGroupItem value="end">End</ToggleGroupItem>
      </ToggleGroup>

      <ToggleGroup
        aria-label="Text styles"
        defaultValue={["bold"]}
        type="multiple"
      >
        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
        <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
        <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}
