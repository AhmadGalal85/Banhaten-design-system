import * as React from "react"
import {
  AccountBalance as AccountBalanceIcon,
  Add as AddIcon,
  Apartment as ApartmentIcon,
  ArrowForward as ArrowForwardIcon,
  ArrowOutward as ArrowOutwardIcon,
  CheckCircle as CheckCircleIcon,
  Check as CheckIcon,
  CloudUpload as CloudUploadIcon,
  CreditCard as CreditCardIcon,
  Dashboard as DashboardIcon,
  Description as DescriptionIcon,
  FolderOpen as FolderOpenIcon,
  Group as GroupIcon,
  Home as HomeIcon,
  KeyboardCommandKey as KeyboardCommandKeyIcon,
  Lock as LockIcon,
  MoreHoriz as MoreHorizIcon,
  Notifications as NotificationsIcon,
  Paid as PaidIcon,
  Person as PersonIcon,
  PieChart as PieChartIcon,
  ProgressActivity as ProgressActivityIcon,
  Schedule as ScheduleIcon,
  Search as SearchIcon,
  Settings as SettingsIcon,
  SouthWest as SouthWestIcon,
  StarsTwo as StarsTwoIcon,
  Target as TargetIcon,
  UploadFile as UploadFileIcon,
  VerifiedUser as VerifiedUserIcon,
  VitalSigns as VitalSignsIcon,
  Wallet as WalletIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Tabs } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { ToggleField } from "@/components/ui/toggle"
import { cn } from "@/lib/utils"

import type { LabDensity, ScenarioSpec, VisualState } from "./data"

export type PreviewSize = "gallery" | "canvas" | "matrix"

type PreviewProps = {
  density?: LabDensity
  scenario: ScenarioSpec
  size?: PreviewSize
  state?: VisualState
}

type DemoProps = {
  disabled: boolean
  error: boolean
  micro: boolean
  size: PreviewSize
}

const PreviewDensityContext = React.createContext<LabDensity>("default")

export function ScenarioPreview({
  density = "default",
  scenario,
  size = "gallery",
  state = "default",
}: PreviewProps) {
  const disabled = state === "disabled"
  const error = state === "error"
  const micro = size === "matrix"
  const props = { disabled, error, micro, size }

  return (
    <PreviewDensityContext.Provider value={density}>
      <div
      aria-label={`${scenario.name} preview in ${state} state`}
      className={cn(
        "relative min-w-0 overflow-hidden rounded-[var(--bh-radius-xl-10)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)] text-[var(--bh-content-default)] transition-[background-color,box-shadow,opacity]",
        size === "gallery" && "h-[12rem]",
        size === "canvas" && "min-h-[26rem] w-full",
        size === "matrix" && "h-[8.5rem]",
        state === "hover" && "bg-[var(--bh-bg-raised-hover)] shadow-[var(--elevation-03)]",
        state === "focus" &&
          "border-[var(--bh-border-brand-strong)] shadow-[var(--elevation-social-button-focus-ring)]",
        state === "error" &&
          "border-[var(--bh-border-danger-strong)] shadow-[var(--elevation-button-danger-focus)]",
        disabled && "pointer-events-none opacity-[var(--bh-opacity-50)]"
      )}
      data-preview-density={density}
      data-preview-size={size}
      data-visual-state={state}
    >
      <ScenarioContent kind={scenario.kind} props={props} />
      {state !== "default" && size !== "canvas" ? (
        <span
          className={cn(
            "absolute end-2 top-2 rounded-full border px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide shadow-[var(--elevation-02)]",
            error
              ? "border-[var(--bh-border-danger-subtle)] bg-[var(--bh-bg-danger-subtle)] text-[var(--bh-content-danger-default)]"
              : "border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)] text-[var(--bh-content-subtle)]"
          )}
        >
          {state}
        </span>
      ) : null}
      </div>
    </PreviewDensityContext.Provider>
  )
}

function ScenarioContent({
  kind,
  props,
}: {
  kind: ScenarioSpec["kind"]
  props: DemoProps
}) {
  switch (kind) {
    case "payout":
      return <PayoutDemo {...props} />
    case "contribution":
      return <ContributionDemo {...props} />
    case "transactions":
      return <TransactionsDemo {...props} />
    case "portfolio":
      return <PortfolioDemo {...props} />
    case "preferences":
      return <PreferencesDemo {...props} />
    case "investment":
      return <InvestmentDemo {...props} />
    case "transfer":
      return <TransferDemo {...props} />
    case "bank":
      return <BankDemo {...props} />
    case "sync":
      return <SyncDemo {...props} />
    case "upload":
      return <UploadDemo {...props} />
    case "empty":
      return <EmptyDemo {...props} />
    case "confirmation":
      return <ConfirmationDemo {...props} />
    case "sidebar":
      return <SidebarDemo {...props} />
    case "command":
      return <CommandDemo {...props} />
    case "filters":
      return <FiltersDemo {...props} />
    case "tabs":
      return <TabsDemo {...props} />
    case "billing":
      return <BillingDemo {...props} />
    case "holdings":
      return <HoldingsDemo {...props} />
    case "usage":
      return <UsageDemo {...props} />
    case "activity":
      return <ActivityDemo {...props} />
  }
}

