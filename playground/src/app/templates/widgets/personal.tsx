import * as React from "react"
import {
  ArrowOutward as ArrowOutwardIcon,
  Check as CheckIcon,
  Pause as PauseIcon,
  PlayArrow as PlayArrowIcon,
  RotateLeft as RotateLeftIcon,
  StarsTwo as StarsTwoIcon,
  Target as TargetIcon,
  Timer as TimerIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { formatMoney, WidgetCard, WidgetHeader, WidgetSwitch } from "./shared"

export function FocusWidget() {
  const [mode, setMode] = React.useState("Focus")
  const [seconds, setSeconds] = React.useState(25 * 60)
  const [deadline, setDeadline] = React.useState<number | null>(null)
  React.useEffect(() => {
    if (deadline === null) return
    const interval = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
      setSeconds(remaining)
      if (!remaining) setDeadline(null)
    }, 250)
    return () => window.clearInterval(interval)
  }, [deadline])
  function reset(next = mode) {
    setMode(next)
    setDeadline(null)
    setSeconds(next === "Focus" ? 25 * 60 : 5 * 60)
  }
  return <WidgetCard label="Focus session" tone="purple">
    <WidgetHeader icon={<TimerIcon aria-hidden="true" />} title="A little room to focus" subtitle="One thing at a time." action={<Badge color="neutral" badgeStyle="light">Personal</Badge>} />
    <div className="bh-widget__body bh-widget-focus">
      <WidgetSwitch label="Focus mode" options={["Focus", "Short break"]} value={mode} onChange={reset} />
      <div className="bh-widget-orbit">
        <div><span className="bh-widget__muted">{seconds === 0 ? "Nicely done" : mode === "Focus" ? "DEEP WORK" : "BREATHE"}</span><strong role="timer" aria-label="Time remaining" dir="ltr">{Math.floor(seconds / 60).toString().padStart(2, "0")}:{(seconds % 60).toString().padStart(2, "0")}</strong><span className="bh-widget__muted">{deadline ? "You’re in your zone" : seconds === 0 ? "Time for a fresh start" : "Make space for your best work"}</span></div>
      </div>
      <div className="bh-widget-focus__actions"><Button onClick={() => { if (seconds === 0) reset(); else setDeadline(deadline ? null : Date.now() + seconds * 1000) }}>{deadline ? <PauseIcon aria-hidden="true" /> : <PlayArrowIcon aria-hidden="true" />}{deadline ? "Pause session" : seconds === 0 ? "New session" : "Start session"}</Button><Button variant="outline" size="icon" aria-label="Reset focus timer" onClick={() => reset()}><RotateLeftIcon aria-hidden="true" /></Button></div>
      <p className="bh-widget__muted">Small sessions. Meaningful progress.</p>
    </div>
  </WidgetCard>
}

export function SavingsWidget() {
  const [saved, setSaved] = React.useState(36000)
  const goal = 50000
  return <WidgetCard label="Studio savings goal" tone="green">
    <WidgetHeader icon={<TargetIcon aria-hidden="true" />} title="Your next big thing" subtitle="Studio upgrade fund" />
    <div className="bh-widget-savings">
      <span className="bh-widget-savings__symbol" aria-hidden="true"><StarsTwoIcon /></span>
      <span className="bh-widget__label">A brighter, bigger studio</span>
      <strong className="bh-widget__number" aria-live="polite">{formatMoney(saved)}</strong>
      <p className="bh-widget__muted">saved toward your {formatMoney(goal)} goal</p>
      <div className="bh-widget__row"><strong>{Math.round(saved / goal * 100)}% of the way</strong><span className="bh-widget__muted">{formatMoney(goal - saved)} to go</span></div>
      <Progress aria-label="Studio savings" value={saved} max={goal} size="lg" labelPosition="none" />
    </div>
    <div className="bh-widget__body">
      <div className="bh-widget__row"><div><strong>{saved === goal ? "You made it!" : "Build a little, every week"}</strong><p className="bh-widget__muted">Demo goal · Contributions stay in this preview</p></div><ArrowOutwardIcon aria-hidden="true" className="bh-widget-colored-icon" /></div>
      <Button variant="outline" disabled={saved === goal} onClick={() => setSaved((value) => Math.min(goal, value + 1000))}>{saved === goal ? <CheckIcon aria-hidden="true" /> : <TargetIcon aria-hidden="true" />}{saved === goal ? "Goal reached" : "Add EGP 1,000 to demo goal"}</Button>
    </div>
  </WidgetCard>
}
