import * as React from "react"

import { accordionTokenNames } from "../../accordion-spec"
import { avatarTokenNames } from "../../avatar-spec"
import { badgeTokenNames } from "../../badge-spec"
import { buttonGroupTokenNames } from "../../button-group-spec"
import { tokenNames } from "../../button-spec"
import { socialButtonTokenNames } from "../../social-button-spec"
import {
  CheckboxTokenTable,
  DividerTokenTable,
  RadioCardTokenTable,
  SelectTokenTable,
  TagTokenTable,
  TextareaTokenTable,
  TokenReadout,
} from "./token-tables"
import type {
  AccordionMetric,
  AuditMetric,
  AvatarMetric,
  BadgeMetric,
  ButtonGroupMetric,
  CheckboxMetric,
  DividerMetric,
  MenuMetric,
  RadioCardMetric,
  SelectMetric,
  SocialButtonMetric,
  TagMetric,
  TextareaMetric,
} from "./types"

export function AuditTable({ metrics }: { metrics: AuditMetric[] }) {
  return (
    <div className="overflow-hidden rounded-md border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[960px] text-sm">
          <thead className="bg-muted text-muted-foreground">
            <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
              <th>Variant</th>
              <th>Size</th>
              <th>Height</th>
              <th>Padding inline</th>
              <th>Radius</th>
              <th>Gap</th>
              <th>Font family</th>
              <th>Font size</th>
              <th>Weight</th>
              <th>Line height</th>
              <th>Letter spacing</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {metrics.map((metric) => (
              <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                <td className="font-medium">{metric.variant}</td>
                <td>{metric.size}</td>
                <td>{metric.height}</td>
                <td>{metric.paddingInline}</td>
                <td>{metric.radius}</td>
                <td>{metric.gap}</td>
                <td className="max-w-[12rem] truncate text-muted-foreground">
                  {metric.fontFamily}
                </td>
                <td>{metric.fontSize}</td>
                <td>{metric.fontWeight}</td>
                <td>{metric.lineHeight}</td>
                <td>{metric.letterSpacing}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function BadgeAudit({
  metrics,
  tokens,
}: {
  metrics: BadgeMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Style</th>
                <th>Color</th>
                <th>Type</th>
                <th>Number</th>
                <th>Size</th>
                <th>Height</th>
                <th>Padding inline</th>
                <th>Radius</th>
                <th>Gap</th>
                <th>Font</th>
                <th>Stroke</th>
                <th>Shadow</th>
                <th>Dir</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.style}</td>
                  <td>{metric.color}</td>
                  <td>{metric.type}</td>
                  <td>{metric.number}</td>
                  <td>{metric.size}</td>
                  <td>{metric.height}</td>
                  <td>{metric.paddingInline}</td>
                  <td>{metric.radius}</td>
                  <td>{metric.gap}</td>
                  <td>{metric.font}</td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.border}
                  </td>
                  <td className="max-w-[16rem] truncate text-muted-foreground">
                    {metric.shadow}
                  </td>
                  <td>{metric.direction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-md border border-border bg-card p-4">
        <h3 className="text-sm font-semibold">Badge Tokens</h3>
        <div className="mt-4 grid gap-2">
          {badgeTokenNames.map((token) => (
            <div
              key={token}
              className="grid grid-cols-[10rem_minmax(0,1fr)] gap-3 text-xs"
            >
              <span className="font-medium">{token}</span>
              <span className="truncate text-muted-foreground" title={tokens[token]}>
                {tokens[token] || "-"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function TagAudit({
  metrics,
  tokens,
}: {
  metrics: TagMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1080px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Type</th>
                <th>State</th>
                <th>Size</th>
                <th>Close</th>
                <th>Height</th>
                <th>Padding inline</th>
                <th>Radius</th>
                <th>Gap</th>
                <th>Font</th>
                <th>Border</th>
                <th>Background</th>
                <th>Color</th>
                <th>Dir</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.type}</td>
                  <td>{metric.state}</td>
                  <td>{metric.size}</td>
                  <td>{metric.close}</td>
                  <td>{metric.height}</td>
                  <td>{metric.paddingInline}</td>
                  <td>{metric.radius}</td>
                  <td>{metric.gap}</td>
                  <td>{metric.font}</td>
                  <td className="max-w-[14rem] truncate text-muted-foreground">
                    {metric.border}
                  </td>
                  <td className="max-w-[14rem] truncate text-muted-foreground">
                    {metric.background}
                  </td>
                  <td className="max-w-[14rem] truncate text-muted-foreground">
                    {metric.color}
                  </td>
                  <td>{metric.direction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <TagTokenTable tokens={tokens} />
    </div>
  )
}

export function AccordionAudit({
  metrics,
  tokens,
}: {
  metrics: AccordionMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[960px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Variant</th>
                <th>Size</th>
                <th>Gap</th>
                <th>Trigger height</th>
                <th>Padding inline</th>
                <th>Padding block</th>
                <th>Radius</th>
                <th>Font</th>
                <th>Content block</th>
                <th>Line height</th>
                <th>Item shadow</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.variant}</td>
                  <td>{metric.size}</td>
                  <td>{metric.itemGap}</td>
                  <td>{metric.triggerHeight}</td>
                  <td>{metric.triggerPaddingInline}</td>
                  <td>{metric.triggerPaddingBlock}</td>
                  <td>{metric.triggerRadius}</td>
                  <td>{metric.triggerFont}</td>
                  <td>{metric.contentPaddingBlock}</td>
                  <td>{metric.contentLineHeight}</td>
                  <td className="max-w-[18rem] truncate text-muted-foreground">
                    {metric.itemShadow}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-md border border-border bg-card p-4">
        <h3 className="text-sm font-semibold">Accordion Tokens</h3>
        <div className="mt-4 grid gap-2">
          {accordionTokenNames.map((token) => (
            <div
              key={token}
              className="grid grid-cols-[10rem_minmax(0,1fr)] gap-3 text-xs"
            >
              <span className="font-medium">{token}</span>
              <span className="truncate text-muted-foreground" title={tokens[token]}>
                {tokens[token] || "-"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function TokenPanel({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Token Snapshot</h3>
      <div className="mt-4 grid gap-2">
        {tokenNames.map((token) => (
          <div key={token} className="grid grid-cols-[8rem_minmax(0,1fr)] gap-3 text-xs">
            <span className="font-medium">{token}</span>
            <span className="truncate text-muted-foreground" title={tokens[token]}>
              {tokens[token] || "-"}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function AvatarAudit({
  metrics,
  tokens,
}: {
  metrics: AvatarMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Avatar size</th>
                <th>Width</th>
                <th>Height</th>
                <th>Radius</th>
                <th>Fallback font</th>
                <th>Badge size</th>
                <th>Badge shadow</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.size}</td>
                  <td>{metric.width}</td>
                  <td>{metric.height}</td>
                  <td>{metric.radius}</td>
                  <td>
                    {metric.fallbackFont} / {metric.fallbackWeight}
                  </td>
                  <td>{metric.badgeSize}</td>
                  <td className="max-w-[18rem] truncate text-muted-foreground">
                    {metric.badgeShadow}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-md border border-border bg-card p-4">
        <h3 className="text-sm font-semibold">Avatar Tokens</h3>
        <div className="mt-4 grid gap-2">
          {avatarTokenNames.map((token) => (
            <div
              key={token}
              className="grid grid-cols-[9rem_minmax(0,1fr)] gap-3 text-xs"
            >
              <span className="font-medium">{token}</span>
              <span className="truncate text-muted-foreground" title={tokens[token]}>
                {tokens[token] || "-"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function SocialButtonAudit({
  metrics,
  tokens,
}: {
  metrics: SocialButtonMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1120px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Platform</th>
                <th>Variant</th>
                <th>Size</th>
                <th>State</th>
                <th>Width</th>
                <th>Height</th>
                <th>Padding inline</th>
                <th>Radius</th>
                <th>Gap</th>
                <th>Font</th>
                <th>Border</th>
                <th>Background</th>
                <th>Shadow</th>
                <th>Dir</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.platform}</td>
                  <td>{metric.variant}</td>
                  <td>{metric.size}</td>
                  <td>{metric.state}</td>
                  <td>{metric.width}</td>
                  <td>{metric.height}</td>
                  <td>{metric.paddingInline}</td>
                  <td>{metric.radius}</td>
                  <td>{metric.gap}</td>
                  <td>{metric.font}</td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.border}
                  </td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.background}
                  </td>
                  <td className="max-w-[20rem] truncate text-muted-foreground">
                    {metric.shadow}
                  </td>
                  <td>{metric.direction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-md border border-border bg-card p-4">
        <h3 className="text-sm font-semibold">Social Button Tokens</h3>
        <div className="mt-4 grid gap-2">
          {socialButtonTokenNames.map((token) => (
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
    </div>
  )
}

export function TextareaAudit({
  metrics,
  tokens,
}: {
  metrics: TextareaMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1120px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Mode</th>
                <th>State</th>
                <th>Dir</th>
                <th>Width</th>
                <th>Surface height</th>
                <th>Padding</th>
                <th>Radius</th>
                <th>Border</th>
                <th>Background</th>
                <th>Shadow</th>
                <th>Font</th>
                <th>Helper color</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.mode}</td>
                  <td>{metric.state}</td>
                  <td>{metric.direction}</td>
                  <td>{metric.width}</td>
                  <td>{metric.surfaceHeight}</td>
                  <td>{metric.padding}</td>
                  <td>{metric.radius}</td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.border}
                  </td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.background}
                  </td>
                  <td className="max-w-[20rem] truncate text-muted-foreground">
                    {metric.shadow}
                  </td>
                  <td>{metric.font}</td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.helperColor}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <TextareaTokenTable tokens={tokens} />
    </div>
  )
}

export function ButtonGroupAudit({
  metrics,
  tokens,
}: {
  metrics: ButtonGroupMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1080px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Mode</th>
                <th>Size</th>
                <th>Dir</th>
                <th>Width</th>
                <th>Height</th>
                <th>Item width</th>
                <th>Item padding</th>
                <th>Item gap</th>
                <th>Radius</th>
                <th>Border</th>
                <th>Background</th>
                <th>Divider</th>
                <th>Shadow</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.mode}</td>
                  <td>{metric.size}</td>
                  <td>{metric.direction}</td>
                  <td>{metric.width}</td>
                  <td>{metric.height}</td>
                  <td>{metric.itemWidth}</td>
                  <td>{metric.itemPaddingInline}</td>
                  <td>{metric.itemGap}</td>
                  <td>{metric.radius}</td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.border}
                  </td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.background}
                  </td>
                  <td>{metric.divider}</td>
                  <td className="max-w-[20rem] truncate text-muted-foreground">
                    {metric.shadow}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-md border border-border bg-card p-4">
        <h3 className="text-sm font-semibold">Button Group Tokens</h3>
        <div className="mt-4 grid gap-2">
          {buttonGroupTokenNames.map((token) => (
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
    </div>
  )
}

export function RadioCardAudit({
  metrics,
  tokens,
}: {
  metrics: RadioCardMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1160px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Type</th>
                <th>State</th>
                <th>Dir</th>
                <th>Width</th>
                <th>Height</th>
                <th>Padding</th>
                <th>Radius</th>
                <th>Background</th>
                <th>Shadow</th>
                <th>Layout gap</th>
                <th>Indicator</th>
                <th>Label font</th>
                <th>Description font</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.type}</td>
                  <td>{metric.state}</td>
                  <td>{metric.direction}</td>
                  <td>{metric.width}</td>
                  <td>{metric.height}</td>
                  <td>{metric.padding}</td>
                  <td>{metric.radius}</td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.background}
                  </td>
                  <td className="max-w-[20rem] truncate text-muted-foreground">
                    {metric.shadow}
                  </td>
                  <td>{metric.layoutGap}</td>
                  <td>{metric.indicator}</td>
                  <td>{metric.labelFont}</td>
                  <td>{metric.descriptionFont}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <RadioCardTokenTable tokens={tokens} />
    </div>
  )
}

export function CheckboxAudit({
  metrics,
  tokens,
}: {
  metrics: CheckboxMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1040px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Slot</th>
                <th>State</th>
                <th>Checked</th>
                <th>Width</th>
                <th>Height</th>
                <th>Control</th>
                <th>Radius</th>
                <th>Control bg</th>
                <th>Control border</th>
                <th>Surface</th>
                <th>Shadow</th>
                <th>Font</th>
                <th>Dir</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.slot}</td>
                  <td>{metric.state}</td>
                  <td>{metric.checked}</td>
                  <td>{metric.width}</td>
                  <td>{metric.height}</td>
                  <td>{metric.controlSize}</td>
                  <td>{metric.controlRadius}</td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.controlBackground}
                  </td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.controlBorder}
                  </td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.surfaceBackground}
                  </td>
                  <td className="max-w-[18rem] truncate text-muted-foreground">
                    {metric.shadow}
                  </td>
                  <td>{metric.font}</td>
                  <td>{metric.direction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <CheckboxTokenTable tokens={tokens} />
    </div>
  )
}

export function DividerAudit({
  metrics,
  tokens,
}: {
  metrics: DividerMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Direction</th>
                <th>Type</th>
                <th>Width</th>
                <th>Height</th>
                <th>Color</th>
                <th>Image</th>
                <th>Role</th>
                <th>Orientation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.direction}</td>
                  <td>{metric.type}</td>
                  <td>{metric.width}</td>
                  <td>{metric.height}</td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.color}
                  </td>
                  <td className="max-w-[20rem] truncate text-muted-foreground">
                    {metric.image}
                  </td>
                  <td>{metric.role}</td>
                  <td>{metric.orientation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <DividerTokenTable tokens={tokens} />
    </div>
  )
}

export function MenuAudit({
  metrics,
  tokens,
}: {
  metrics: MenuMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1120px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Kind</th>
                <th>State</th>
                <th>Dir</th>
                <th>Width</th>
                <th>Height</th>
                <th>Content</th>
                <th>Padding</th>
                <th>Radius</th>
                <th>Gap</th>
                <th>Title font</th>
                <th>Meta font</th>
                <th>Shadow</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.kind}</td>
                  <td>{metric.state}</td>
                  <td>{metric.direction}</td>
                  <td>{metric.width}</td>
                  <td>{metric.height}</td>
                  <td>{metric.contentHeight}</td>
                  <td>{metric.contentPadding}</td>
                  <td>{metric.contentRadius}</td>
                  <td>{metric.contentGap}</td>
                  <td>{metric.titleFont}</td>
                  <td>{metric.metaFont}</td>
                  <td className="max-w-[20rem] truncate text-muted-foreground">
                    {metric.shadow}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-md border border-border bg-card p-4">
        <h3 className="text-sm font-semibold">Menu Tokens</h3>
        <TokenReadout
          rows={[
            ["--bh-menu-width", tokens["--bh-menu-width"] || "-"],
            ["--bh-menu-radius", tokens["--bh-menu-radius"] || "-"],
            ["--bh-menu-item-radius", tokens["--bh-menu-item-radius"] || "-"],
            ["--bh-menu-item-gap", tokens["--bh-menu-item-gap"] || "-"],
            ["--bh-menu-leading-icon-size", tokens["--bh-menu-leading-icon-size"] || "-"],
            ["--bh-menu-trailing-icon-size", tokens["--bh-menu-trailing-icon-size"] || "-"],
            ["--shadow-menu", tokens["--shadow-menu"] || "-"],
          ]}
        />
      </div>
    </div>
  )
}

export function SelectAudit({
  metrics,
  tokens,
}: {
  metrics: SelectMetric[]
  tokens: Record<string, string>
}) {
  return (
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1240px] text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
                <th>Variant</th>
                <th>State</th>
                <th>Size</th>
                <th>Dir</th>
                <th>Trigger height</th>
                <th>Trigger padding</th>
                <th>Radius</th>
                <th>Border</th>
                <th>Background</th>
                <th>Trigger shadow</th>
                <th>Value font</th>
                <th>Menu radius</th>
                <th>Menu shadow</th>
                <th>Item height</th>
                <th>Item padding</th>
                <th>Item gap</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {metrics.map((metric) => (
                <tr key={metric.key} className="[&>td]:px-3 [&>td]:py-2">
                  <td className="font-medium">{metric.variant}</td>
                  <td>{metric.state}</td>
                  <td>{metric.size}</td>
                  <td>{metric.direction}</td>
                  <td>{metric.triggerHeight}</td>
                  <td>{metric.triggerPadding}</td>
                  <td>{metric.triggerRadius}</td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.triggerBorder}
                  </td>
                  <td className="max-w-[12rem] truncate text-muted-foreground">
                    {metric.triggerBackground}
                  </td>
                  <td className="max-w-[20rem] truncate text-muted-foreground">
                    {metric.triggerShadow}
                  </td>
                  <td>{metric.valueFont}</td>
                  <td>{metric.menuRadius}</td>
                  <td className="max-w-[20rem] truncate text-muted-foreground">
                    {metric.menuShadow}
                  </td>
                  <td>{metric.itemHeight}</td>
                  <td>{metric.itemPadding}</td>
                  <td>{metric.itemGap}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <SelectTokenTable tokens={tokens} />
    </div>
  )
}
