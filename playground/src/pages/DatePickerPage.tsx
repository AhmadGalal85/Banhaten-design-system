import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Calendar,
  DatePicker,
  DateRangePicker,
  RangeCalendar,
  type CalendarRange,
  type CalendarView,
  type RangeCalendarType,
} from "@/components/ui/date-picker"
import {
  ComponentInspector,
  ComponentPageHeader,
  ControlGroup,
  InspectorPropertyRows,
  PropertySection,
  SectionHeader,
  ZoomControl,
  ZoomStage,
  type Direction,
} from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"
import {
  calendarViews,
  datePickerDirections,
  datePickerTokenNames,
  rangeCalendarTypes,
} from "./shared/specs"

const selectedDate = new Date(2050, 6, 18)
const selectedRange: CalendarRange = {
  from: new Date(2050, 6, 15),
  to: new Date(2050, 7, 23),
}
const rtlDatePlaceholder =
  "\u0627\u062e\u062a\u0631 \u062a\u0627\u0631\u064a\u062e"
const rtlRangePlaceholder =
  "\u0627\u062e\u062a\u0631 \u0646\u0637\u0627\u0642 \u0627\u0644\u062a\u0627\u0631\u064a\u062e"

type DatePickerPreviewKind =
  | "calendar"
  | "date-picker"
  | "range-calendar"
  | "date-range-picker"

const previewKinds: { id: DatePickerPreviewKind; label: string }[] = [
  { id: "calendar", label: "Calendar" },
  { id: "date-picker", label: "Date Picker" },
  { id: "range-calendar", label: "Range Calendar" },
  { id: "date-range-picker", label: "Date Range Picker" },
]

export function DatePickerPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="date-picker" className="pb-8">
      <ComponentPageHeader
        title="Date Picker"
        description="Calendar, Range Calendar, Date Picker, and Date Range Picker from Figma nodes 259:10140, 259:10563, 259:10081, and 259:11360, including month/year, date lists, open states, and RTL."
      />

      <RegistryComponentDocs componentId="date-picker" omitSections={["visualReference"]} />

      <DatePickerInspector direction={direction} tokens={tokens} />
      <DatePickerUseCases />
      <DatePickerTokenSection tokens={tokens} />
    </section>
  )
}