function DemoShell({
  action,
  children,
  description,
  icon: Icon,
  micro,
  size,
  title,
}: {
  action?: React.ReactNode
  children: React.ReactNode
  description?: string
  icon?: React.ElementType
  micro: boolean
  size: PreviewSize
  title: string
}) {
  const density = React.useContext(PreviewDensityContext)

  return (
    <div
      className={cn(
        "flex h-full min-w-0 flex-col",
        size === "canvas"
          ? density === "compact"
            ? "p-4"
            : density === "comfortable"
              ? "p-8"
              : "p-6"
          : micro
            ? density === "comfortable"
              ? "p-3"
              : "p-2.5"
            : density === "compact"
              ? "p-2.5"
              : density === "comfortable"
                ? "p-4"
                : "p-3.5"
      )}
    >
      <div className="flex min-w-0 items-start justify-start gap-2">
        <div className="flex min-w-0 items-start gap-2.5">
          {Icon ? (
            <span
              className={cn(
                "grid shrink-0 place-items-center rounded-md bg-[var(--bh-bg-brand-subtle)] text-[var(--bh-content-brand-default)]",
                micro ? "size-6" : size === "canvas" ? "size-9" : "size-7"
              )}
            >
              <Icon aria-hidden="true" className={micro ? "size-3" : "size-4"} />
            </span>
          ) : null}
          <div className="min-w-0">
            <h3
              className={cn(
                "truncate font-semibold tracking-normal",
                micro ? "text-[10px] leading-4" : size === "canvas" ? "text-base" : "text-xs"
              )}
            >
              {title}
            </h3>
            {!micro && description ? (
              <p
                className={cn(
                  "mt-0.5 text-[var(--bh-content-subtle)]",
                  size === "canvas" ? "text-xs leading-5" : "line-clamp-1 text-[10px] leading-4"
                )}
              >
                {description}
              </p>
            ) : null}
          </div>
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
      <div
        className={cn(
          "min-h-0 min-w-0 flex-1",
          size === "canvas" ? "mt-6" : micro ? "mt-2" : "mt-3"
        )}
      >
        {children}
      </div>
    </div>
  )
}

function DemoSelect({
  disabled,
  error,
  label,
  micro,
  options,
}: {
  disabled: boolean
  error: boolean
  label: string
  micro: boolean
  options: string[]
}) {
  const [value, setValue] = React.useState(options[0])

  return (
    <Select
      className="[--bh-select-width:100%]"
      density="compact"
      hasLabel={!micro}
      label={!micro ? label : undefined}
      onValueChange={setValue}
      selectValue={value}
      state={disabled ? "disabled" : error ? "error" : "default"}
      triggerProps={{ "aria-label": label, disabled }}
      value={value}
    >
      {options.map((option) => (
        <SelectMenuItem
          key={option}
          label={option}
          selected={option === value}
          value={option}
        />
      ))}
    </Select>
  )
}

function PayoutDemo({ disabled, error, micro, size }: DemoProps) {
  const [threshold, setThreshold] = React.useState([2500])

  return (
    <DemoShell
      description="Automatically release earnings when the balance reaches your limit."
      icon={PaidIcon}
      micro={micro}
      size={size}
      title="Payout threshold"
    >
      {micro ? (
        <div className="grid gap-2">
          <DemoSelect
            disabled={disabled}
            error={error}
            label="Currency"
            micro
            options={["USD · US dollar", "EUR · Euro"]}
          />
          <Slider
            aria-label="Payout threshold"
            className="[--bh-slider-width:100%]"
            disabled={disabled}
            max={10000}
            onValueChange={setThreshold}
            value={threshold}
          />
          <Button disabled={disabled} size="sm" type="button">
            Save threshold
          </Button>
        </div>
      ) : (
        <div className={cn("grid gap-4", size === "canvas" && "mx-auto max-w-xl")}>
          <DemoSelect
            disabled={disabled}
            error={error}
            label="Preferred currency"
            micro={false}
            options={["USD · US dollar", "EUR · Euro", "GBP · British pound"]}
          />
          <div className="grid gap-2">
            <div className="flex items-center justify-between gap-4 text-xs">
              <span className="font-medium">Minimum balance</span>
              <strong className="text-sm">${threshold[0]}</strong>
            </div>
            <Slider
              aria-label="Minimum payout balance"
              className="[--bh-slider-width:100%]"
              disabled={disabled}
              max={10000}
              min={50}
              onValueChange={setThreshold}
              showTicks={size === "canvas"}
              tickCount={6}
              value={threshold}
            />
            <div className="flex justify-between text-[10px] text-[var(--bh-content-muted)]">
              <span>$50</span>
              <span>$10,000</span>
            </div>
          </div>
          {size === "canvas" ? (
            <Textarea
              className="[--bh-textarea-width:100%]"
              disabled={disabled}
              hasError={error}
              hasHelperText
              hasInformationIcon={false}
              label="Notes"
              message={error ? undefined : "Shown on your payout statement."}
              errorMessage={error ? "Add a note before saving this state." : undefined}
              placeholder="Optional reference"
              state={disabled ? "disabled" : "placeholder"}
            />
          ) : null}
          {size === "canvas" ? (
            <Button className="w-full" disabled={disabled} size="md" type="button">
              Save threshold
            </Button>
          ) : (
            <div className="flex justify-end">
              <Button disabled={disabled} size="md" type="button">
                Save threshold
              </Button>
            </div>
          )}
        </div>
      )}
    </DemoShell>
  )
}

