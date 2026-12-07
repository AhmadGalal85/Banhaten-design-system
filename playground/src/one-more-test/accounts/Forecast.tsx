import * as React from "react"

import { type Account, type Stage, formatArr, stageTone, stages } from "../data"
import { StageDot } from "../parts"
import { forecastTotals, setAccountsState } from "./store"

const QUOTA = 450

/** Chart geometry in viewBox units (the reference's CSS pixels). */
const plot = { left: 39, right: 738, top: 41, bottom: 161, today: 409, nov: 248 }
const yFor = (thousands: number) => plot.bottom - (thousands / QUOTA) * (plot.bottom - plot.top)

/** Forecast panel: quota strip, a pipeline chart and win-probability sliders. */
export function Forecast({ rows, weights }: { rows: Account[]; weights: Record<Stage, number> }) {
  const { byStage, won, weighted } = forecastTotals(rows, weights)
  const scale = QUOTA * 1.0833
  const pct = (value: number) => `${Math.min(100, (value / scale) * 100).toFixed(2)}%`
  const endY = yFor(weighted)
  const wonY = yFor(won)
  const projection = `M${plot.today} ${wonY} C${plot.today + 120} ${wonY} ${plot.today + 190} ${endY} ${plot.right} ${endY}`
  const band = [
    `M${plot.today} ${wonY}`,
    `C${plot.today + 120} ${wonY} ${plot.today + 190} ${endY - 26} ${plot.right} ${endY - 26}`,
    `L${plot.right} ${endY + 26}`,
    `C${plot.today + 190} ${endY + 26} ${plot.today + 120} ${wonY} ${plot.today} ${wonY}`,
    "Z",
  ].join(" ")

  return (
    <section className="omt-fc" aria-label="Forecast">
      <dl className="omt-fc-stats">
        <div className="omt-fc-stat">
          <dt>Q4 quota</dt>
          <dd>{formatArr(QUOTA)}</dd>
        </div>
        <div className="omt-fc-stat">
          <dt>Closed won</dt>
          <dd>{formatArr(won)}</dd>
        </div>
        <div className="omt-fc-stat omt-fc-stat--wide">
          <dt>
            Weighted forecast
            <span className="omt-fc-pct">{Math.round((weighted / QUOTA) * 100)}% of quota</span>
          </dt>
          <dd className="omt-fc-big">{formatArr(weighted)}</dd>
          <dd
            className="omt-fc-bar"
            style={{ "--omt-won": pct(won), "--omt-weighted": pct(weighted), "--omt-quota": pct(QUOTA) } as React.CSSProperties}
          >
            <span className="omt-fc-bar-weighted" />
            <span className="omt-fc-bar-won" />
            <span className="omt-fc-bar-quota" />
          </dd>
        </div>
        <div className="omt-fc-stat">
          <dt>Gap to quota</dt>
          <dd>{weighted >= QUOTA ? `+${formatArr(weighted - QUOTA)}` : `−${formatArr(QUOTA - weighted)}`}</dd>
        </div>
      </dl>

      <div className="omt-fc-body">
        <svg className="omt-fc-chart" viewBox="0 0 818 184" role="img" aria-label={`Projected ${formatArr(weighted)} against a ${formatArr(QUOTA)} quota`}>
          {[450, 300, 150, 0].map((value) => (
            <g key={value}>
              {value ? <line className="omt-fc-grid" x1={plot.left} x2={plot.right} y1={yFor(value)} y2={yFor(value)} /> : null}
              <text className="omt-fc-axis" x={plot.left - 7} y={yFor(value) + 4} textAnchor="end">
                {value ? `$${value}k` : "0"}
              </text>
            </g>
          ))}
          <line className="omt-fc-base" x1={plot.left} x2={plot.right} y1={plot.bottom} y2={plot.bottom} />
          <line className="omt-fc-quota" x1={plot.left} x2={plot.right} y1={plot.top} y2={plot.top} />
          <text className="omt-fc-quota-label" x={plot.left + 7} y={plot.top - 7}>
            Quota $450k
          </text>
          <line className="omt-fc-today" x1={plot.today} x2={plot.today} y1={9} y2={plot.bottom} />
          <path className="omt-fc-band" d={band} />
          <path className="omt-fc-won" d={`M${plot.left} ${plot.bottom} H${plot.nov} V${wonY} H${plot.today}`} />
          <path className="omt-fc-projection" d={projection} />
          <circle className="omt-fc-dot" cx={plot.right} cy={endY} r={4} />
          {[
            ["Oct", plot.left + 2, "start"],
            ["Nov", 289, "middle"],
            ["Today", plot.today, "middle"],
            ["Dec", 519, "middle"],
          ].map(([label, x, anchor]) => (
            <text
              key={label}
              className={label === "Today" ? "omt-fc-axis omt-fc-axis--today" : "omt-fc-axis"}
              x={x}
              y={180}
              textAnchor={anchor as "start" | "middle"}
            >
              {label}
            </text>
          ))}
          <g className="omt-fc-tag" transform={`translate(765 ${endY - 10.5})`}>
            <rect width={52} height={21} rx={5} />
            <text x={26} y={14.5} textAnchor="middle">
              {formatArr(weighted)}
            </text>
          </g>
        </svg>

        <div className="omt-fc-probs">
          <h2 className="omt-fc-probs-title">Win probability by stage</h2>
          {stages
            .filter((stage) => stage !== "Closed won")
            .map((stage) => (
              <div key={stage} className="omt-fc-prob" data-stage={stageTone[stage]}>
                <div className="omt-fc-prob-row">
                  <StageDot stage={stage} />
                  <label htmlFor={`omt-fc-${stageTone[stage]}`}>{stage}</label>
                  <span className="omt-fc-prob-meta">
                    {byStage[stage].count} · {formatArr(byStage[stage].arr)}
                  </span>
                  <span className="omt-fc-prob-value">{weights[stage]}%</span>
                </div>
                <input
                  id={`omt-fc-${stageTone[stage]}`}
                  className="omt-range"
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={weights[stage]}
                  style={{ "--omt-fill": `${weights[stage]}%` } as React.CSSProperties}
                  onChange={(event) =>
                    setAccountsState((current) => ({ weights: { ...current.weights, [stage]: Number(event.target.value) } }))
                  }
                />
              </div>
            ))}
        </div>
      </div>
    </section>
  )
}
