import * as React from "react"
import { hold, out } from "./motion"

// One column per six hours, grouped by day. The four rows total the same
// 612, 398, 164 and 62 orders as the dashboard's channel breakdown.
const channels = [
  { label: "Mobile app", color: "var(--bh-blue-500)", orders: [70, 82, 72, 92, 83, 114, 99] },
  { label: "Website", color: "var(--bh-blue-300)", orders: [41, 55, 51, 63, 57, 71, 60] },
  { label: "WhatsApp", color: "var(--bh-amber-300)", orders: [21, 20, 23, 24, 19, 32, 25] },
  { label: "Phone", color: "var(--bh-purple-300)", orders: [7, 10, 6, 9, 7, 13, 10] },
]
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const splits = [
  [.16, .27, .24, .33], [.18, .32, .21, .29], [.12, .28, .36, .24], [.22, .27, .19, .32],
  [.14, .37, .22, .27], [.2, .28, .31, .21], [.16, .23, .28, .33],
]
const totals = days.map((_, day) => channels.reduce((sum, { orders }) => sum + orders[day], 0))
const weeklyTotal = totals.reduce((sum, value) => sum + value, 0)
const selectedDay = 5

export const FilmTime = React.createContext(0)

export function OrderCount() {
  const t = React.useContext(FilmTime)
  const value = weeklyTotal - Math.round(totals[6] * (1 - out(t, 2.16, 3.48)))
  return <span className="tabular-nums">{value.toLocaleString("en-US")}</span>
}

function Legend({ detail = false }: { detail?: boolean }) {
  return (
    <div className={detail ? "grid gap-2" : "flex justify-center gap-5"}>
      {channels.map(({ label, color, orders }) => (
        <div className="flex items-center gap-2" key={label}>
          <span className="size-2 rounded-full" style={{ background: color }} />
          <span className="text-[var(--bh-content-subtle)]">{label}</span>
          {detail && <span className="ms-auto font-medium">{orders[selectedDay]}</span>}
        </div>
      ))}
    </div>
  )
}

// Precompute the chart geometry. Only the entrance and hover change per frame.
const columns = splits.map((parts, day) => parts.map((part, slot) => (
  <div className="store-column" key={slot} style={{ height: totals[day] * part * 2.8 }}>
    {channels.map(({ label, color, orders }) => (
      <span key={label} style={{ background: color, flexGrow: orders[day] }} />
    ))}
  </div>
)))

export function OrdersChart() {
  const t = React.useContext(FilmTime)
  const detail = hold(t, 4.72, 6.48)
  return (
    <div className="store-chart bh-text-body-xs-regular">
      {[0, 20, 40, 60, 80].map(value => (
        <div key={value} className="store-grid-line" style={{ top: 236 - value * 2.8 }}>
          <span>{value}</span>
        </div>
      ))}
      {days.map((day, i) => (
        <div key={day} className="store-day" style={{ left: 36 + i * 140 }}>
          <div className="store-highlight" style={{ opacity: i === selectedDay ? detail : 0 }} />
          {columns[i].map((column, j) => {
            const start = -.65 + (i * 4 + j) * .067
            return (
              <div key={j} style={{
                transform: `scaleY(${out(t, start, start + 1.16)})`,
                transformOrigin: "bottom",
                opacity: i === selectedDay ? 1 : 1 - .56 * detail,
              }}>
                {column}
              </div>
            )
          })}
          <span>{day}, {i + 2} Mar</span>
        </div>
      ))}
      <Legend />
      {detail > 0 && (
        <div className="store-tooltip" style={{
          opacity: detail,
          transform: `translateY(${(1 - detail) * 12}px) scale(${.94 + .06 * detail})`,
        }}>
          <div className="mb-3 flex justify-between border-b border-[var(--bh-border-subtle)] pb-2 font-medium">
            <span>Sat, 7 Mar</span>
            <span>{totals[selectedDay]} orders</span>
          </div>
          <Legend detail />
        </div>
      )}
    </div>
  )
}