const contributionData = [
  { month: "Jan", value: 420 },
  { month: "Feb", value: 680 },
  { month: "Mar", value: 560 },
  { month: "Apr", value: 920 },
  { month: "May", value: 840 },
  { month: "Jun", value: 1180 },
]

function ContributionDemo({ disabled, micro, size }: DemoProps) {
  return (
    <DemoShell
      action={
        !micro ? (
          <Badge size="sm" variant="soft-success">
            +12.8%
          </Badge>
        ) : null
      }
      description="Six-month account contributions"
      icon={PieChartIcon}
      micro={micro}
      size={size}
      title="Contribution history"
    >
      <div className="flex h-full min-h-0 flex-col">
        <div className="flex items-end justify-start gap-3">
          <div>
            <p className={cn("font-semibold", micro ? "text-base" : size === "canvas" ? "text-3xl" : "text-xl")}>$4,600</p>
            {!micro ? <p className="text-[10px] text-[var(--bh-content-subtle)]">of $8,000 annual goal</p> : null}
          </div>
          {!micro && size === "canvas" ? (
            <Button disabled={disabled} size="md" type="button" variant="outline">
              View statement
            </Button>
          ) : null}
        </div>
        <div className={cn("mt-2 min-h-0 flex-1", micro ? "h-14" : "h-24")}>
          <ResponsiveContainer height="100%" width="100%">
            <AreaChart data={contributionData} margin={{ bottom: 0, left: 0, right: 0, top: 4 }}>
              <defs>
                <linearGradient id={`contribution-fill-${size}`} x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="var(--bh-bg-brand-default)" stopOpacity={0.28} />
                  <stop offset="100%" stopColor="var(--bh-bg-brand-default)" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              {!micro ? <CartesianGrid stroke="var(--bh-border-subtle)" strokeDasharray="2 4" vertical={false} /> : null}
              <XAxis axisLine={false} dataKey="month" hide={micro} tick={{ fill: "var(--bh-content-muted)", fontSize: 9 }} tickLine={false} />
              {size === "canvas" ? <Tooltip /> : null}
              <Area
                dataKey="value"
                fill={`url(#contribution-fill-${size})`}
                isAnimationActive={false}
                stroke="var(--bh-content-brand-default)"
                strokeWidth={2}
                type="monotone"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DemoShell>
  )
}

const transactions = [
  { amount: "+$2,480", icon: SouthWestIcon, label: "Client payout", tone: "success" as const },
  { amount: "−$82.40", icon: ArrowOutwardIcon, label: "Cloud hosting", tone: "neutral" as const },
  { amount: "−$24.00", icon: ArrowOutwardIcon, label: "Design tools", tone: "neutral" as const },
]

function TransactionsDemo({ micro, size }: DemoProps) {
  const visible = micro ? transactions.slice(0, 2) : transactions

  return (
    <DemoShell
      action={!micro ? <Button aria-label="More transactions" size="icon-sm" type="button" variant="ghost"><MoreHorizIcon /></Button> : null}
      description="Today · Primary account"
      icon={WalletIcon}
      micro={micro}
      size={size}
      title="Recent transactions"
    >
      <div className="divide-y divide-[var(--bh-border-subtle)]">
        {visible.map((item) => (
          <div key={item.label} className={cn("flex items-center gap-2", micro ? "py-1.5" : "py-2.5")}>
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[var(--bh-bg-neutral-subtle)] text-[var(--bh-content-subtle)]">
              <item.icon className="size-3" />
            </span>
            <div className="min-w-0 flex-1">
              <p className={cn("truncate font-medium", micro ? "text-[9px]" : "text-xs")}>{item.label}</p>
              {!micro ? <p className="text-[9px] text-[var(--bh-content-muted)]">Aug 22 · Completed</p> : null}
            </div>
            <span className={cn("shrink-0 font-semibold", micro ? "text-[9px]" : "text-xs", item.tone === "success" && "text-[var(--bh-content-success-default)]")}>{item.amount}</span>
          </div>
        ))}
      </div>
    </DemoShell>
  )
}

