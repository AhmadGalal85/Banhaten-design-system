import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { ToggleField } from "@/components/ui/toggle"
import { cn } from "@/lib/utils"
import { CourseCard, JobCard, LeaveRequestCard } from "../landing/ShowcaseCards"
import { Chapter, Control, Readout, Scene, stageClass, useAutoplay } from "./kit"
import { measureSpacing, summarizeSpacing, tokenLabel, type XrayMark } from "./xray"

export function XrayChapter() {
  const [on, setOn] = React.useState(false)
  const [only, setOnly] = React.useState("all")
  const [marks, setMarks] = React.useState<XrayMark[]>([])
  const frame = React.useRef<HTMLDivElement>(null)

  const autoplay = useAutoplay(() => setOn((value) => !value))

  // Measure the real rendered cards, and again whenever their layout can change.
  React.useLayoutEffect(() => {
    const root = frame.current
    if (!root || !on) return
    let raf = 0
    const measure = () => {
      window.cancelAnimationFrame(raf)
      raf = window.requestAnimationFrame(() => setMarks(measureSpacing(root)))
    }
    setMarks(measureSpacing(root))
    const observer = new ResizeObserver(measure)
    observer.observe(root)
    root.addEventListener("load", measure, true)
    root.addEventListener("click", measure)
    void document.fonts?.ready.then(measure)
    return () => {
      window.cancelAnimationFrame(raf)
      observer.disconnect()
      root.removeEventListener("load", measure, true)
      root.removeEventListener("click", measure)
    }
  }, [on])

  const summary = React.useMemo(() => summarizeSpacing(marks), [marks])
  const offScale = summary.total - summary.onScale
  const filter = summary.values.some((entry) => String(entry.value) === only) ? only : "all"

  return (
    <Chapter
      id="xray"
      number="02"
      title="Spacing you can measure"
      claim="Turn on X-ray and every padding and gap in these cards is measured from the rendered page. Each one is checked against the spacing scale."
      autoplay={autoplay}
      controls={
        <>
          <ToggleField size="sm" checked={on} onCheckedChange={setOn} label="X-ray" />
          {on && summary.values.length > 0 ? (
            <Control label="Show">
              <SegmentedControl aria-label="Spacing value to show" density="compact" value={filter} onValueChange={(value) => { if (typeof value === "string" && value) setOnly(value) }}>
                <SegmentedControlItem value="all">All</SegmentedControlItem>
                {summary.values.map((entry) => (
                  <SegmentedControlItem key={entry.value} value={String(entry.value)} className="tabular-nums">{entry.value}</SegmentedControlItem>
                ))}
              </SegmentedControl>
            </Control>
          ) : null}
        </>
      }
      note="Blue is padding, pink is the gap between neighbours. Numbers are pixels as rendered; nothing here is typed by hand."
    >
      <Scene className={stageClass}>
        <div ref={frame} data-slot="craft-xray-frame" className="relative">
          <div className="grid items-start gap-[var(--bh-space-5xl-24)] md:grid-cols-2 xl:grid-cols-3">
            <JobCard />
            <LeaveRequestCard />
            <div className="md:max-xl:hidden"><CourseCard /></div>
          </div>
          {on ? (
            <div data-xray-ignore="" data-slot="craft-xray-overlay" aria-hidden="true" className="bh-craft-xray">
              {marks.map((mark, index) => (
                <span
                  key={index}
                  data-kind={mark.kind}
                  data-off-scale={mark.token ? undefined : ""}
                  data-dim={filter !== "all" && String(mark.value) !== filter ? "" : undefined}
                  className="bh-craft-xray__mark"
                  style={{ left: mark.left, top: mark.top, width: mark.width, height: mark.height }}
                >
                  {mark.width >= 20 && mark.height >= 14 ? mark.value : null}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </Scene>
      {on ? (
        <Readout>
          <Badge color={offScale === 0 ? "green" : "amber"} type="dot">
            {offScale === 0
              ? `All ${summary.total} spacings are on the scale`
              : `${summary.onScale} of ${summary.total} spacings are on the scale`}
          </Badge>
          <span>{summary.values.length} distinct values:</span>
          <ul aria-label="Spacing values found" className="flex flex-wrap gap-[var(--bh-space-sm-6)]">
            {summary.values.map((entry) => (
              <li key={entry.value}>
                <Badge color={entry.token ? "neutral" : "amber"} badgeStyle="outline" className={cn("tabular-nums")}>
                  {`${entry.value}px · ${entry.token ? tokenLabel(entry.token) : "off scale"} · ×${entry.count}`}
                </Badge>
              </li>
            ))}
          </ul>
        </Readout>
      ) : (
        <Readout><span>X-ray is off. Turn it on to measure the cards.</span></Readout>
      )}
    </Chapter>
  )
}