function DatePickerInspector({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  const [kind, setKind] = React.useState<DatePickerPreviewKind>("date-picker")
  const [previewDirection, setPreviewDirection] =
    React.useState<Direction>(direction)
  const [open, setOpen] = React.useState(true)
  const [calendarView, setCalendarView] = React.useState<CalendarView>("days")
  const [rangeType, setRangeType] =
    React.useState<RangeCalendarType>("double-with-presets")
  const [zoom, setZoom] = React.useState(1.35)

  React.useEffect(() => {
    setPreviewDirection(direction)
  }, [direction])

  return (
    <ComponentInspector
      id="date-picker-inspector"
      description="Inspect the picker suite at a larger scale, including open/closed wrappers, single calendar, range calendar type, and direction."
      canvasTitle="Date Picker Canvas"
      canvasSummary={`${kind} / ${previewDirection.toUpperCase()}`}
      selectedNode="Date Picker"
      controls={
        <>
          <ControlGroup label="Component">
            {previewKinds.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={kind === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setKind(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Direction">
            {datePickerDirections.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={previewDirection === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setPreviewDirection(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Open">
            {[true, false].map((item) => (
              <Button
                key={String(item)}
                type="button"
                variant={open === item ? "default" : "outline"}
                size="sm"
                onClick={() => setOpen(item)}
              >
                {item ? "Open" : "Closed"}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Calendar View">
            {calendarViews.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={calendarView === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setCalendarView(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Range Type">
            {rangeCalendarTypes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={rangeType === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setRangeType(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ZoomControl value={zoom} onChange={setZoom} min={1} max={1.8} />
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Figma nodes", "259:10140 / 259:10563 / 259:10081 / 259:11360"],
                ["Preview", kind],
                ["Direction", previewDirection.toUpperCase()],
                ["Open", kind.includes("picker") ? String(open) : "n/a"],
                ["Calendar view", kind === "calendar" ? calendarView : "days"],
                ["Range type", kind.includes("range") ? rangeType : "n/a"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Geometry">
            <InspectorPropertyRows
              rows={[
                ["Trigger width", "260px"],
                ["Trigger height", "40px"],
                ["Calendar cell", "32px"],
                ["Surface radius", tokens["--bh-radius-2xl-12"] || "-"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage
        zoom={zoom}
        direction={previewDirection}
        baseWidth={kind.includes("range") ? 760 : 360}
        baseHeight={kind.includes("range") || open ? 460 : 120}
      >
        <DatePickerPreview
          calendarView={calendarView}
          direction={previewDirection}
          kind={kind}
          open={open}
          rangeType={rangeType}
        />
      </ZoomStage>
    </ComponentInspector>
  )
}

function DatePickerPreview({
  calendarView,
  direction,
  kind,
  open,
  rangeType,
}: {
  calendarView: CalendarView
  direction: Direction
  kind: DatePickerPreviewKind
  open: boolean
  rangeType: RangeCalendarType
}) {
  if (kind === "calendar") {
    return <Calendar dir={direction} value={selectedDate} view={calendarView} />
  }

  if (kind === "range-calendar") {
    return (
      <RangeCalendar dir={direction} type={rangeType} value={selectedRange} />
    )
  }

  if (kind === "date-range-picker") {
    return (
      <DateRangePicker
        dir={direction}
        open={open}
        placeholder={direction === "rtl" ? rtlRangePlaceholder : "Select date range"}
        type={rangeType}
        value={selectedRange}
      />
    )
  }

  return (
    <DatePicker
      defaultValue={selectedDate}
      dir={direction}
      open={open}
      placeholder={direction === "rtl" ? rtlDatePlaceholder : "Select date"}
    />
  )
}

function DatePickerUseCases() {
  return (
    <section id="date-picker-matrix" className="border-b border-border py-8">
      <SectionHeader
        title="Figma Use Cases"
        description="The linked Figma component groups rendered as code: calendar, month/year, picker wrappers, range calendars, date presets, and RTL."
      />

      <div className="mt-5 grid gap-5">
        <div className="grid gap-5 xl:grid-cols-2">
          <UseCaseCard title="Calendar">
            <Calendar value={selectedDate} />
          </UseCaseCard>
          <UseCaseCard title="Calendar Month + Year">
            <Calendar value={selectedDate} view="month-year" />
          </UseCaseCard>
        </div>

        <div className="grid gap-5 xl:grid-cols-2">
          <UseCaseCard title="Date Picker Closed">
            <DatePicker defaultValue={selectedDate} />
          </UseCaseCard>
          <UseCaseCard title="Date Picker Open" tall>
            <DatePicker defaultOpen defaultValue={selectedDate} />
          </UseCaseCard>
          <UseCaseCard title="Date Picker RTL Closed">
            <div dir="rtl">
              <DatePicker dir="rtl" placeholder={rtlDatePlaceholder} />
            </div>
          </UseCaseCard>
          <UseCaseCard title="Date Picker RTL Open" tall>
            <div dir="rtl">
              <DatePicker
                defaultOpen
                defaultValue={selectedDate}
                dir="rtl"
                placeholder={rtlDatePlaceholder}
              />
            </div>
          </UseCaseCard>
        </div>

        <UseCaseCard title="Range Calendar Double" scroll>
          <RangeCalendar value={selectedRange} />
        </UseCaseCard>
        <UseCaseCard title="Range Calendar Double + Dates List" scroll>
          <RangeCalendar type="double-with-presets" value={selectedRange} />
        </UseCaseCard>

        <div className="grid gap-5 xl:grid-cols-2">
          <UseCaseCard title="Range Calendar Single" scroll>
            <RangeCalendar type="single" value={selectedRange} />
          </UseCaseCard>
          <UseCaseCard title="Date Range Picker Closed">
            <DateRangePicker value={selectedRange} />
          </UseCaseCard>
          <UseCaseCard title="Date Range Picker Open" scroll tall>
            <DateRangePicker defaultOpen type="double" value={selectedRange} />
          </UseCaseCard>
          <UseCaseCard title="Date Range Picker RTL + Dates List" scroll tall>
            <div dir="rtl">
              <DateRangePicker
                defaultOpen
                dir="rtl"
                placeholder={rtlRangePlaceholder}
                type="double-with-presets"
                value={selectedRange}
              />
            </div>
          </UseCaseCard>
        </div>
      </div>
    </section>
  )
}

function UseCaseCard({
  children,
  scroll = false,
  tall = false,
  title,
}: {
  children: React.ReactNode
  scroll?: boolean
  tall?: boolean
  title: string
}) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">{title}</h3>
      <div
        className={
          scroll
            ? "mt-4 min-h-[360px] overflow-x-auto p-1"
            : tall
              ? "mt-4 min-h-[380px] p-1"
              : "mt-4 min-h-[72px] p-1"
        }
      >
        {children}
      </div>
    </div>
  )
}

function DatePickerTokenSection({ tokens }: { tokens: Record<string, string> }) {
  return (
    <section id="date-picker-tokens" className="pt-8">
      <SectionHeader
        title="Tokens"
        description="Date picker geometry, trigger, calendar surface, date cells, range fill, and focus states resolve through Banhaten tokens."
      />

      <div className="mt-5 rounded-md border border-border bg-card p-4">
        <div className="grid gap-2 md:grid-cols-2">
          {datePickerTokenNames.map((token) => (
            <div
              key={token}
              className="grid grid-cols-[13rem_minmax(0,1fr)] gap-3 text-xs"
            >
              <span className="font-medium">{token}</span>
              <span className="truncate text-muted-foreground" title={tokens[token]}>
                {tokens[token] || "-"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