function PortfolioDemo({ micro, size }: DemoProps) {
  const allocations = [
    ["Equities", 58, "$28,420"],
    ["Bonds", 26, "$12,740"],
    ["Cash", 16, "$7,840"],
  ] as const

  return (
    <DemoShell
      action={!micro ? <Badge size="sm" variant="outline">Balanced</Badge> : null}
      description="Total portfolio · $49,000"
      icon={PieChartIcon}
      micro={micro}
      size={size}
      title="Portfolio allocation"
    >
      <div className={cn("grid", micro ? "gap-1.5" : "gap-3")}>
        {allocations.slice(0, micro ? 2 : 3).map(([label, value, amount]) => (
          <div key={label} className="grid gap-1">
            <div className={cn("flex items-center justify-between", micro ? "text-[9px]" : "text-[11px]")}>
              <span>{label}</span>
              <span className="font-medium">{micro ? `${value}%` : amount}</span>
            </div>
            <Progress aria-label={`${label} allocation`} labelPosition="none" size="sm" value={value} />
          </div>
        ))}
      </div>
    </DemoShell>
  )
}

function PreferencesDemo({ disabled, error, micro, size }: DemoProps) {
  return (
    <DemoShell
      description="Control how and when Banhaten reaches you."
      icon={SettingsIcon}
      micro={micro}
      size={size}
      title="Account preferences"
    >
      <div className={cn("grid", micro ? "gap-2" : "gap-4", size === "canvas" && "mx-auto max-w-xl")}>
        {!micro ? (
          <DemoSelect
            disabled={disabled}
            error={error}
            label="Weekly summary"
            micro={false}
            options={["Monday morning", "Friday afternoon", "Never"]}
          />
        ) : null}
        <ToggleField
          checked
          className={micro ? "[&_[data-slot=toggle-field-label]]:text-[9px]" : undefined}
          controlPosition="end"
          disabled={disabled}
          label="Payment updates"
          size="sm"
        />
        <ToggleField
          className={micro ? "[&_[data-slot=toggle-field-label]]:text-[9px]" : undefined}
          controlPosition="end"
          disabled={disabled}
          label="Product news"
          size="sm"
        />
        {!micro ? (
          <div className="flex justify-end">
            <Button disabled={disabled} size="md" type="button">Save preferences</Button>
          </div>
        ) : null}
      </div>
    </DemoShell>
  )
}

function InvestmentDemo({ disabled, error, micro, size }: DemoProps) {
  return (
    <DemoShell
      description="Schedule a recurring contribution."
      icon={TargetIcon}
      micro={micro}
      size={size}
      title="Investment order"
    >
      <div className={cn("grid", micro ? "gap-2" : "gap-3", size === "canvas" && "mx-auto max-w-xl")}>
        <Input
          aria-label="Investment amount"
          className="[--bh-input-width:100%]"
          defaultValue="$250.00"
          density="compact"
          disabled={disabled}
          hasLabel={!micro}
          label={!micro ? "Amount" : undefined}
          state={error ? "error" : disabled ? "disabled" : "filled"}
        />
        {!micro ? (
          <DemoSelect disabled={disabled} error={error} label="Frequency" micro={false} options={["Every month", "Every two weeks", "Every week"]} />
        ) : null}
        <div className="flex items-center justify-start gap-2 rounded-md bg-[var(--bh-bg-neutral-subtle)] px-2.5 py-2 text-[10px]">
          <span className="text-[var(--bh-content-subtle)]">Next order</span>
          <strong>Sep 01</strong>
        </div>
        <Button disabled={disabled} size={micro ? "sm" : "md"} type="button">Review order</Button>
      </div>
    </DemoShell>
  )
}

function TransferDemo({ disabled, error, micro, size }: DemoProps) {
  return (
    <DemoShell
      description="Available to transfer · $12,480"
      icon={CreditCardIcon}
      micro={micro}
      size={size}
      title="Transfer funds"
    >
      <div className={cn("grid", micro ? "gap-2" : "gap-3", size === "canvas" && "mx-auto max-w-xl")}>
        {!micro ? <DemoSelect disabled={disabled} error={error} label="From" micro={false} options={["Primary balance · $12,480", "Savings · $6,200"]} /> : null}
        <Input
          aria-label="Transfer amount"
          className="[--bh-input-width:100%]"
          defaultValue="$1,000"
          density="compact"
          disabled={disabled}
          hasLabel={!micro}
          label={!micro ? "Amount" : undefined}
          state={error ? "error" : disabled ? "disabled" : "filled"}
        />
        <div className="flex items-center justify-start gap-2">
          <Badge size="sm" variant="soft">Arrives today</Badge>
          <Button disabled={disabled} size={micro ? "sm" : "md"} type="button">Continue</Button>
        </div>
      </div>
    </DemoShell>
  )
}

