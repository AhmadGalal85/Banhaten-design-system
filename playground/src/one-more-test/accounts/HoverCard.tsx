import * as React from "react"
import {
  Bolt as BoltIcon,
  CalendarToday as CalendarTodayIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  Group as GroupIcon,
  LocationOn as LocationOnIcon,
  Mail as MailIcon,
  Stacks as StacksIcon,
  SubdirectoryArrowRight as SubdirectoryArrowRightIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { type Account, formatArr, owners, stageTone, stages } from "../data"
import { FitBars, Initials, Logo, StageTag } from "../parts"
import { extraFor } from "./extra"

/** Card height in CSS pixels, to flip it above rows near the bottom of the window. */
export const HOVER_CARD_H = 564

/** Preview card shown while the pointer rests on an account name. */
export function HoverCard({
  account,
  style,
  onOpen,
  onAskCopilot,
  onPointerEnter,
  onPointerLeave,
}: {
  account: Account
  style: React.CSSProperties
  onOpen: () => void
  onAskCopilot: () => void
  onPointerEnter: () => void
  onPointerLeave: () => void
}) {
  const extra = extraFor(account.slug)
  const step = stages.indexOf(account.stage)
  const closed = extra.close.startsWith("Closed")
  const points = extra.trend.map((value, index) => [index * (194 / 11), 44 - value * 40] as const)
  const line = points.map(([x, y], index) => `${index ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ")
  return (
    <div
      className="omt-hc"
      role="dialog"
      aria-label={`${account.name} preview`}
      style={style}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
    >
      <div className="omt-hc-head">
        <Logo account={account} size="lg" />
        <div className="omt-hc-id">
          <div className="omt-hc-name">{account.name}</div>
          <div className="omt-hc-domain">
            {account.domain} · {extra.industry}
          </div>
        </div>
        <StageTag stage={account.stage} />
      </div>

      <div className="omt-hc-facts">
        <span className="omt-hc-fact">
          <LocationOnIcon className="omt-icon omt-icon--xs" aria-hidden="true" />
          {extra.city}
        </span>
        <span className="omt-hc-fact">
          <GroupIcon className="omt-icon omt-icon--xs" aria-hidden="true" />
          {extra.size}
        </span>
        <span className="omt-hc-fact">
          <StacksIcon className="omt-icon omt-icon--xs" aria-hidden="true" />
          {extra.seats} seats
        </span>
      </div>

      <div className="omt-hc-progress">
        <span className="omt-hc-steps" data-stage={stageTone[account.stage]} aria-hidden="true">
          {stages.map((stage, index) => (
            <span key={stage} className="omt-hc-step" data-on={index <= step ? "" : undefined} />
          ))}
        </span>
        <span className="omt-hc-close">
          <CalendarTodayIcon className="omt-icon omt-icon--xs" aria-hidden="true" />
          {closed ? extra.close : `Close ${extra.close}`}
        </span>
      </div>

      <div className="omt-hc-arr">
        <div className="omt-hc-arr-text">
          <div className="omt-hc-label">ARR</div>
          <div className="omt-hc-arr-value">{formatArr(account.arr)}</div>
          <div className="omt-hc-growth">
            +{extra.growth}% <span>vs last qtr</span>
          </div>
        </div>
        <svg className="omt-hc-spark" viewBox="0 0 194 44" preserveAspectRatio="none" aria-hidden="true">
          <path className="omt-hc-spark-area" d={`${line} L194 44 L0 44 Z`} />
          <path className="omt-hc-spark-line" d={line} />
        </svg>
      </div>

      <div className="omt-hc-trio">
        <div>
          <div className="omt-hc-label">Owner</div>
          <div className="omt-hc-trio-value">
            <Initials owner={account.owner} />
            {owners[account.owner].first}
          </div>
        </div>
        <div>
          <div className="omt-hc-label">Fit</div>
          <div className="omt-hc-trio-value">
            {account.score}
            <FitBars score={account.score} />
          </div>
        </div>
        <div>
          <div className="omt-hc-label">Last touch</div>
          <div className="omt-hc-trio-value omt-hc-subtle">{account.touched}</div>
        </div>
      </div>

      <div className="omt-hc-section">
        <div className="omt-hc-caption">People</div>
        <div className="omt-hc-person">
          <span className="omt-hc-avatar" data-tone={extra.champion.tone} aria-hidden="true">
            {extra.champion.initials}
          </span>
          <div>
            <div className="omt-hc-person-name">{extra.champion.name}</div>
            <div className="omt-hc-domain">{extra.champion.role}</div>
          </div>
          {extra.others.length ? (
            <span className="omt-hc-others" aria-label={`${extra.others.length} more people`}>
              {extra.others.map((initials) => (
                <span key={initials} className="omt-hc-avatar omt-hc-avatar--sm" data-tone="amber">
                  {initials}
                </span>
              ))}
            </span>
          ) : null}
        </div>
      </div>

      {extra.signals.length ? (
        <div className="omt-hc-section">
          <div className="omt-hc-caption">Signals</div>
          <ul className="omt-hc-list">
            {extra.signals.map(([text, good]) => (
              <li key={text}>
                {good ? (
                  <CheckCircleIcon className="omt-icon omt-icon--sm omt-hc-good" aria-label="Positive" />
                ) : (
                  <ErrorIcon className="omt-icon omt-icon--sm omt-hc-risk" aria-label="Risk" />
                )}
                {text}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="omt-hc-section">
        <div className="omt-hc-caption">Latest</div>
        <ul className="omt-hc-list">
          <li>
            <MailIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
            <span className="omt-hc-grow">{extra.latest[0]}</span>
            <em>{extra.latest[1]}</em>
          </li>
          <li className="omt-hc-subtle">
            <SubdirectoryArrowRightIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
            {extra.next}
          </li>
        </ul>
      </div>

      <div className="omt-hc-actions">
        <button type="button" className="omt-hc-ask" onClick={onAskCopilot}>
          <BoltIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
          Ask Copilot
        </button>
        <button type="button" className="omt-hc-open" onClick={onOpen}>
          Open <span aria-hidden="true">↵</span>
        </button>
      </div>
    </div>
  )
}
