import * as React from "react"
import {
  Add as AddIcon,
  ArrowBack as ArrowBackIcon,
  ArrowUpward as ArrowUpwardIcon,
  Cloud as CloudIcon,
  Database as DatabaseIcon,
  Hexagon as HexagonIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DataChart } from "@/components/ui/data-chart"
import { Divider } from "@/components/ui/divider"
import { Input } from "@/components/ui/input"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Radio } from "@/components/ui/radio-group"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { Tag } from "@/components/ui/tag"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A board of onboarding widgets: API usage, a product picker, connected accounts, a referral question, active users and brand settings.",
  components: [
    "Badge",
    "Item",
    "Radio",
    "Button",
    "Divider",
    "Tag",
    "Data chart",
    "Input",
    "Select",
  ],
}

const cardClass =
  "flex flex-col overflow-hidden rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)]"

const requestBars = [14, 20, 26, 22, 32, 44, 36, 34, 30, 40]

const activeUsers = [
  { week: "W1", users: 40 },
  { week: "W2", users: 62 },
  { week: "W3", users: 52 },
  { week: "W4", users: 42 },
  { week: "W5", users: 47 },
  { week: "W6", users: 58 },
]

const sources = ["Search engine", "Social media", "Friend or family", "Advertisement", "Other"]

const products = [
  { id: "data-api", title: "Data API", description: "Access consented customer data.", icon: <CloudIcon /> },
  { id: "data-holder", title: "Data Holder", description: "Expose and share customer data.", icon: <DatabaseIcon /> },
]

const connections = [
  { name: "Commonwealth Bank", scope: "Accounts · Transactions", logo: new URL("../../../../lib/brands/commbank.svg", import.meta.url).href },
  { name: "AGL Energy", scope: "Usage · Billing", logo: new URL("../../../../lib/brands/agl.svg", import.meta.url).href },
]

const primarySwatches = ["--bh-bg-neutral-bold", "--bh-bg-accent-purple-default", "--bh-bg-accent-red-default", "--bh-bg-accent-green-default"]
const accentSwatches = ["--bh-bg-accent-purple-default", "--bh-bg-accent-amber-default", "--bh-bg-accent-red-default", "--bh-bg-accent-green-default"]

function Swatches({ colors, label }: { colors: string[]; label: string }) {
  const [picked, setPicked] = React.useState(colors[0])
  return (
    <div aria-label={label} className="flex shrink-0 items-center gap-[var(--bh-space-sm-6)]" role="radiogroup">
      {colors.map((color) => (
        <button
          key={color}
          aria-checked={picked === color}
          aria-label={color.replace("--bh-bg-", "").replace("-default", "")}
          className="size-5 rounded-[var(--bh-radius-md-6)] outline-offset-0 data-[picked=true]:outline-2 data-[picked=true]:outline-[var(--bh-border-focus)] data-[picked=true]:outline-solid"
          data-picked={picked === color}
          onClick={() => setPicked(color)}
          role="radio"
          style={{ background: `var(${color})` }}
          type="button"
        />
      ))}
    </div>
  )
}

function FieldSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-[var(--bh-space-md-8)] p-[var(--bh-space-3xl-16)]">
      <p className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">{label}</p>
      {children}
    </div>
  )
}