function BankDemo({ disabled, error, micro, size }: DemoProps) {
  return (
    <DemoShell
      description="Encrypted connection through a trusted provider."
      icon={AccountBalanceIcon}
      micro={micro}
      size={size}
      title="Connect a bank"
    >
      <div className={cn("grid", micro ? "gap-2" : "gap-3", size === "canvas" && "mx-auto max-w-xl")}>
        <Input
          aria-label="Search institutions"
          className="[--bh-input-width:100%]"
          density="compact"
          disabled={disabled}
          hasLabel={!micro}
          label={!micro ? "Financial institution" : undefined}
          leadingIcon={<SearchIcon />}
          placeholder="Search institutions"
          state={error ? "error" : disabled ? "disabled" : "default"}
        />
        <div className="grid grid-cols-2 gap-2">
          {["Northstar", "Union Bank"].map((bank) => (
            <button key={bank} className="flex min-w-0 items-center gap-2 rounded-md border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)] p-2 text-start text-[10px] font-medium hover:bg-[var(--bh-bg-raised-hover)]" disabled={disabled} type="button">
              <ApartmentIcon className="size-4 shrink-0 text-[var(--bh-content-brand-default)]" />
              <span className="truncate">{bank}</span>
            </button>
          ))}
        </div>
        {!micro ? <p className="flex items-center gap-1.5 text-[10px] text-[var(--bh-content-subtle)]"><LockIcon className="size-3" /> Your credentials are never stored.</p> : null}
      </div>
    </DemoShell>
  )
}

function SyncDemo({ disabled, error, micro, size }: DemoProps) {
  return (
    <DemoShell
      action={!micro ? <Badge size="sm" variant={error ? "soft-destructive" : "soft"}>{error ? "Needs attention" : "In progress"}</Badge> : null}
      description="Importing account activity"
      icon={VitalSignsIcon}
      micro={micro}
      size={size}
      title="Sync progress"
    >
      <div className={cn("grid", micro ? "gap-2" : "gap-4", size === "canvas" && "mx-auto max-w-xl pt-8")}>
        <Progress
          helperText={!micro ? (error ? "Connection paused. Reconnect to continue." : "42 of 58 records imported") : undefined}
          label={!micro ? (error ? "Sync paused" : "Syncing transactions") : undefined}
          labelPosition={micro ? "none" : "top"}
          showSpinner={!error && !micro}
          size={micro ? "sm" : "lg"}
          value={error ? 68 : 72}
        />
        <div className="flex items-center justify-start gap-2 text-[10px] text-[var(--bh-content-subtle)]">
          <span>{error ? "Last successful sync 2h ago" : "About 20 seconds left"}</span>
          <Button disabled={disabled} size="sm" type="button" variant={error ? "default" : "ghost"}>{error ? "Reconnect" : "Run in background"}</Button>
        </div>
      </div>
    </DemoShell>
  )
}

function UploadDemo({ disabled, error, micro, size }: DemoProps) {
  return (
    <DemoShell
      description="PDF, CSV, or XLSX · up to 20 MB"
      icon={UploadFileIcon}
      micro={micro}
      size={size}
      title="File upload"
    >
      <button
        className={cn(
          "flex h-full min-h-0 w-full flex-col items-center justify-center rounded-lg border border-dashed px-3 text-center outline-none transition-colors",
          error
            ? "border-[var(--bh-border-danger-strong)] bg-[var(--bh-bg-danger-subtle)]"
            : "border-[var(--bh-border-strong)] bg-[var(--bh-bg-neutral-subtle)] hover:bg-[var(--bh-bg-neutral-soft)]",
          size === "canvas" && "mx-auto min-h-64 max-w-2xl"
        )}
        disabled={disabled}
        type="button"
      >
        <span className={cn("grid place-items-center rounded-full bg-[var(--bh-bg-default)] text-[var(--bh-content-brand-default)] shadow-[var(--elevation-02)]", micro ? "size-7" : "size-10")}>
          <CloudUploadIcon className={micro ? "size-3.5" : "size-5"} />
        </span>
        <p className={cn("font-semibold", micro ? "mt-1 text-[9px]" : "mt-2 text-xs")}>{error ? "Upload failed" : "Drop a statement here"}</p>
        {!micro ? <p className="mt-1 text-[10px] text-[var(--bh-content-subtle)]">or choose a file from your device</p> : null}
      </button>
    </DemoShell>
  )
}

