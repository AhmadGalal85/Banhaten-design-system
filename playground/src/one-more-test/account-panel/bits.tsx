import * as React from "react"
import {
  Bolt as BoltIcon,
  Call as CallIcon,
  Description as DescriptionIcon,
  Mail as MailIcon,
  Videocam as VideocamIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { type Account, stageTone } from "../data"
import type { Icon } from "../parts"
import { type ActivityKind, initialsOf, ticks } from "./details"

/** Small pieces shared by the side panel and the full view. */

export const activityIcon: Record<ActivityKind, Icon> = {
  email: MailIcon,
  call: CallIcon,
  meeting: VideocamIcon,
  note: DescriptionIcon,
  signal: BoltIcon,
}

/** Grey chip, as in the reference's company header. */
export function Chip({ children, tone }: { children: React.ReactNode; tone?: "warn" }) {
  return (
    <span className="omt-pa-chip" data-tone={tone}>
      {children}
    </span>
  )
}

export function StageChip({ stage }: { stage: Account["stage"] }) {
  return (
    <Chip>
      <span className="omt-pa-dot" data-stage={stageTone[stage]} aria-hidden="true" />
      {stage}
    </Chip>
  )
}

/** Eleven 4×8 segments, coloured by band. */
export function Ticks({ score }: { score: number }) {
  const { filled, band, bars } = ticks(score)
  return (
    <span className="omt-pa-ticks" data-band={band} role="img" aria-label={`${score} of 100`}>
      {Array.from({ length: bars }, (_, index) => (
        <span key={index} className="omt-pa-tick" data-on={index < filled ? "" : undefined} />
      ))}
    </span>
  )
}

/** Round person avatar; `tone` cycles through five tints like the reference. */
export function Avatar({ name, tone, size }: { name: string; tone: number; size?: "sm" | "md" | "lg" }) {
  return (
    <span className="omt-pa-av" data-tone={tone % 5} data-size={size} aria-hidden="true">
      {initialsOf(name)}
    </span>
  )
}

export function OwnerAvatar({ account, size = "xs" }: { account: Account; size?: "xs" | "sm" }) {
  return (
    <span className="omt-pa-oav" data-owner={account.owner} data-size={size} aria-hidden="true">
      {account.owner.toUpperCase()}
    </span>
  )
}
