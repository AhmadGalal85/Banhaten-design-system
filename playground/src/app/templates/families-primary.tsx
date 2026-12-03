import * as React from "react"
import {
  Check as CheckIcon,
  CreditCard as CreditCardIcon,
  Inventory as InventoryIcon,
  ShoppingBag as ShoppingBagIcon,
  StarsTwo as StarsTwoIcon,
  SwapVert as SwapVertIcon,
  TableView as TableViewIcon,
  VerifiedUser as VerifiedUserIcon,
  Wallet as WalletIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Alert } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardSurface } from "@/components/ui/card"
import { CheckboxField } from "@/components/ui/checkbox"
import { Divider } from "@/components/ui/divider"
import { InputOTP } from "@/components/ui/input-otp"
import { Progress } from "@/components/ui/progress"
import { Tabs } from "@/components/ui/tabs"

import type { TemplateDefinition } from "./catalog"
import {
  ActionPanel,
  MetricCard,
  MiniChart,
  PeopleRow,
  SearchField,
  SectionHeading,
  StatusIcon,
  TemplateForm,
  TemplateList,
  TemplateProgressList,
  ToggleList,
} from "./template-parts"

const productImageUrl = new URL(
  "../../../../registry/assets/images/art-01.jpg",
  import.meta.url
).href

type FamilyProps = { template: TemplateDefinition }

export function AuthenticationFamily({ template }: FamilyProps) {
  const { action, items, primaryValue, secondaryValue, variant } = template

  if (variant === 1) {
    return (
      <div className="bh-template-split">
        <CardSurface className="bh-template-feature-panel w-full [--bh-card-bg:var(--bh-bg-brand-subtle)] [--bh-card-border:var(--bh-border-brand-subtle)]">
          <Badge badgeStyle="light" color="blue">Secure workspace</Badge>
          <strong className="bh-template-display">{primaryValue}</strong>
          <p>{secondaryValue}</p>
          <TemplateProgressList items={items} values={[100, 84, 72]} />
        </CardSurface>
        <TemplateForm action={action} fields={items.slice(0, 2)} secondaryAction="Use SSO" />
      </div>
    )
  }

  if (variant === 2) {
    return (
      <div className="bh-template-split">
        <div className="grid content-center gap-[var(--bh-space-xl-12)]">
          <Badge badgeStyle="solid" color="green">{secondaryValue}</Badge>
          <strong className="bh-template-display">{primaryValue}</strong>
          <p className="m-0 text-[length:var(--bh-text-body-xs-regular-font-size)] text-[var(--bh-content-subtle)]">
            Create one account for projects, billing, and team access.
          </p>
          <Progress label="Profile setup" size="sm" value={35} />
        </div>
        <TemplateForm action={action} fields={items} secondaryAction="Already registered?" />
      </div>
    )
  }

  if (variant === 3) {
    return (
      <div className="mx-auto grid w-full max-w-[var(--bh-popover-lg-width)] gap-[var(--bh-space-xl-12)] text-center">
        <CardSurface className="bh-template-surface grid justify-items-center gap-[var(--bh-space-xl-12)]">
          <PeopleRow count={3} />
          <div>
            <strong className="bh-template-display block">{primaryValue}</strong>
            <span className="text-[length:var(--bh-text-body-xs-regular-font-size)] text-[var(--bh-content-subtle)]">
              {secondaryValue}
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-[var(--bh-space-xs-4)]">
            {items.map((item) => (
              <Badge badgeStyle="light" color="neutral" key={item}>{item}</Badge>
            ))}
          </div>
          <Button size="md">{action}</Button>
        </CardSurface>
      </div>
    )
  }

  if (variant === 4) {
    return (
      <div className="mx-auto grid w-full max-w-[var(--bh-popover-lg-width)] gap-[var(--bh-space-xl-12)]">
        <Alert description={secondaryValue} status="success" title={primaryValue} />
        <TemplateForm action={action} fields={[items[0]]} secondaryAction={items[2]} />
      </div>
    )
  }

  if (variant === 5) {
    return (
      <CardSurface className="bh-template-surface mx-auto grid w-full max-w-[var(--bh-popover-lg-width)] justify-items-center gap-[var(--bh-space-xl-12)] text-center">
        <VerifiedUserIcon aria-hidden="true" className="size-[var(--bh-space-8xl-48)] text-[var(--bh-content-brand-default)]" />
        <div>
          <strong className="bh-template-display block">{primaryValue}</strong>
          <span className="text-[length:var(--bh-text-body-xs-regular-font-size)] text-[var(--bh-content-subtle)]">
            Sent to {secondaryValue}
          </span>
        </div>
        <InputOTP defaultValue="482159" label={items[0]} state="filled" />
        <Tabs fullWidth items={[...items]} size="md" variant="segment" />
        <Button size="md">{action}</Button>
      </CardSurface>
    )
  }

  return (
    <div className="mx-auto grid w-full max-w-[var(--bh-popover-lg-width)] gap-[var(--bh-space-xl-12)]">
      <div className="text-center">
        <strong className="bh-template-display block">{primaryValue}</strong>
        <span className="text-[length:var(--bh-text-body-xs-regular-font-size)] text-[var(--bh-content-subtle)]">
          Use your work account to continue
        </span>
      </div>
      <TemplateForm action={action} fields={items.slice(0, 2)} secondaryAction={secondaryValue} />
      <CheckboxField className="justify-self-center" defaultChecked label={items[2]} />
    </div>
  )
}