function EmptyDemo({ disabled, micro, size }: DemoProps) {
  return (
    <DemoShell icon={FolderOpenIcon} micro={micro} size={size} title="Empty workspace">
      <div className="flex h-full flex-col items-center justify-center text-center">
        <span className={cn("grid place-items-center rounded-full bg-[var(--bh-bg-brand-subtle)] text-[var(--bh-content-brand-default)]", micro ? "size-8" : "size-12")}>
          <FolderOpenIcon className={micro ? "size-4" : "size-6"} />
        </span>
        <p className={cn("font-semibold", micro ? "mt-1.5 text-[9px]" : "mt-3 text-sm")}>No projects yet</p>
        {!micro ? <p className="mt-1 max-w-xs text-[10px] leading-4 text-[var(--bh-content-subtle)]">Create a project to collect scenarios, baselines, and reviews.</p> : null}
        <Button className={micro ? "mt-1.5" : "mt-3"} disabled={disabled} size={micro ? "sm" : "md"} type="button"><AddIcon data-icon="inline-start" />Create project</Button>
      </div>
    </DemoShell>
  )
}

function ConfirmationDemo({ disabled, error, micro, size }: DemoProps) {
  return (
    <DemoShell icon={error ? VitalSignsIcon : CheckCircleIcon} micro={micro} size={size} title={error ? "Payment interrupted" : "Payment complete"}>
      <div className="flex h-full flex-col items-center justify-center text-center">
        <span className={cn("grid place-items-center rounded-full", micro ? "size-8" : "size-12", error ? "bg-[var(--bh-bg-danger-subtle)] text-[var(--bh-content-danger-default)]" : "bg-[var(--bh-bg-success-subtle)] text-[var(--bh-content-success-default)]")}>
          {error ? <VitalSignsIcon className={micro ? "size-4" : "size-6"} /> : <CheckIcon className={micro ? "size-4" : "size-6"} />}
        </span>
        <p className={cn("font-semibold", micro ? "mt-1.5 text-[9px]" : "mt-3 text-sm")}>{error ? "We could not finish the transfer" : "$1,000 is on its way"}</p>
        {!micro ? <p className="mt-1 text-[10px] text-[var(--bh-content-subtle)]">Reference BH-20482 · receipt sent by email</p> : null}
        <Button className={micro ? "mt-1.5" : "mt-3"} disabled={disabled} size={micro ? "sm" : "md"} type="button" variant={error ? "default" : "outline"}>{error ? "Try again" : "View receipt"}</Button>
      </div>
    </DemoShell>
  )
}

function SidebarDemo({ disabled, micro, size }: DemoProps) {
  const items = [
    [DashboardIcon, "Overview"],
    [CreditCardIcon, "Payments"],
    [GroupIcon, "Customers"],
    [SettingsIcon, "Settings"],
  ] as const

  return (
    <div className="flex h-full min-w-0">
      <aside className={cn("flex shrink-0 flex-col border-e border-[var(--bh-border-subtle)] bg-[var(--bh-bg-neutral-subtle)]", micro ? "w-[42%] p-2" : size === "canvas" ? "w-56 p-4" : "w-[45%] p-3")}>
        <div className="flex items-center gap-2">
          <span className="grid size-6 place-items-center rounded-md bg-[var(--bh-interactive-brand-default)] text-[var(--bh-content-on-brand)]"><StarsTwoIcon className="size-3" /></span>
          <span className={cn("truncate font-semibold", micro ? "text-[9px]" : "text-xs")}>Northstar</span>
        </div>
        <nav className={cn("grid", micro ? "mt-2 gap-0.5" : "mt-4 gap-1")}>
          {items.slice(0, micro ? 3 : 4).map(([Icon, label], index) => (
            <button key={label} className={cn("flex items-center gap-2 rounded-md text-start", micro ? "px-1.5 py-1 text-[8px]" : "px-2 py-1.5 text-[10px]", index === 0 ? "bg-[var(--bh-bg-default)] font-semibold shadow-[var(--elevation-02)]" : "text-[var(--bh-content-subtle)] hover:bg-[var(--bh-bg-default)]")} disabled={disabled} type="button"><Icon className="size-3 shrink-0" /><span className="truncate">{label}</span></button>
          ))}
        </nav>
        {!micro ? <div className="mt-auto flex items-center gap-2 rounded-md bg-[var(--bh-bg-default)] p-2"><span className="grid size-6 place-items-center rounded-full bg-[var(--bh-bg-brand-subtle)] text-[10px] font-semibold text-[var(--bh-content-brand-default)]">AG</span><div className="min-w-0"><p className="truncate text-[10px] font-medium">Amina Galal</p><p className="truncate text-[8px] text-[var(--bh-content-muted)]">admin@northstar.co</p></div></div> : null}
      </aside>
      <div className="min-w-0 flex-1 p-3">
        <div className="h-2 w-20 rounded-full bg-[var(--bh-bg-neutral-soft)]" />
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[1, 2, 3, 4].slice(0, micro ? 2 : 4).map((item) => <div key={item} className="h-10 rounded-md border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)]" />)}
        </div>
      </div>
    </div>
  )
}