export function Screen() {
  const [picked, setPicked] = React.useState<string[]>(["Search engine", "Advertisement"])
  const spec = React.useMemo(
    () => ({
      categoryKey: "week",
      curve: "linear" as const,
      data: activeUsers,
      family: "area" as const,
      legend: false,
      series: [{ key: "users", label: "Active users", variant: "gradient" as const }],
    }),
    []
  )

  return (
    <main className={`${blockClass} flex flex-wrap min-h-full flex-1 justify-center gap-[var(--bh-space-3xl-16)] bg-[var(--bh-bg-subtle)] p-[clamp(12px,3%,48px)]`}>
      <div className="flex w-[352px] flex-col gap-[var(--bh-space-3xl-16)] max-w-full">
        <section aria-label="API requests" className={cardClass}>
          <div className="flex items-end p-[var(--bh-space-3xl-16)]">
            <div className="flex flex-1 flex-col gap-[var(--bh-space-xl-12)]">
              <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">API requests</p>
              <div className="flex flex-col gap-[var(--bh-space-xs-4)]">
                <div className="flex items-center gap-[var(--bh-space-md-8)] flex-wrap">
                  <p className="m-0 bh-text-heading-lg-medium text-[var(--bh-content-default)]">12.4M</p>
                  <Badge badgeStyle="light" color="green" size="sm" type="leading-icon">
                    <ArrowUpwardIcon aria-hidden="true" />
                    1%
                  </Badge>
                </div>
                <p className="m-0 bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">vs. 11.4M</p>
              </div>
            </div>
            <div className="flex w-[108px] flex-col items-center gap-[var(--bh-space-md-8)]">
              <div aria-hidden="true" className="flex h-11 items-end gap-[var(--bh-space-xxs-2)]">
                {requestBars.map((height, index) => (
                  <span
                    key={index}
                    className={`w-[9px] rounded-[var(--bh-radius-xs-2)] ${index === requestBars.length - 1 ? "bg-[var(--bh-bg-brand-default)]" : "bg-[var(--bh-bg-brand-soft)]"}`}
                    style={{ height }}
                  />
                ))}
              </div>
              <p className="m-0 bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">7 days</p>
            </div>
          </div>
        </section>

        <section aria-label="Pick a product" className={cardClass}>
          {products.map((product, index) => (
            <React.Fragment key={product.id}>
              {index > 0 && <Divider className="w-full" />}
              <Item asChild size="md">
                <label>
                  <ItemMedia variant="tile">{product.icon}</ItemMedia>
                  <ItemContent>
                    <ItemTitle>{product.title}</ItemTitle>
                    <ItemDescription>{product.description}</ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <Radio defaultChecked={index === 0} name="onboarding-product" value={product.id} />
                  </ItemActions>
                </label>
              </Item>
            </React.Fragment>
          ))}
          <div className="px-[var(--bh-space-3xl-16)] pt-[var(--bh-space-xs-4)] pb-[var(--bh-space-3xl-16)]">
            <Button className="w-full" size="md">
              Start with Data API
            </Button>
          </div>
          <div className="flex items-center justify-between border-t border-[var(--bh-border-subtle)] bg-[var(--bh-bg-subtle)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-md-8)] flex-wrap gap-2">
            <Button size="sm" variant="ghost">
              <ArrowBackIcon aria-hidden="true" data-icon="inline-start" />
              Back
            </Button>
            <Button size="sm" variant="ghost">
              Skip for now
            </Button>
          </div>
        </section>

        <section aria-labelledby="connections-title" className={cardClass}>
          <div className="flex items-center justify-between border-b border-[var(--bh-border-subtle)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-xl-12)] flex-wrap gap-2">
            <h2 className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]" id="connections-title">
              Your connections
            </h2>
            <Button size="sm" variant="secondary">
              View all
            </Button>
          </div>
          {connections.map((connection, index) => (
            <React.Fragment key={connection.name}>
              {index > 0 && <Divider className="w-full" />}
              <Item size="md">
                <img alt="" src={connection.logo} className="size-10 shrink-0 rounded-lg bg-[var(--bh-bg-always-white)] object-contain p-1 shadow-[var(--elevation-01)]" />
                <ItemContent>
                  <ItemTitle>{connection.name}</ItemTitle>
                  <ItemDescription>{connection.scope}</ItemDescription>
                </ItemContent>
                <ItemActions>
                  <span className="bh-text-body-xs-medium text-[var(--bh-content-success-default)]">Active</span>
                </ItemActions>
              </Item>
            </React.Fragment>
          ))}
        </section>

        <section aria-label="Theme preview" className={cardClass}>
          <div className="flex h-[220px] items-center justify-center bg-[var(--bh-bg-subtle)]">
            <div
              aria-hidden="true"
              className="flex w-[280px] flex-col gap-[var(--bh-space-xl-12)] rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[var(--bh-space-3xl-16)] shadow-[var(--elevation-02)] max-w-full"
            >
              {[
                { accent: "bg-[var(--bh-bg-brand-default)]", widths: [200, 140] },
                { accent: "bg-[var(--bh-bg-danger-default)]", widths: [170, 120] },
              ].map((row) => (
                <div key={row.accent} className="flex flex-col gap-[var(--bh-space-sm-6)]">
                  <span className={`h-1 w-10 rounded-[var(--bh-radius-full)] ${row.accent}`} />
                  <span className="h-2 rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-muted)]" style={{ width: row.widths[0] }} />
                  <span className="h-1.5 rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-muted)]" style={{ width: row.widths[1] }} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <div className="flex w-[352px] flex-col gap-[var(--bh-space-3xl-16)] max-w-full">
        <section aria-labelledby="source-title" className={cardClass}>
          <div className="flex flex-col items-center gap-[var(--bh-space-xl-12)] px-[var(--bh-space-lg-10)] py-[var(--bh-space-4xl-20)]">
            <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]" id="source-title">
              Where did you hear about us?
            </p>
            <div className="flex max-w-full flex-col items-center gap-[var(--bh-space-md-8)]">
              {[sources.slice(0, 2), sources.slice(2)].map((row) => (
                <div key={row[0]} className="flex flex-wrap justify-center items-center gap-[var(--bh-space-md-8)]">
                  {row.map((source) => {
                    const active = picked.includes(source)
                    return (
                      <Tag
                        key={source}
                        asChild
                        size="md"
                        state={active ? "active" : "default"}
                        className="px-[calc(var(--bh-space-xl-12)-var(--bh-border-width-default))]"
                      >
                        <button
                          aria-pressed={active}
                          onClick={() =>
                            setPicked((current) =>
                              active ? current.filter((entry) => entry !== source) : [...current, source]
                            )
                          }
                          type="button"
                        >
                          {source}
                        </button>
                      </Tag>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-label="Active users" className={cardClass}>
          <div className="flex flex-col gap-[var(--bh-space-xl-12)] p-[var(--bh-space-3xl-16)]">
            <div className="flex items-center justify-between">
              <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">Active users</p>
              <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">4 weeks</p>
            </div>
            <div className="flex flex-col gap-[var(--bh-space-xs-4)]">
              <div className="flex items-center gap-[var(--bh-space-md-8)]">
                <p className="m-0 bh-text-heading-lg-medium text-[var(--bh-content-default)]">7,312</p>
                <Badge badgeStyle="light" color="green" size="sm" type="leading-icon">
                  <ArrowUpwardIcon aria-hidden="true" />
                  2.46%
                </Badge>
              </div>
              <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">254 new users this period</p>
            </div>
            <DataChart className="w-full" label="Active users over four weeks" spec={spec} style={{ height: 130 }} />
          </div>
        </section>

        <section aria-label="Brand settings" className={cardClass}>
          <div className="flex flex-col gap-[var(--bh-space-md-8)] p-[var(--bh-space-3xl-16)]">
            <p className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">Logos</p>
            <div className="flex items-center gap-[var(--bh-space-md-8)]">
              <Item className="p-0" size="lg">
                <ItemMedia variant="tile">
                  <HexagonIcon />
                </ItemMedia>
              </Item>
              <Item className="p-0" size="lg">
                <ItemMedia variant="tile">
                  <AddIcon />
                </ItemMedia>
              </Item>
            </div>
          </div>
          <Divider className="w-full" />
          <FieldSection label="Name">
            <Input aria-label="Name" className="w-full" defaultValue="Banha Labs" size="sm" state="filled" variant="soft" />
          </FieldSection>
          <Divider className="w-full" />
          <FieldSection label="Primary color">
            <div className="flex items-center gap-[var(--bh-space-xl-12)] @max-sm/block:flex-wrap">
              <Swatches colors={primarySwatches} label="Primary color" />
              <Input aria-label="Primary color hex" className="w-full" defaultValue="#111827" size="sm" state="filled" variant="soft" />
            </div>
          </FieldSection>
          <Divider className="w-full" />
          <FieldSection label="Accent color">
            <div className="flex items-center gap-[var(--bh-space-xl-12)] @max-sm/block:flex-wrap">
              <Swatches colors={accentSwatches} label="Accent color" />
              <Input aria-label="Accent color hex" className="w-full" defaultValue="#C773FB" size="sm" state="filled" variant="soft" />
            </div>
          </FieldSection>
          <Divider className="w-full" />
          <FieldSection label="Corner radius">
            <Select aria-label="Corner radius" className="w-full" size="sm" state="filled" value="Medium" variant="soft">
              <SelectMenuItem label="Small" />
              <SelectMenuItem label="Medium" selected />
              <SelectMenuItem label="Large" />
            </Select>
          </FieldSection>
        </section>
      </div>
    </main>
  )
}
