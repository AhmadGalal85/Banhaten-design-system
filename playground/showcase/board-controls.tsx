import * as React from "react"
import {
  DarkModeIcon,
  LightModeIcon,
  RestartAltIcon,
} from "@/components/ui/icons"

import type { Appearance } from "@/app/appearance"
import { arabicFontOptions, englishFontOptions } from "@/app/font-options"
import { brandThemes } from "@/app/navigation"
import type { ArabicFont, EnglishFont, RadiusMode } from "@/app/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { Scrubber } from "@/components/ui/slider"
import { cn } from "@/lib/utils"
import {
  defaultTune, headingWeights, isHexColor, neutrals, spaceScale, tuneRange, type Neutral, type Tune,
} from "./board-theme"

export type BoardControlsProps = {
  settings: Appearance
  tune: Tune
  onSettings: (patch: Partial<Appearance>) => void
  onTune: (patch: Partial<Tune>) => void
}

const corners: { id: RadiusMode; label: string; base: number }[] = [
  { id: "sharp", label: "Sharp", base: 0 },
  { id: "default", label: "Default", base: 8 },
  { id: "rounded", label: "Rounded", base: 10 },
]

const neutralLabels: Record<Neutral, string> = {
  theme: "From the brand theme", gray: "Gray", slate: "Slate", sage: "Sage", mauve: "Mauve",
}

export const defaultLook: Partial<Appearance> = {
  theme: "light", brandTheme: "gray", radiusMode: "default", direction: "ltr",
  englishFont: "inter", arabicFont: "noto-sans-arabic",
}

export function isDefaultLook(settings: Appearance, tune: Tune) {
  return (Object.keys(defaultLook) as (keyof Appearance)[]).every((key) => settings[key] === defaultLook[key]) &&
    (Object.keys(defaultTune) as (keyof Tune)[]).every((key) => tune[key] === defaultTune[key])
}

// The panel holds its own size while the page around it changes.
const fixedSpacing = Object.fromEntries(
  spaceScale.map(([name, size]) => [`--bh-space-${name}`, `${size}px`])
) as React.CSSProperties

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  const id = React.useId()
  return (
    <section aria-labelledby={id} className="grid min-w-0 grid-cols-1 gap-3 border-t border-[var(--bh-border-subtle)] px-5 py-4 first:border-t-0">
      <h3 id={id} className="bh-text-body-sm-semibold text-[var(--bh-content-default)]">{title}</h3>
      {children}
    </section>
  )
}