function CommandDemo({ disabled, micro, size }: DemoProps) {
  const actions = [
    [HomeIcon, "Go to overview", "G O"],
    [CreditCardIcon, "Create payment", "C P"],
    [PersonIcon, "Invite teammate", "I T"],
  ] as const

  return (
    <DemoShell icon={KeyboardCommandKeyIcon} micro={micro} size={size} title="Quick actions">
      <div className={cn("mx-auto overflow-hidden rounded-lg border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)] shadow-[var(--elevation-04)]", size === "canvas" ? "max-w-xl" : "w-full")}>
        <div className="border-b border-[var(--bh-border-subtle)] p-2">
          <Input aria-label="Search commands" className="[--bh-input-width:100%]" density="compact" disabled={disabled} kind="shortcut" leadingIcon={<SearchIcon />} placeholder="Search commands" shortcutKeys={["Mod", "K"]} variant="soft" />
        </div>
        <div className="p-1.5">
          {actions.slice(0, micro ? 2 : 3).map(([Icon, label, shortcut], index) => (
            <button key={label} className={cn("flex w-full items-center gap-2 rounded-md text-start", micro ? "px-1.5 py-1 text-[8px]" : "px-2 py-2 text-[10px]", index === 0 && "bg-[var(--bh-bg-neutral-subtle)]")} disabled={disabled} type="button"><Icon className="size-3 shrink-0" /><span className="min-w-0 flex-1 truncate">{label}</span>{!micro ? <span className="rounded border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)] px-1 py-0.5 font-mono text-[8px] text-[var(--bh-content-muted)]">{shortcut}</span> : null}</button>
          ))}
        </div>
      </div>
    </DemoShell>
  )
}

function FiltersDemo({ disabled, error, micro, size }: DemoProps) {
  return (
    <DemoShell icon={SearchIcon} micro={micro} size={size} title="Filter transactions">
      <div className={cn("grid", micro ? "gap-2" : "gap-3", size === "canvas" && "mx-auto max-w-3xl")}>
        <div className={cn("grid gap-2", micro ? "grid-cols-1" : "grid-cols-[minmax(0,1fr)_10rem]")}>
          <Input aria-label="Search transactions" className="[--bh-input-width:100%]" density="compact" disabled={disabled} leadingIcon={<SearchIcon />} placeholder="Search transactions" state={error ? "error" : disabled ? "disabled" : "default"} />
          {!micro ? <DemoSelect disabled={disabled} error={error} label="Status" micro options={["All statuses", "Completed", "Pending"]} /> : null}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {["This month", "Money in", "Money out"].slice(0, micro ? 2 : 3).map((filter, index) => <button key={filter} aria-pressed={index === 0} className={cn("rounded-full border px-2 py-1 text-[9px]", index === 0 ? "border-[var(--bh-border-brand-subtle)] bg-[var(--bh-bg-brand-subtle)] text-[var(--bh-content-brand-default)]" : "border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)]")} disabled={disabled} type="button">{filter}</button>)}
        </div>
      </div>
    </DemoShell>
  )
}

function TabsDemo({ disabled, micro, size }: DemoProps) {
  return (
    <DemoShell icon={CreditCardIcon} micro={micro} size={size} title="Account activity">
      <div className={cn(size === "canvas" && "mx-auto max-w-3xl")}>
        <Tabs
          ariaLabel="Account sections"
          items={[
            { label: "Overview", value: "overview" },
            { label: "Payments", value: "payments", disabled },
            { label: "Statements", value: "statements" },
          ].slice(0, micro ? 2 : 3)}
          size={micro ? "sm" : "md"}
          variant="underline"
        />
        <div className={cn("grid gap-2", micro ? "mt-2 grid-cols-2" : "mt-4 grid-cols-3")}>
          {["Balance", "Available", "Pending"].slice(0, micro ? 2 : 3).map((label, index) => (
            <div key={label} className="rounded-md border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)] p-2">
              <p className={cn("text-[var(--bh-content-subtle)]", micro ? "text-[8px]" : "text-[9px]")}>{label}</p>
              <p className={cn("mt-1 font-semibold", micro ? "text-[10px]" : "text-sm")}>{["$12,480", "$11,205", "$1,275"][index]}</p>
            </div>
          ))}
        </div>
      </div>
    </DemoShell>
  )
}

function BillingDemo({ disabled, micro, size }: DemoProps) {
  const details = [["Plan", "Business"], ["Billing date", "Sep 04"], ["Payment", "•••• 4242"]]
  return (
    <DemoShell action={!micro ? <Badge size="sm" variant="soft-success">Paid</Badge> : null} description="Next invoice" icon={CreditCardIcon} micro={micro} size={size} title="Billing summary">
      <div className={cn("grid", micro ? "gap-1.5" : "gap-3", size === "canvas" && "mx-auto max-w-xl")}>
        <div className="flex items-end justify-start gap-3"><div><p className={cn("font-semibold", micro ? "text-base" : "text-2xl")}>$48.00</p>{!micro ? <p className="text-[10px] text-[var(--bh-content-subtle)]">plus applicable taxes</p> : null}</div>{!micro ? <Button disabled={disabled} size="sm" type="button" variant="outline">Manage plan</Button> : null}</div>
        <dl className="divide-y divide-[var(--bh-border-subtle)] rounded-md border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)] px-2">
          {details.slice(0, micro ? 2 : 3).map(([label, value]) => <div key={label} className="flex items-center justify-between gap-3 py-1.5 text-[9px]"><dt className="text-[var(--bh-content-subtle)]">{label}</dt><dd className="font-medium">{value}</dd></div>)}
        </dl>
      </div>
    </DemoShell>
  )
}

