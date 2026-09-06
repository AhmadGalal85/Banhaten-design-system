import * as React from "react"
import { ActivityIcon, CalendarDaysIcon, CheckIcon, CircleCheckIcon, DatabaseIcon, LayersIcon, ServerIcon, SmartphoneIcon } from "lucide-react"
import { Bar, BarChart, Cell, XAxis } from "recharts"
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import avatar1 from "../../../../../registry/assets/avatars/avatar-01.jpg"
import avatar2 from "../../../../../registry/assets/avatars/avatar-02.jpg"
import avatar3 from "../../../../../registry/assets/avatars/avatar-03.jpg"
import { StatusDot, WidgetCard, WidgetFooter, WidgetHeader, WidgetStats } from "./shared"

import { chartSpace } from "./chart-tokens"

const releaseTasks = ["Finalize design handoff", "Test the onboarding flow", "Review App Store assets", "Resolve accessibility issues", "Run regression tests", "Prepare release notes", "Submit for review"]
const teammates = [{ name: "Amira Nasser", src: avatar1, initials: "AN" }, { name: "Liam Miller", src: avatar2, initials: "LM" }, { name: "Sara Rashid", src: avatar3, initials: "SR" }]

export function TaskWidget() {
  const [completed, setCompleted] = React.useState([true, false, false, false, false, false, false])
  const [expanded, setExpanded] = React.useState(false)
  const taskListId = React.useId()
  const totalCompleted = 17 + completed.filter(Boolean).length
  const percent = Math.round(totalCompleted / 24 * 100)

  return (
    <WidgetCard label="Mobile release progress" tone="purple">
      <WidgetHeader icon={<SmartphoneIcon aria-hidden="true" />} title="Mobile app v2.0" subtitle="Product team · Sprint 24" action={<Badge color="neutral" badgeStyle="light">{percent === 100 ? "Complete" : "On track"}</Badge>} />
      <div className="bh-widget__body">
        <div className="bh-widget__row bh-widget__hero"><div><span className="bh-widget__label">Release progress</span><strong className="bh-widget__number" aria-live="polite">{totalCompleted}<span className="bh-widget__number-unit"> / 24</span></strong></div><div className="bh-widget__end"><strong className="bh-widget__accent">{percent}%</strong><p className="bh-widget__muted">tasks complete</p></div></div>
        <Progress aria-label="Release progress" labelPosition="none" size="lg" value={totalCompleted} max={24} />
        <div className="bh-widget__row bh-widget__team">
          <AvatarGroup aria-label="Project team">{teammates.map((person) => <Avatar key={person.name} size="md"><AvatarImage alt={person.name} src={person.src} /><AvatarFallback size="md">{person.initials}</AvatarFallback></Avatar>)}</AvatarGroup>
          <span className="bh-widget__muted"><CalendarDaysIcon aria-hidden="true" />Due Sep 12</span>
        </div>
        <div className="bh-widget__section-heading"><h3>On the launch checklist</h3><span className="bh-widget__muted" aria-live="polite">{24 - totalCompleted} remaining</span></div>
        <ul className="bh-widget__tasks" id={taskListId}>
          {releaseTasks.map((task, index) => <li key={task} hidden={!expanded && index > 2} data-complete={completed[index]}>
            <label><Checkbox aria-label={task} checked={completed[index]} onCheckedChange={(checked) => setCompleted((items) => items.map((value, i) => i === index ? checked === true : value))} /><span>{task}</span></label>
            {completed[index] ? <CheckIcon className="bh-widget__task-done" aria-hidden="true" /> : index === 1 ? <Badge color="neutral" badgeStyle="light">In review</Badge> : <span className="bh-widget__task-date">Sep {index + 5}</span>}
          </li>)}
        </ul>
      </div>
      <WidgetFooter action={expanded ? "Show less" : "Full checklist"} expanded={expanded} controls={taskListId} onAction={() => setExpanded(!expanded)}>17 earlier tasks completed</WidgetFooter>
    </WidgetCard>
  )
}

const uptime = Array.from({ length: 30 }, (_, index) => ({
  day: index < 25 ? `Aug ${index + 7}` : `Sep ${index - 24}`,
  uptime: index === 26 ? 99.44 : 100,
}))
const services = [{ name: "API gateway", icon: ServerIcon, latency: "42 ms" }, { name: "Database", icon: DatabaseIcon, latency: "18 ms" }, { name: "Job queue", icon: LayersIcon, latency: "84 ms" }]

export function ServerWidget() {
  const [expanded, setExpanded] = React.useState(false)
  const historyId = React.useId()
  return (
    <WidgetCard label="Production service health" tone="green">
      <WidgetHeader icon={<ActivityIcon aria-hidden="true" />} title="System status" subtitle="Production environment" action={<Badge color="neutral" badgeStyle="outline">eu-west-1</Badge>} />
      <div className="bh-widget__body">
        <div className="bh-widget__health"><span className="bh-widget__health-icon"><CircleCheckIcon aria-hidden="true" /></span><div><h3>All systems operational</h3><p className="bh-widget__muted">Everything is running smoothly.</p></div></div>
        <WidgetStats items={[{ label: "30-day uptime", value: "99.98%" }, { label: "Avg. response", value: "48 ms" }, { label: "Open incidents", value: "0" }]} />
        <div>
          <div className="bh-widget__section-heading"><h3>Service availability</h3><span className="bh-widget__muted">Last 30 days</span></div>
          <ChartContainer className="bh-widget__uptime" aria-label="30-day uptime: 99.98%. One 8-minute incident on September 2; all other days operational.">
            <BarChart data={uptime} barCategoryGap={chartSpace.gap} margin={{ top: chartSpace.none, right: chartSpace.none, bottom: chartSpace.none, left: chartSpace.none }} accessibilityLayer>
              <XAxis dataKey="day" hide />
              <ChartTooltip content={<ChartTooltipContent />} cursor={false} />
              <Bar name="Uptime %" dataKey="uptime" radius={chartSpace.none} isAnimationActive={false}>{uptime.map((day) => <Cell key={day.day} fill={day.uptime < 100 ? "var(--bh-content-warning-default)" : "var(--bh-content-success-default)"} />)}</Bar>
            </BarChart>
          </ChartContainer>
          <div className="bh-widget__row bh-widget__muted"><span>Aug 7</span><span>Today</span></div>
        </div>
        <ul className="bh-widget__services">{services.map(({ name, icon: Icon, latency }) => <li key={name}><span className="bh-widget__identity"><Icon aria-hidden="true" /><strong>{name}</strong></span><span className="bh-widget__muted">{latency}</span><span className="bh-widget__service-status"><StatusDot />Operational</span></li>)}</ul>
        <div id={historyId} hidden={!expanded} className="bh-widget__insight"><CircleCheckIcon aria-hidden="true" /><p><strong>Sep 2 · Queue latency resolved</strong>Service recovered after 8 minutes. No data was lost.</p></div>
      </div>
      <WidgetFooter action={expanded ? "Hide history" : "Incident history"} expanded={expanded} controls={historyId} onAction={() => setExpanded(!expanded)}>Snapshot · Sep 5, 10:42 UTC</WidgetFooter>
    </WidgetCard>
  )
}