export function DashboardFamily({ template }: FamilyProps) {
  const { action, items, primaryValue, secondaryValue, variant } = template

  if (variant === 2) {
    return (
      <div className="grid gap-[var(--bh-space-xl-12)]">
        <div className="bh-template-metric-grid">
          <MetricCard change="+14.2%" label={items[0]} value={primaryValue} />
          <MetricCard change="+8.4%" label={items[1]} value={secondaryValue} />
          <MetricCard change="−2.1%" label={items[2]} value="18 days" />
        </div>
        <div className="bh-template-split bh-template-split--wide">
          <TemplateList activeIndex={0} items={items} withAvatars />
          <CardSurface className="bh-template-surface">
            <SectionHeading action={action} title="Pipeline movement" />
            <MiniChart type="bar" />
          </CardSurface>
        </div>
      </div>
    )
  }

  if (variant === 3) {
    return (
      <div className="bh-template-split bh-template-split--wide">
        <div className="grid gap-[var(--bh-space-xl-12)]">
          <MetricCard change="+4 today" label={items[0]} value={primaryValue} />
          <ActionPanel action={action} description={secondaryValue} title="Queue needs attention" />
        </div>
        <TemplateList activeIndex={1} items={items} withAvatars />
      </div>
    )
  }

  if (variant === 4) {
    return (
      <div className="grid gap-[var(--bh-space-xl-12)]">
        <Alert description={`${secondaryValue} median response time`} status="success" title={primaryValue} />
        <TemplateProgressList items={items} values={[99, 94, 82]} />
      </div>
    )
  }

  if (variant === 5) {
    return (
      <div className="bh-template-split bh-template-split--wide">
        <CardSurface className="bh-template-surface grid gap-[var(--bh-space-xl-12)]">
          <SectionHeading action={action} title={primaryValue} />
          <PeopleRow count={4} />
          <Badge badgeStyle="light" color="amber">{secondaryValue}</Badge>
        </CardSurface>
        <TemplateProgressList items={items} values={[92, 74, 58]} />
      </div>
    )
  }

  return (
    <div className="grid gap-[var(--bh-space-xl-12)]">
      <div className="bh-template-metric-grid">
        <MetricCard change={secondaryValue} label={items[0]} value={primaryValue} />
        <MetricCard change="+6.2%" label={items[1]} value="12,482" />
        <MetricCard change="+1.8 pt" label={items[2]} value="68.4%" />
      </div>
      <CardSurface className="bh-template-surface">
        <SectionHeading action={action} eyebrow="Performance" title="Momentum" />
        <MiniChart type={variant === 1 ? "area" : "line"} />
      </CardSurface>
    </div>
  )
}

