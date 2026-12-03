import * as React from "react"
import {
  ArrowForward as ArrowForwardIcon,
  Check as CheckIcon,
  Layers as LayersIcon,
  MenuBook as MenuBookIcon,
  PlayArrow as PlayArrowIcon,
  SentimentSatisfied as SentimentSatisfiedIcon,
  Star as StarIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import { Star as StarFilledIcon } from "@nine-thirty-five/material-symbols-react/rounded/500/filled"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { WidgetCard, WidgetHeader, WidgetStats, WidgetSwitch } from "./shared"

const lessons = ["Start with strong foundations", "Build a useful component", "Design for every state", "Bring it all together"]
export function LearningWidget() {
  const [completed, setCompleted] = React.useState(1)
  return <WidgetCard label="Design systems learning" tone="aqua">
    <div className="bh-widget-course__cover">
      <Badge color="neutral" badgeStyle="outline">THE DESIGN SERIES</Badge>
      <div className="bh-widget-course__art" aria-hidden="true"><LayersIcon /></div>
      <h2>Small details.<br />Better experiences.</h2>
      <p>Build your design system intuition.</p>
    </div>
    <div className="bh-widget__body">
      <div className="bh-widget__row"><span className="bh-widget__muted"><MenuBookIcon aria-hidden="true" />4 bite-size lessons</span><strong>{completed * 25}% complete</strong></div>
      <Progress aria-label="Course completion" value={completed} max={4} size="lg" labelPosition="none" />
      <ol className="bh-widget-lessons">{lessons.map((lesson, index) => <li key={lesson} data-complete={index < completed}><span>{index < completed ? <CheckIcon aria-hidden="true" /> : `0${index + 1}`}</span><strong>{lesson}</strong><span className="bh-widget__muted">{index < completed ? "Done" : "8 min"}</span></li>)}</ol>
      <Button variant="outline" onClick={() => setCompleted(completed === 4 ? 0 : completed + 1)}>{completed === 4 ? <CheckIcon aria-hidden="true" /> : <PlayArrowIcon aria-hidden="true" />}{completed === 4 ? "Course complete · Start again" : "Complete next demo lesson"}<ArrowForwardIcon aria-hidden="true" data-rtl-flip="true" /></Button>
    </div>
  </WidgetCard>
}

const ratings = { "This month": [14, 24, 48, 162, 552], "This week": [2, 4, 8, 28, 158] }
export function HappinessWidget() {
  const [period, setPeriod] = React.useState("This month")
  const counts = ratings[period as keyof typeof ratings]
  const total = counts.reduce((sum, count) => sum + count, 0)
  const average = (counts.reduce((sum, count, index) => sum + count * (index + 1), 0) / total).toFixed(1)
  return <WidgetCard label="Customer happiness" tone="amber">
    <WidgetHeader icon={<SentimentSatisfiedIcon aria-hidden="true" />} title="Good things, heard back" subtitle="Customer happiness" />
    <div className="bh-widget__body">
      <WidgetSwitch label="Feedback period" options={Object.keys(ratings)} value={period} onChange={setPeriod} />
      <div className="bh-widget-happiness__hero"><div><span className="bh-widget__label">Overall rating</span><strong className="bh-widget__number" aria-live="polite">{average}<span className="bh-widget__number-unit"> / 5</span></strong><span className="bh-widget__muted">From {total} conversations</span></div><span className="bh-widget-happiness__smile" aria-hidden="true"><SentimentSatisfiedIcon /></span></div>
      <div className="bh-widget-ratings" role="img" aria-label={`Rating distribution: ${counts.map((count, index) => `${index + 1} stars: ${count}`).join(", ")}`}>{[5, 4, 3, 2, 1].map((stars) => <div key={stars}><span>{stars}<StarFilledIcon aria-hidden="true" /></span><i><b style={{ width: `${counts[stars - 1] / total * 100}%` }} /></i><span>{counts[stars - 1]}</span></div>)}</div>
      <WidgetStats items={[{ label: "Happy customers", value: `${Math.round((counts[3] + counts[4]) / total * 100)}%` }, { label: "Responses", value: String(total) }, { label: "Avg. reply", value: "12 min" }]} />
      <p className="bh-widget-happiness__note"><StarIcon aria-hidden="true" />Every conversation is a chance to make someone’s day.</p>
    </div>
  </WidgetCard>
}
