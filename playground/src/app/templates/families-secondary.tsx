import * as React from "react"
import {
  BellIcon,
  BookOpenIcon,
  CalendarDaysIcon,
  CheckCircle2Icon,
  Clock3Icon,
  FileTextIcon,
  FolderIcon,
  HeartHandshakeIcon,
  MailIcon,
  MapPinIcon,
  MessageSquareTextIcon,
  PackageIcon,
  ReceiptTextIcon,
  SendIcon,
  ServerIcon,
  ShieldAlertIcon,
  SparklesIcon,
  TrendingUpIcon,
  TruckIcon,
  UserPlusIcon,
  UsersIcon,
} from "lucide-react"

import { Alert } from "@/components/ui/alert"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Divider } from "@/components/ui/divider"
import { Progress } from "@/components/ui/progress"
import { Tabs } from "@/components/ui/tabs"
import { Tag } from "@/components/ui/tag"
import { Textarea } from "@/components/ui/textarea"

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

type FamilyProps = { template: TemplateDefinition }

export function CollaborationFamily({ template }: FamilyProps) {
  const { action, items, primaryValue, secondaryValue, variant } = template

  if (variant === 0) {
    return (
      <div className="grid gap-[var(--bh-space-xl-12)]">
        <div className="flex flex-wrap items-center justify-between gap-[var(--bh-space-md-8)]">
          <SearchField label="Search teammates" />
          <Button size="sm"><UserPlusIcon aria-hidden="true" />{action}</Button>
        </div>
        <div className="bh-template-card-grid">
          {items.map((item, index) => (
            <CardSurface className="bh-template-surface flex items-center gap-[var(--bh-space-xl-12)]" key={item}>
              <Avatar size="md">
                <AvatarFallback size="md">{["AN", "LM", "SR"][index]}</AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <strong className="block truncate text-[length:var(--bh-text-body-xs-medium-font-size)]">{item}</strong>
                <span className="block truncate text-[length:var(--bh-text-body-3xs-regular-font-size)] text-[var(--bh-content-subtle)]">
                  {index === 0 ? primaryValue : secondaryValue}
                </span>
              </div>
            </CardSurface>
          ))}
        </div>
      </div>
    )
  }

  if (variant === 1) {
    return (
      <div className="grid gap-[var(--bh-space-xl-12)]">
        <ActionPanel action={action} description={secondaryValue} title={primaryValue} />
        <TemplateList activeIndex={1} items={items} withAvatars />
      </div>
    )
  }

  if (variant === 2) {
    return (
      <div className="bh-template-split bh-template-split--wide">
        <div className="grid content-start gap-[var(--bh-space-xl-12)]">
          <SearchField label="Search inbox" />
          <TemplateList activeIndex={0} items={items} withAvatars />
        </div>
        <CardSurface className="bh-template-surface grid content-start gap-[var(--bh-space-xl-12)]">
          <MailIcon aria-hidden="true" className="size-[var(--bh-space-7xl-40)] text-[var(--bh-content-brand-default)]" />
          <strong className="bh-template-display">{primaryValue}</strong>
          <Progress label={secondaryValue} size="sm" value={92} />
          <Button size="sm">{action}</Button>
        </CardSurface>
      </div>
    )
  }

  if (variant === 3) {
    return (
      <div className="bh-template-split bh-template-split--wide">
        <TemplateList activeIndex={2} items={items} withAvatars />
        <CardSurface className="bh-template-surface grid content-start gap-[var(--bh-space-xl-12)]">
          <div className="flex items-center gap-[var(--bh-space-md-8)]">
            <Avatar size="sm"><AvatarFallback size="sm">MF</AvatarFallback></Avatar>
            <div>
              <strong className="block text-[length:var(--bh-text-body-xs-medium-font-size)]">{primaryValue}</strong>
              <Badge badgeStyle="light" color="purple">{secondaryValue}</Badge>
            </div>
          </div>
          <Textarea aria-label="Reply" className="w-full" placeholder="Write a reply…" />
          <Button size="sm"><SendIcon aria-hidden="true" />{action}</Button>
        </CardSurface>
      </div>
    )
  }

  if (variant === 4) {
    return (
      <div className="grid gap-[var(--bh-space-xl-12)]">
        <div className="flex flex-wrap items-center justify-between gap-[var(--bh-space-md-8)]">
          <div>
            <strong className="bh-template-display block">{primaryValue}</strong>
            <Badge badgeStyle="light" color="green">{secondaryValue}</Badge>
          </div>
          <Button size="sm">{action}</Button>
        </div>
        <div className="bh-template-board">
          {items.map((item, index) => (
            <CardSurface className="bh-template-surface grid content-start gap-[var(--bh-space-lg-10)]" key={item}>
              <SectionHeading title={item} />
              <Tag size="xs" state={index === 1 ? "active" : "default"}>{index === 1 ? "Priority" : "Planned"}</Tag>
              <PeopleRow count={index + 2} />
            </CardSurface>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="bh-template-split bh-template-split--wide">
      <CardSurface className="bh-template-surface grid content-start gap-[var(--bh-space-xl-12)]">
        <CalendarDaysIcon aria-hidden="true" className="size-[var(--bh-space-7xl-40)] text-[var(--bh-content-brand-default)]" />
        <strong className="bh-template-display">{primaryValue}</strong>
        <span className="text-[length:var(--bh-text-body-xs-regular-font-size)] text-[var(--bh-content-subtle)]">{secondaryValue}</span>
        <PeopleRow />
        <Button size="sm">{action}</Button>
      </CardSurface>
      <TemplateList activeIndex={1} items={items} numbered />
    </div>
  )
}

export function OperationsFamily({ template }: FamilyProps) {
  const { action, items, primaryValue, secondaryValue, variant } = template

  if (variant === 0) {
    return (
      <div className="grid gap-[var(--bh-space-xl-12)]">
        <div className="bh-template-metric-grid">
          <MetricCard change="+24 today" label={items[0]} value={primaryValue} />
          <MetricCard change="−3 since noon" label={items[1]} value={secondaryValue} />
          <MetricCard label={items[2]} value="1,204" />
        </div>
        <TemplateList activeIndex={1} items={["BH-2048 · Alexandria", "BH-1984 · Giza", "BH-1872 · Cairo"]} />
        <Button className="justify-self-start" size="sm"><TruckIcon aria-hidden="true" />{action}</Button>
      </div>
    )
  }

  if (variant === 1) {
    return (
      <div className="grid gap-[var(--bh-space-xl-12)]">
        <ActionPanel action={action} description={secondaryValue} title={primaryValue} />
        <div className="bh-template-board">
          {items.map((item, index) => (
            <CardSurface className="bh-template-surface grid gap-[var(--bh-space-lg-10)]" key={item}>
              <Badge badgeStyle="light" color={index === 1 ? "amber" : "neutral"}>{item}</Badge>
              <PeopleRow count={index + 2} />
              <Progress label={`${6 + index * 2} assigned`} size="sm" value={74 - index * 12} />
            </CardSurface>
          ))}
        </div>
      </div>
    )
  }

  if (variant === 2) {
    return (
      <div className="grid gap-[var(--bh-space-xl-12)]">
        <Alert description={secondaryValue} status="danger" title={primaryValue} />
        <div className="bh-template-split bh-template-split--wide">
          <TemplateList activeIndex={1} items={items} numbered />
          <CardSurface className="bh-template-surface grid content-start gap-[var(--bh-space-xl-12)]">
            <ShieldAlertIcon aria-hidden="true" className="size-[var(--bh-space-7xl-40)] text-[var(--bh-content-danger-default)]" />
            <PeopleRow />
            <Button size="sm">{action}</Button>
          </CardSurface>
        </div>
      </div>
    )
  }

  if (variant === 3) {
    return (
      <div className="grid gap-[var(--bh-space-xl-12)]">
        <div className="flex flex-wrap items-center justify-between gap-[var(--bh-space-md-8)]">
          <div>
            <strong className="bh-template-display block">{primaryValue}</strong>
            <Badge badgeStyle="light" color="purple">{secondaryValue}</Badge>
          </div>
          <Button size="sm">{action}</Button>
        </div>
        <TemplateList activeIndex={1} items={items} withAvatars />
      </div>
    )
  }

  if (variant === 4) {
    return (
      <div className="bh-template-split bh-template-split--wide">
        <CardSurface className="bh-template-surface grid content-start gap-[var(--bh-space-xl-12)]">
          <HeartHandshakeIcon aria-hidden="true" className="size-[var(--bh-space-7xl-40)] text-[var(--bh-content-brand-default)]" />
          <strong className="bh-template-display">{primaryValue}</strong>
          <Badge badgeStyle="light" color="amber">{secondaryValue}</Badge>
          <Button size="sm">{action}</Button>
        </CardSurface>
        <TemplateProgressList items={items} values={[100, 64, 22]} />
      </div>
    )
  }

  return (
    <div className="grid gap-[var(--bh-space-xl-12)]">
      <div className="flex flex-wrap items-center justify-between gap-[var(--bh-space-md-8)]">
        <div>
          <strong className="bh-template-display block">{primaryValue}</strong>
          <span className="text-[length:var(--bh-text-body-xs-regular-font-size)] text-[var(--bh-content-subtle)]">{secondaryValue}</span>
        </div>
        <Button size="sm"><MapPinIcon aria-hidden="true" />{action}</Button>
      </div>
      <div className="bh-template-card-grid">
        {items.map((item, index) => (
          <CardSurface className="bh-template-surface grid gap-[var(--bh-space-lg-10)]" key={item}>
            <PackageIcon aria-hidden="true" className="size-[var(--bh-space-6xl-32)] text-[var(--bh-content-brand-default)]" />
            <strong className="text-[length:var(--bh-text-body-xs-medium-font-size)]">{item}</strong>
            <Badge badgeStyle="light" color={index === 1 ? "amber" : "green"}>{index === 1 ? "Busy" : "Available"}</Badge>
          </CardSurface>
        ))}
      </div>
    </div>
  )
}

export function SettingsFamily({ template }: FamilyProps) {
  const { action, items, primaryValue, secondaryValue, variant } = template

  if (variant === 0) {
    return (
      <div className="bh-template-split bh-template-split--narrow">
        <CardSurface className="bh-template-surface grid content-start justify-items-start gap-[var(--bh-space-xl-12)]">
          <Avatar size="lg"><AvatarFallback size="lg">AG</AvatarFallback></Avatar>
          <strong className="bh-template-display">{primaryValue}</strong>
          <Badge badgeStyle="light" color="neutral">{secondaryValue}</Badge>
        </CardSurface>
        <TemplateForm action={action} fields={items} />
      </div>
    )
  }

  if (variant === 1) {
    return (
      <div className="grid gap-[var(--bh-space-xl-12)]">
        <Alert description={secondaryValue} status="success" title={primaryValue} />
        <ToggleList items={items} />
        <Button className="justify-self-start" size="sm">{action}</Button>
      </div>
    )
  }

  if (variant === 2) {
    return (
      <div className="bh-template-split bh-template-split--wide">
        <CardSurface className="bh-template-surface grid content-start gap-[var(--bh-space-xl-12)]">
          <ReceiptTextIcon aria-hidden="true" className="size-[var(--bh-space-7xl-40)] text-[var(--bh-content-brand-default)]" />
          <strong className="bh-template-display">{primaryValue}</strong>
          <Badge badgeStyle="light" color="blue">{secondaryValue}</Badge>
          <Button size="sm">{action}</Button>
        </CardSurface>
        <TemplateList activeIndex={0} items={items} />
      </div>
    )
  }

  if (variant === 3) {
    return (
      <div className="grid gap-[var(--bh-space-xl-12)]">
        <div className="flex items-center gap-[var(--bh-space-md-8)]">
          <BellIcon aria-hidden="true" className="size-[var(--bh-space-6xl-32)] text-[var(--bh-content-brand-default)]" />
          <div>
            <strong className="bh-template-display block">{primaryValue}</strong>
            <span className="text-[length:var(--bh-text-body-xs-regular-font-size)] text-[var(--bh-content-subtle)]">{secondaryValue}</span>
          </div>
        </div>
        <ToggleList items={items} />
        <Button className="justify-self-start" size="sm">{action}</Button>
      </div>
    )
  }

  if (variant === 4) {
    return (
      <div className="grid gap-[var(--bh-space-xl-12)]">
        <ActionPanel action={action} description={secondaryValue} title={primaryValue} />
        <TemplateList activeIndex={1} items={items} withAvatars />
      </div>
    )
  }

  return (
    <div className="grid gap-[var(--bh-space-xl-12)]">
      <div className="flex flex-wrap items-center justify-between gap-[var(--bh-space-md-8)]">
        <div>
          <strong className="bh-template-display block">{primaryValue}</strong>
          <Badge badgeStyle="light" color="amber">{secondaryValue}</Badge>
        </div>
        <Button size="sm">{action}</Button>
      </div>
      <div className="bh-template-card-grid">
        {items.map((item, index) => (
          <CardSurface className="bh-template-surface flex items-center justify-between gap-[var(--bh-space-xl-12)]" key={item}>
            <div className="min-w-0">
              <strong className="block truncate text-[length:var(--bh-text-body-xs-medium-font-size)]">{item}</strong>
              <span className="block text-[length:var(--bh-text-body-3xs-regular-font-size)] text-[var(--bh-content-subtle)]">
                {index === 2 ? "Permission needed" : "Connected"}
              </span>
            </div>
            <StatusIcon status={index === 2 ? "warning" : "success"} />
          </CardSurface>
        ))}
      </div>
    </div>
  )
}

export function MarketingFamily({ template }: FamilyProps) {
  const { action, items, primaryValue, secondaryValue, variant } = template

  if (variant === 1) {
    return (
      <div className="bh-template-split bh-template-split--wide">
        <TemplateForm action={action} fields={items} />
        <CardSurface className="bh-template-surface grid content-start gap-[var(--bh-space-xl-12)]">
          <MailIcon aria-hidden="true" className="size-[var(--bh-space-7xl-40)] text-[var(--bh-content-brand-default)]" />
          <strong className="bh-template-display">{primaryValue}</strong>
          <Badge badgeStyle="light" color="green">{secondaryValue}</Badge>
          <Textarea aria-label="Email preview" className="w-full" placeholder="Campaign preview" />
        </CardSurface>
      </div>
    )
  }

  if (variant === 2) {
    return (
      <div className="grid gap-[var(--bh-space-xl-12)]">
        <ActionPanel action={action} description={secondaryValue} title={primaryValue} />
        <div className="bh-template-board">
          {items.map((item, index) => (
            <CardSurface className="bh-template-surface grid gap-[var(--bh-space-lg-10)]" key={item}>
              <CalendarDaysIcon aria-hidden="true" className="size-[var(--bh-space-6xl-32)] text-[var(--bh-content-brand-default)]" />
              <strong className="text-[length:var(--bh-text-body-xs-medium-font-size)]">{item}</strong>
              <PeopleRow count={index + 2} />
            </CardSurface>
          ))}
        </div>
      </div>
    )
  }

  if (variant === 3) {
    return (
      <div className="grid gap-[var(--bh-space-xl-12)]">
        <div className="flex flex-wrap items-center justify-between gap-[var(--bh-space-md-8)]">
          <SearchField label="Search assets" />
          <Button size="sm">{action}</Button>
        </div>
        <div className="bh-template-card-grid">
          {items.map((item, index) => (
            <CardSurface className="bh-template-surface grid gap-[var(--bh-space-lg-10)]" key={item}>
              {index === 0 ? <FolderIcon aria-hidden="true" className="size-[var(--bh-space-6xl-32)] text-[var(--bh-content-brand-default)]" /> : <FileTextIcon aria-hidden="true" className="size-[var(--bh-space-6xl-32)] text-[var(--bh-content-subtle)]" />}
              <strong className="text-[length:var(--bh-text-body-xs-medium-font-size)]">{item}</strong>
              <Badge badgeStyle="light" color="neutral">{index === 2 ? "Video" : "Ready"}</Badge>
            </CardSurface>
          ))}
        </div>
      </div>
    )
  }

  if (variant === 4) {
    return (
      <div className="bh-template-split bh-template-split--wide">
        <CardSurface className="bh-template-surface grid content-start gap-[var(--bh-space-xl-12)]">
          <CheckCircle2Icon aria-hidden="true" className="size-[var(--bh-space-7xl-40)] text-[var(--bh-content-success-default)]" />
          <strong className="bh-template-display">{primaryValue}</strong>
          <Badge badgeStyle="light" color="danger">{secondaryValue}</Badge>
          <Button size="sm">{action}</Button>
        </CardSurface>
        <TemplateProgressList items={items} values={[100, 78, 62]} />
      </div>
    )
  }

  if (variant === 5) {
    return (
      <CardSurface className="bh-template-story">
        <Badge badgeStyle="solid" color="purple">{template.eyebrow}</Badge>
        <strong className="bh-template-story__metric">{primaryValue}</strong>
        <p>{secondaryValue} moved from scattered work to one shared operating rhythm.</p>
        <div className="flex flex-wrap gap-[var(--bh-space-xs-4)]">
          {items.map((item) => <Tag key={item} size="xs">{item}</Tag>)}
        </div>
        <Button size="sm" variant="white">{action}</Button>
      </CardSurface>
    )
  }

  return (
    <div className="grid gap-[var(--bh-space-xl-12)]">
      <div className="bh-template-metric-grid">
        <MetricCard change="+18.4%" label={items[0]} value={primaryValue} />
        <MetricCard change="+8.2%" label={items[1]} value={secondaryValue} />
        <MetricCard change="+2.1%" label={items[2]} value="4.8M reach" />
      </div>
      <CardSurface className="bh-template-surface">
        <SectionHeading action={action} title="Campaign movement" />
        <MiniChart type="area" />
      </CardSurface>
    </div>
  )
}

export function WidgetFamily({ template }: FamilyProps) {
  const { action, items, primaryValue, secondaryValue, variant } = template

  if (variant === 1) {
    return (
      <WidgetShell template={template} icon={<TrendingUpIcon aria-hidden="true" />}>
        <strong className="bh-template-display">{primaryValue}</strong>
        <Badge badgeStyle="light" color="danger">{secondaryValue}</Badge>
        <TemplateProgressList items={items} values={[100, 42, 18]} />
      </WidgetShell>
    )
  }

  if (variant === 2) {
    return (
      <WidgetShell template={template} icon={<CheckCircle2Icon aria-hidden="true" />}>
        <div className="flex items-end justify-between gap-[var(--bh-space-md-8)]">
          <strong className="bh-template-display">{primaryValue}</strong>
          <Badge badgeStyle="light" color="green">{secondaryValue}</Badge>
        </div>
        <Progress label={items[0]} size="lg" value={75} />
        <PeopleRow />
      </WidgetShell>
    )
  }

  if (variant === 3) {
    return (
      <WidgetShell template={template} icon={<TrendingUpIcon aria-hidden="true" />}>
        <div className="flex items-end justify-between gap-[var(--bh-space-md-8)]">
          <strong className="bh-template-story__metric">{primaryValue}</strong>
          <Badge badgeStyle="light" color="green">{secondaryValue}</Badge>
        </div>
        <MiniChart type="line" />
        <Button className="justify-self-start" size="xs" variant="ghost-primary">{action}</Button>
      </WidgetShell>
    )
  }

  if (variant === 4) {
    return (
      <WidgetShell template={template} icon={<ServerIcon aria-hidden="true" />}>
        <div className="flex items-center gap-[var(--bh-space-md-8)]">
          <StatusIcon />
          <div>
            <strong className="bh-template-display block">{primaryValue}</strong>
            <span className="text-[length:var(--bh-text-body-xs-regular-font-size)] text-[var(--bh-content-subtle)]">{secondaryValue}</span>
          </div>
        </div>
        <TemplateProgressList items={items} values={[99, 98, 100]} />
      </WidgetShell>
    )
  }

  if (variant === 5) {
    return (
      <WidgetShell template={template} icon={<ReceiptTextIcon aria-hidden="true" />}>
        <div className="flex items-end justify-between gap-[var(--bh-space-md-8)]">
          <strong className="bh-template-display">{primaryValue}</strong>
          <Badge badgeStyle="light" color="neutral">{secondaryValue}</Badge>
        </div>
        <TemplateList activeIndex={2} items={items} />
      </WidgetShell>
    )
  }

  return (
    <WidgetShell template={template} icon={<TrendingUpIcon aria-hidden="true" />}>
      <div className="flex items-end justify-between gap-[var(--bh-space-md-8)]">
        <strong className="bh-template-story__metric">{primaryValue}</strong>
        <Badge badgeStyle="light" color="green">{secondaryValue}</Badge>
      </div>
      <MiniChart type="bar" />
      <Tabs fullWidth items={[...items]} size="sm" variant="segment" />
    </WidgetShell>
  )
}

function WidgetShell({
  children,
  icon,
  template,
}: {
  children: React.ReactNode
  icon: React.ReactNode
  template: TemplateDefinition
}) {
  return (
    <div className="bh-template-widget-stage">
      <CardSurface className="bh-template-widget">
        <div className="flex items-center justify-between gap-[var(--bh-space-md-8)]">
          <div className="flex min-w-0 items-center gap-[var(--bh-space-md-8)]">
            <span className="grid size-[var(--bh-space-6xl-32)] shrink-0 place-items-center rounded-[var(--bh-control-md)] bg-[var(--bh-bg-brand-subtle)] text-[var(--bh-content-brand-default)] [&>svg]:size-[var(--bh-icon-size-default)]">
              {icon}
            </span>
            <div className="min-w-0">
              <strong className="block truncate text-[length:var(--bh-text-body-xs-medium-font-size)]">{template.title}</strong>
              <span className="block truncate text-[length:var(--bh-text-body-3xs-regular-font-size)] text-[var(--bh-content-subtle)]">{template.eyebrow}</span>
            </div>
          </div>
          <Badge badgeStyle="light" color="sky">Widget</Badge>
        </div>
        {children}
      </CardSurface>
    </div>
  )
}