export function FinanceFamily({ template }: FamilyProps) {
  const { action, items, primaryValue, secondaryValue, variant } = template

  if (variant === 1) {
    return (
      <div className="bh-template-split bh-template-split--wide">
        <TemplateForm action={action} fields={["Recipient", "Amount", "Reference"]} />
        <CardSurface className="bh-template-surface grid content-start gap-[var(--bh-space-xl-12)]">
          <SectionHeading eyebrow="Transfer summary" title={primaryValue} />
          <TemplateList activeIndex={2} items={items} numbered />
          <Badge badgeStyle="light" color="neutral">{secondaryValue}</Badge>
        </CardSurface>
      </div>
    )
  }

  if (variant === 2) {
    return (
      <div className="grid gap-[var(--bh-space-xl-12)]">
        <ActionPanel action={action} description={secondaryValue} title={primaryValue} />
        <div className="bh-template-metric-grid">
          {items.map((item, index) => (
            <MetricCard key={item} label={item} value={index === 0 ? "USD 1,000" : index === 1 ? "USD 6.21" : "28 sec"} />
          ))}
        </div>
      </div>
    )
  }

  if (variant === 3) {
    return (
      <div className="bh-template-split bh-template-split--wide">
        <CardSurface className="bh-template-surface">
          <SectionHeading action={action} title={primaryValue} />
          <Badge badgeStyle="light" color="green">{secondaryValue}</Badge>
          <MiniChart type="area" />
        </CardSurface>
        <TemplateProgressList items={items} values={[54, 31, 15]} />
      </div>
    )
  }

  if (variant === 4) {
    return (
      <div className="bh-template-split bh-template-split--wide">
        <CardSurface className="bh-template-payment-card">
          <CreditCardIcon aria-hidden="true" className="size-[var(--bh-space-7xl-40)]" />
          <span>{template.eyebrow}</span>
          <strong>{primaryValue}</strong>
          <span>{secondaryValue}</span>
        </CardSurface>
        <div className="grid gap-[var(--bh-space-xl-12)]">
          <ToggleList items={items} />
          <Button size="md">{action}</Button>
        </div>
      </div>
    )
  }

  if (variant === 5) {
    return (
      <div className="bh-template-split bh-template-split--wide">
        <CardSurface className="bh-template-surface grid content-start gap-[var(--bh-space-xl-12)]">
          <WalletIcon aria-hidden="true" className="size-[var(--bh-space-7xl-40)] text-[var(--bh-content-brand-default)]" />
          <strong className="bh-template-display">{primaryValue}</strong>
          <Badge badgeStyle="light" color="green">{secondaryValue}</Badge>
          <Progress label={items[0]} size="lg" value={72} />
          <Button size="md">{action}</Button>
        </CardSurface>
        <TemplateProgressList items={items.slice(1)} values={[64, 88]} />
      </div>
    )
  }

  return (
    <div className="grid gap-[var(--bh-space-xl-12)]">
      <CardSurface className="bh-template-surface flex flex-wrap items-center justify-start gap-[var(--bh-space-xl-12)]">
        <div>
          <span className="block text-[length:var(--bh-text-body-3xs-medium-font-size)] text-[var(--bh-content-subtle)]">
            {template.eyebrow}
          </span>
          <strong className="bh-template-display block">{primaryValue}</strong>
          <Badge badgeStyle="light" color="green">{secondaryValue}</Badge>
        </div>
        <div className="flex gap-[var(--bh-space-md-8)]">
          <Button size="md">{action}</Button>
          <Button aria-label="Exchange currencies" size="icon-md" variant="soft">
            <SwapVertIcon aria-hidden="true" />
          </Button>
        </div>
      </CardSurface>
      <TemplateList activeIndex={0} items={items} />
    </div>
  )
}

export function CommerceFamily({ template }: FamilyProps) {
  const { action, items, primaryValue, secondaryValue, variant } = template

  if (variant === 1) {
    return (
      <div className="bh-template-split bh-template-split--wide">
        <Card
          className="w-full max-w-none"
          imageAlt="Abstract product artwork"
          imageSrc={productImageUrl}
          showImage
          title={primaryValue}
        />
        <CardSurface className="bh-template-surface grid content-start gap-[var(--bh-space-xl-12)]">
          <Badge badgeStyle="light" color="amber">{template.eyebrow}</Badge>
          <strong className="bh-template-display">{secondaryValue}</strong>
          <div className="flex flex-wrap gap-[var(--bh-space-xs-4)]">
            {items.map((item, index) => (
              <Badge badgeStyle={index === 0 ? "solid" : "outline"} color="neutral" key={item}>{item}</Badge>
            ))}
          </div>
          <Button size="md"><ShoppingBagIcon aria-hidden="true" />{action}</Button>
        </CardSurface>
      </div>
    )
  }

  if (variant === 2) {
    return (
      <div className="grid gap-[var(--bh-space-xl-12)]">
        <div className="flex flex-wrap items-center justify-start gap-[var(--bh-space-md-8)]">
          <SearchField label="Search products" />
          <Button size="md">{action}</Button>
        </div>
        <TemplateList activeIndex={1} items={items} />
      </div>
    )
  }

  if (variant === 3) {
    return (
      <div className="bh-template-split bh-template-split--wide">
        <TemplateList activeIndex={0} items={items} />
        <CardSurface className="bh-template-surface grid content-start gap-[var(--bh-space-xl-12)]">
          <SectionHeading title="Order summary" />
          <strong className="bh-template-display">{primaryValue}</strong>
          <Badge badgeStyle="light" color="green">{secondaryValue}</Badge>
          <Divider />
          <Button size="md">{action}</Button>
        </CardSurface>
      </div>
    )
  }

  if (variant === 4) {
    return (
      <div className="bh-template-split bh-template-split--wide">
        <TemplateForm action={action} fields={items} />
        <CardSurface className="bh-template-surface grid content-start gap-[var(--bh-space-xl-12)]">
          <InventoryIcon aria-hidden="true" className="size-[var(--bh-space-7xl-40)] text-[var(--bh-content-brand-default)]" />
          <strong className="bh-template-display">{primaryValue}</strong>
          <span className="text-[length:var(--bh-text-body-xs-regular-font-size)] text-[var(--bh-content-subtle)]">{secondaryValue}</span>
          <TemplateProgressList items={items} values={[100, 65, 20]} />
        </CardSurface>
      </div>
    )
  }

  if (variant === 5) {
    return (
      <div className="grid gap-[var(--bh-space-xl-12)]">
        <ActionPanel action={action} description={secondaryValue} title={primaryValue} />
        <TemplateList activeIndex={1} items={items} numbered />
      </div>
    )
  }

  return (
    <div className="grid gap-[var(--bh-space-xl-12)]">
      <div className="bh-template-metric-grid">
        <MetricCard change="+14.8%" label={items[0]} value={primaryValue} />
        <MetricCard change="+6.2%" label={items[1]} value={secondaryValue} />
        <MetricCard change="−1.2%" label={items[2]} value="1.2%" />
      </div>
      <CardSurface className="bh-template-surface">
        <SectionHeading action={action} title="Store movement" />
        <MiniChart type="bar" />
      </CardSurface>
    </div>
  )
}