function Choice<T extends string>({ label, value, options, onChange }: {
  label: string
  value: T | ""
  options: { value: T; label: React.ReactNode; lang?: string }[]
  onChange: (value: T) => void
}) {
  return (
    <SegmentedControl
      aria-label={label} className="w-full" density="compact" value={value}
      onValueChange={(next) => {
        const option = options.find((item) => item.value === next)
        if (option) onChange(option.value)
      }}
    >
      {options.map((option) => (
        <SegmentedControlItem key={option.value} value={option.value} lang={option.lang} className="flex-1">
          {option.label}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  )
}

function CustomColor({ value, swatch, onChange }: { value: string; swatch: string; onChange: (value: string) => void }) {
  const [draft, setDraft] = React.useState(value)
  const [previous, setPrevious] = React.useState(value)
  if (value !== previous) {
    setPrevious(value)
    if (value !== normalize(draft)) setDraft(value)
  }
  const invalid = draft.length >= 7 && !isHexColor(normalize(draft))

  return (
    <div className="flex items-start gap-2">
      <label className="relative size-9 shrink-0 overflow-hidden rounded-[var(--bh-control-default)] border border-[var(--bh-border-input)] focus-within:shadow-[var(--elevation-component-focus-ring)]" style={{ backgroundColor: value || swatch }}>
        <span className="sr-only">Pick a brand color</span>
        <input
          type="color" value={(value || swatch).toLowerCase()} className="absolute inset-0 size-full cursor-pointer opacity-0"
          onChange={(event) => onChange(event.target.value.toUpperCase())}
        />
      </label>
      <Input
        aria-label="Brand color as a hex code" className="min-w-0 flex-1" controlClassName="font-mono" dir="ltr"
        placeholder="Custom, e.g. #7C3AED" hasLabel={false} maxLength={7} spellCheck={false} value={draft}
        state={invalid ? "error" : "default"} hasHelperText={invalid} errorMessage="Use six digits, like #7C3AED."
        onChange={(event) => {
          setDraft(event.target.value)
          const next = normalize(event.target.value)
          if (next === "" || isHexColor(next)) onChange(next)
        }}
      />
    </div>
  )
}

function normalize(draft: string) {
  const digits = draft.trim().replace(/^#/, "").toUpperCase()
  return digits ? `#${digits}` : ""
}

export function BoardControls({ settings, tune, onSettings, onTune }: BoardControlsProps) {
  const brand = brandThemes.find((theme) => theme.id === settings.brandTheme) ?? brandThemes[0]
  const corner = corners.find((item) => item.id === settings.radiusMode) ?? corners[1]

  return (
    <div style={fixedSpacing} dir="ltr" lang="en">
      <Group title="Look">
        <Choice
          label="Color mode" value={settings.theme} onChange={(theme) => onSettings({ theme })}
          options={[
            { value: "light", label: <><LightModeIcon aria-hidden /> Light</> },
            { value: "dark", label: <><DarkModeIcon aria-hidden /> Dark</> },
          ]}
        />
        <Choice
          label="Language of the examples" value={settings.direction} onChange={(direction) => onSettings({ direction })}
          options={[
            { value: "ltr", label: "English" },
            { value: "rtl", label: "العربية", lang: "ar" },
          ]}
        />
      </Group>

      <Group title="Color">
        <div role="group" aria-label="Brand theme" className="-mx-1 flex justify-between">
          {brandThemes.map((theme) => {
            const active = !tune.primary && theme.id === settings.brandTheme
            return (
              <button
                key={theme.id} type="button" title={theme.label} aria-label={theme.label} aria-pressed={active}
                className="grid size-6 place-items-center rounded-full outline-none focus-visible:shadow-[var(--elevation-component-focus-ring)]"
                onClick={() => { onSettings({ brandTheme: theme.id }); onTune({ primary: "" }) }}
              >
                <span
                  aria-hidden
                  className={cn(
                    "size-4 rounded-full ring-1 ring-[var(--bh-border-subtle)] ring-inset",
                    active && "outline-2 outline-offset-2 outline-[var(--bh-content-default)] outline-solid"
                  )}
                  style={{ backgroundColor: theme.swatch }}
                />
              </button>
            )
          })}
        </div>
        <CustomColor value={tune.primary} swatch={brand.swatch} onChange={(primary) => onTune({ primary })} />
        <Select
          label="Neutrals" size="sm" hasHelperText={false} selectValue={tune.neutral}
          onValueChange={(value) => onTune({ neutral: value as Neutral })}
        >
          {neutrals.map((neutral) => <SelectMenuItem key={neutral} value={neutral} label={neutralLabels[neutral]} />)}
        </Select>
      </Group>

      <Group title="Typography">
        <Select
          label="English" size="sm" hasHelperText={false} selectValue={settings.englishFont}
          onValueChange={(value) => onSettings({ englishFont: value as EnglishFont })}
        >
          {englishFontOptions.map((font) => <SelectMenuItem key={font.id} value={font.id} label={font.label} />)}
        </Select>
        <Select
          label="Arabic" size="sm" hasHelperText={false} selectValue={settings.arabicFont}
          onValueChange={(value) => onSettings({ arabicFont: value as ArabicFont })}
        >
          {arabicFontOptions.map((font) => <SelectMenuItem key={font.id} value={font.id} label={font.label} />)}
        </Select>
        <div className="grid gap-1.5">
          <span aria-hidden className="bh-text-body-xs-medium">Heading weight</span>
          <Choice
            label="Heading weight" value={tune.weight === null ? "" : String(tune.weight)}
            onChange={(weight) => onTune({ weight: Number(weight) })}
            options={headingWeights.map((weight) => ({ value: String(weight), label: weight }))}
          />
        </div>
        <Scrubber
          label="Text size" className="w-full" min={tuneRange.text[0]} max={tuneRange.text[1]} value={tune.text}
          formatValue={(value) => `${Math.round(value)}%`} onValueChange={(text) => onTune({ text })}
        />
      </Group>

      <Group title="Corners">
        <Choice
          label="Corner style" value={tune.corner === null ? settings.radiusMode : ""}
          onChange={(radiusMode) => { onSettings({ radiusMode }); onTune({ corner: null }) }}
          options={corners.map(({ id, label }) => ({ value: id, label }))}
        />
        <Scrubber
          label="Radius" className="w-full" min={tuneRange.corner[0]} max={tuneRange.corner[1]} value={tune.corner ?? corner.base}
          formatValue={(value) => `${Math.round(value)}px`} onValueChange={(value) => onTune({ corner: value })}
        />
      </Group>

      <Group title="Space and depth">
        <Scrubber
          label="Spacing" className="w-full" min={tuneRange.spacing[0]} max={tuneRange.spacing[1]} step={5} value={tune.spacing}
          formatValue={(value) => `${Math.round(value)}%`} onValueChange={(spacing) => onTune({ spacing })}
        />
        <Scrubber
          label="Shadow" className="w-full" min={tuneRange.shadow[0]} max={tuneRange.shadow[1]} step={10} value={tune.shadow}
          formatValue={(value) => `${Math.round(value)}%`} onValueChange={(shadow) => onTune({ shadow })}
        />
      </Group>
    </div>
  )
}

export function ResetButton({ settings, tune, onSettings, onTune }: BoardControlsProps) {
  return (
    <Button
      variant="ghost" size="sm" disabled={isDefaultLook(settings, tune)}
      onClick={() => { onSettings(defaultLook); onTune(defaultTune) }}
    >
      <RestartAltIcon aria-hidden data-icon="inline-start" /> Reset
    </Button>
  )
}