function HoldingsDemo({ micro, size }: DemoProps) {
  const holdings = [["NOVA", "42%", "+2.4%"], ["ORBT", "31%", "+0.8%"], ["CASH", "27%", "0.0%"]]
  return (
    <DemoShell action={!micro ? <Button aria-label="More holdings actions" size="icon-sm" type="button" variant="ghost"><MoreHorizIcon /></Button> : null} description="Allocation and daily movement" icon={PieChartIcon} micro={micro} size={size} title="Holdings">
      <div className="overflow-hidden rounded-md border border-[var(--bh-border-subtle)]">
        {!micro ? <div className="grid grid-cols-[1fr_4rem_4rem] bg-[var(--bh-bg-neutral-subtle)] px-2 py-1.5 text-[8px] font-medium uppercase text-[var(--bh-content-muted)]"><span>Asset</span><span>Weight</span><span>Today</span></div> : null}
        {holdings.slice(0, micro ? 2 : 3).map(([asset, weight, move]) => <div key={asset} className="grid grid-cols-[1fr_3rem_3rem] items-center border-t border-[var(--bh-border-subtle)] px-2 py-2 text-[9px] first:border-t-0"><span className="font-semibold">{asset}</span><span>{weight}</span><span className="text-[var(--bh-content-success-default)]">{move}</span></div>)}
      </div>
    </DemoShell>
  )
}

function UsageDemo({ disabled, error, micro, size }: DemoProps) {
  return (
    <DemoShell action={!micro ? <Badge size="sm" variant={error ? "soft-destructive" : "soft"}>{error ? "Limit reached" : "Business"}</Badge> : null} description="August billing cycle" icon={VitalSignsIcon} micro={micro} size={size} title="Usage overview">
      <div className={cn("grid", micro ? "gap-2" : "gap-4", size === "canvas" && "mx-auto max-w-xl pt-6")}>
        <div><div className="mb-2 flex items-end justify-between gap-3"><div><p className={cn("font-semibold", micro ? "text-base" : "text-2xl")}>{error ? "10,000" : "7,240"}</p>{!micro ? <p className="text-[10px] text-[var(--bh-content-subtle)]">of 10,000 API requests</p> : null}</div><span className="text-[10px] font-medium">{error ? "100%" : "72%"}</span></div><Progress aria-label="API request usage" labelPosition="none" size={micro ? "sm" : "lg"} value={error ? 100 : 72} /></div>
        {!micro ? <div className="flex items-center justify-start gap-[var(--bh-space-md-8)] rounded-md bg-[var(--bh-bg-neutral-subtle)] px-3 py-2"><p className="text-[10px] text-[var(--bh-content-subtle)]">Resets in 9 days</p><Button disabled={disabled} size="sm" type="button" variant={error ? "default" : "ghost"}>{error ? "Upgrade" : "View usage"}</Button></div> : null}
      </div>
    </DemoShell>
  )
}

function ActivityDemo({ micro, size }: DemoProps) {
  const events = [
    [PersonIcon, "Mina invited Omar", "2m"],
    [DescriptionIcon, "Statement exported", "18m"],
    [VerifiedUserIcon, "2FA enabled", "1h"],
  ] as const
  return (
    <DemoShell action={!micro ? <Badge size="sm" variant="outline">Live</Badge> : null} description="Workspace events" icon={NotificationsIcon} micro={micro} size={size} title="Activity feed">
      <div className="relative grid">
        {events.slice(0, micro ? 2 : 3).map(([Icon, label, time], index) => <div key={label} className={cn("relative flex items-start gap-2", micro ? "pb-1.5" : "pb-3", index === events.length - 1 && "pb-0")}><span className="relative z-10 grid size-6 shrink-0 place-items-center rounded-full border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)]"><Icon className="size-3" /></span>{!micro && index < events.length - 1 ? <span className="absolute start-3 top-6 h-[calc(100%-1.25rem)] w-px bg-[var(--bh-border-subtle)]" /> : null}<div className="min-w-0 flex-1"><p className={cn("truncate font-medium", micro ? "text-[9px]" : "text-[10px]")}>{label}</p>{!micro ? <p className="text-[8px] text-[var(--bh-content-muted)]">Northstar workspace</p> : null}</div><span className="text-[8px] text-[var(--bh-content-muted)]">{time}</span></div>)}
      </div>
    </DemoShell>
  )
}