export function DataFamily({ template }: FamilyProps) {
  const { action, items, primaryValue, secondaryValue, variant } = template

  if (variant === 1) {
    return (
      <div className="grid gap-[var(--bh-space-xl-12)]">
        <ActionPanel action={action} description={secondaryValue} title={primaryValue} />
        <Tabs fullWidth items={[...items]} size="md" variant="underline" />
        <TemplateList activeIndex={0} items={["Owner · Ahmed", "Region · Cairo", "Plan · Enterprise"]} />
      </div>
    )
  }

  if (variant === 2) {
    return (
      <div className="bh-template-split bh-template-split--wide">
        <div className="grid content-start gap-[var(--bh-space-xl-12)]">
          <SearchField label="Search sources" />
          <TemplateList activeIndex={0} items={items} />
        </div>
        <CardSurface className="bh-template-surface grid content-start gap-[var(--bh-space-xl-12)]">
          <TableViewIcon aria-hidden="true" className="size-[var(--bh-space-7xl-40)] text-[var(--bh-content-brand-default)]" />
          <strong className="bh-template-display">{primaryValue}</strong>
          <Badge badgeStyle="light" color="amber">{secondaryValue}</Badge>
          <Button size="md">{action}</Button>
        </CardSurface>
      </div>
    )
  }

  if (variant === 3) {
    return (
      <div className="grid gap-[var(--bh-space-xl-12)]">
        <Alert description={secondaryValue} status="warning" title={primaryValue} />
        <TemplateProgressList items={items} values={[100, 100, 82]} />
        <Button className="justify-self-start" size="md">{action}</Button>
      </div>
    )
  }

  if (variant === 4) {
    return (
      <div className="grid gap-[var(--bh-space-xl-12)]">
        <div className="flex flex-wrap items-center justify-start gap-[var(--bh-space-md-8)]">
          <Badge badgeStyle="light" color="neutral">{primaryValue}</Badge>
          <Badge badgeStyle="light" color="blue">{secondaryValue}</Badge>
        </div>
        <TemplateList activeIndex={1} items={items} withAvatars />
        <Button className="justify-self-start" size="md" variant="soft">{action}</Button>
      </div>
    )
  }

  if (variant === 5) {
    return (
      <div className="bh-template-split bh-template-split--wide">
        <CardSurface className="bh-template-surface grid content-start gap-[var(--bh-space-xl-12)]">
          <StarsTwoIcon aria-hidden="true" className="size-[var(--bh-space-7xl-40)] text-[var(--bh-content-brand-default)]" />
          <strong className="bh-template-display">{primaryValue}</strong>
          <Badge badgeStyle="light" color="amber">{secondaryValue}</Badge>
          <Button size="md">{action}</Button>
        </CardSurface>
        <TemplateList activeIndex={0} items={items} numbered />
      </div>
    )
  }

  return (
    <div className="grid gap-[var(--bh-space-xl-12)]">
      <div className="flex flex-wrap items-center justify-start gap-[var(--bh-space-md-8)]">
        <SearchField label="Search records" />
        <Button size="md">{action}</Button>
      </div>
      <div className="bh-template-metric-grid">
        <MetricCard label={items[0]} value={primaryValue} />
        <MetricCard label={items[1]} value={secondaryValue} />
        <MetricCard label={items[2]} value="36 archived" />
      </div>
      <TemplateList activeIndex={0} items={["Fresh Market", "Fast Freight", "City Clinic"]} withAvatars />
    </div>
  )
}
