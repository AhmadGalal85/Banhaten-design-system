import * as React from "react"
import {
  CameraIcon,
  CheckIcon,
  CircleDotIcon,
  ClockIcon,
  DollarSignIcon,
  ImageIcon,
  LinkIcon,
  MailIcon,
  MapPinIcon,
  MicIcon,
  PencilLineIcon,
  SparklesIcon,
  TagIcon,
  TargetIcon,
  UserIcon,
  UsersIcon,
  VideoIcon,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupItem } from "@/components/ui/button-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Tag } from "@/components/ui/tag"
import { cn } from "@/lib/utils"
import "./backgrounds.css"

type DealRow = {
  icon: React.ElementType
  label: string
  value?: React.ReactNode
  ai?: boolean
}

type DealCardProps = {
  className?: string
  compact?: boolean
  contact: string
  dealSize: string
  email: string
  intent: "High" | "Medium"
  lastContacted: string
  title: string
}

type BackgroundReviewMode = "reference" | "implementation" | "split"
type GapKind = "component" | "composition" | "icon asset" | "image asset"

type BackgroundGap = {
  kind: GapKind
  label: string
  detail: string
}

type BackgroundTest = {
  id: string
  href: string
  title: string
  description: string
  referenceImage: string
  gaps: BackgroundGap[]
}

const backgroundTests: BackgroundTest[] = [
  {
    id: "crm-intelligence",
    href: "#background-crm-intelligence",
    title: "CRM Intelligence Background",
    description:
      "CRM settings and deal-intelligence background based on the supplied reference image.",
    referenceImage: "/references/crm-intelligence-background.jpg",
    gaps: [
      {
        kind: "composition",
        label: "background shell",
        detail:
          "The cropped multi-column background scene is local to this test; there is no reusable background-composition primitive yet.",
      },
      {
        kind: "composition",
        label: "deal card",
        detail:
          "The CRM deal card layout is a local composition built from Banhaten typography, badges, avatar, and colors.",
      },
      {
        kind: "component",
        label: "icon tile",
        detail:
          "The red icon boxes mean the tile container is missing as a component. Some glyphs are also Lucide stand-ins, so icon accuracy should be reviewed separately.",
      },
      {
        kind: "icon asset",
        label: "brand logo mark",
        detail:
          "The WorkOS-style logo mark from the reference is not in the design system; a red placeholder glyph is used.",
      },
      {
        kind: "component",
        label: "media upload",
        detail:
          "The dashed logo upload area is a local fallback. The system has inputs, but not this media-upload/drop-zone pattern.",
      },
      {
        kind: "component",
        label: "segmented control",
        detail:
          "The reference control is implemented locally here. It should become a first-class tabs/segment variant before the red marker is removed.",
      },
      {
        kind: "component",
        label: "switch",
        detail:
          "The toggle switch is a local stateful control because a switch component is not currently available in the installed UI set.",
      },
      {
        kind: "image asset",
        label: "meeting thumbnails",
        detail:
          "The person thumbnail, Google Meet mark, and transcript preview are approximated with existing primitives instead of exact image assets.",
      },
      {
        kind: "composition",
        label: "checklist panel",
        detail:
          "Checkbox is from the design system, but the larger checklist row and panel composition is local to this background test.",
      },
    ],
  },
]

const reviewModes: { id: BackgroundReviewMode; label: string }[] = [
  { id: "implementation", label: "Banhaten" },
  { id: "reference", label: "Original" },
  { id: "split", label: "Split" },
]

const checklistRows = [
  { icon: TagIcon, label: "Industry", checked: true },
  { icon: MapPinIcon, label: "Region", checked: true },
  { icon: TagIcon, label: "Account segment", checked: true },
  { icon: TargetIcon, label: "ICP fit score", checked: true },
  { icon: SparklesIcon, label: "AI enrichment", checked: false },
]

export function BackgroundsPage({
  activeBackgroundId = "crm-intelligence",
}: {
  activeBackgroundId?: string
}) {
  const [reviewMode, setReviewMode] =
    React.useState<BackgroundReviewMode>("implementation")
  const selectedTest =
    backgroundTests.find((test) => test.id === activeBackgroundId) ||
    backgroundTests[0]

  return (
    <section id="backgrounds" className="scroll-mt-20 pb-8">
      <span
        aria-hidden="true"
        className="background-anchor"
        id="background-crm-intelligence"
      />
      <div className="background-review-main">
        <div className="background-test-card">
          <div className="background-test-card__header">
            <div>
              <h3>{selectedTest.title}</h3>
              <p>
                Toggle the original and Banhaten version, then use the gap list
                to understand exactly what each red marker means.
              </p>
            </div>
            <ButtonGroup
              aria-label="Background comparison mode"
              className="background-review-toggle"
              size="sm"
            >
              {reviewModes.map((mode) => (
                <ButtonGroupItem
                  aria-pressed={reviewMode === mode.id}
                  className="background-review-toggle__item"
                  data-active={reviewMode === mode.id ? "true" : "false"}
                  key={mode.id}
                  onClick={() => setReviewMode(mode.id)}
                >
                  {mode.label}
                </ButtonGroupItem>
              ))}
            </ButtonGroup>
          </div>

          <BackgroundComparison mode={reviewMode} test={selectedTest} />
        </div>

        <GapDetails gaps={selectedTest.gaps} />
      </div>
    </section>
  )
}

function BackgroundComparison({
  mode,
  test,
}: {
  mode: BackgroundReviewMode
  test: BackgroundTest
}) {
  if (mode === "reference") {
    return (
      <ReferenceFrame
        alt={`${test.title} original reference`}
        src={test.referenceImage}
      />
    )
  }

  if (mode === "split") {
    return <SplitComparisonFrame test={test} />
  }

  return <ImplementationFrame />
}

function SplitComparisonFrame({ test }: { test: BackgroundTest }) {
  const [splitPosition, setSplitPosition] = React.useState(50)
  const [isDragging, setIsDragging] = React.useState(false)

  const updateSplitFromPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const rawPercent = ((event.clientX - rect.left) / rect.width) * 100
    const nextPercent = Math.min(95, Math.max(5, Math.round(rawPercent)))

    setSplitPosition(nextPercent)
  }

  return (
    <div
      className="background-slider-frame"
      data-split-position={splitPosition}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId)
        setIsDragging(true)
        updateSplitFromPointer(event)
      }}
      onPointerMove={(event) => {
        if (isDragging) updateSplitFromPointer(event)
      }}
      onPointerUp={(event) => {
        event.currentTarget.releasePointerCapture(event.pointerId)
        setIsDragging(false)
      }}
      onPointerCancel={() => setIsDragging(false)}
      style={
        {
          "--background-split-position": `${splitPosition}%`,
        } as React.CSSProperties
      }
    >
      <div className="background-slider-layer background-slider-reference">
        <img alt={`${test.title} original reference`} src={test.referenceImage} />
      </div>

      <div className="background-slider-layer background-slider-implementation">
        <CrmIntelligenceBackground />
      </div>

      <div className="background-slider-divider" aria-hidden="true">
        <span />
      </div>
      <label className="sr-only" htmlFor="background-split-slider">
        Compare original and Banhaten background
      </label>
      <input
        aria-label="Compare original and Banhaten background"
        className="background-slider-input"
        id="background-split-slider"
        max={95}
        min={5}
        onChange={(event) => setSplitPosition(Number(event.currentTarget.value))}
        type="range"
        value={splitPosition}
      />
    </div>
  )
}

function ReferenceFrame({
  alt,
  compact = false,
  src,
}: {
  alt: string
  compact?: boolean
  src: string
}) {
  return (
    <div
      className={cn(
        "background-reference-frame",
        compact && "background-reference-frame--compact"
      )}
    >
      <img alt={alt} src={src} />
    </div>
  )
}

function ImplementationFrame({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={cn(
        "background-preview-frame",
        compact && "background-preview-frame--compact"
      )}
    >
      <div className="background-preview-scale">
        <CrmIntelligenceBackground />
      </div>
    </div>
  )
}

function GapDetails({ gaps }: { gaps: BackgroundGap[] }) {
  return (
    <section className="background-gap-card">
      <div className="background-gap-card__header">
        <h3>What The Red Means</h3>
        <p>
          Red marks a local fallback. The type tells you whether the gap is about
          the component API, the larger composition, or an asset.
        </p>
      </div>

      <div className="background-gap-list">
        {gaps.map((gap) => (
          <article className="background-gap-row" key={`${gap.kind}-${gap.label}`}>
            <Badge badgeStyle="light" color="danger">
              {gap.kind}
            </Badge>
            <div>
              <h4>{gap.label}</h4>
              <p>{gap.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function CrmIntelligenceBackground() {
  return (
    <div
      aria-label="CRM Intelligence Background"
      className="crm-background-canvas"
      role="group"
    >
      <div className="crm-fade crm-fade--top" />
      <div className="crm-fade crm-fade--bottom" />

      <aside className="crm-column crm-column--left" aria-hidden="true">
        <SelectionCard label="Accounts" selected />
        <SelectionCard label="Conversations" selected />
        <div className="crm-left-note">Move fast with clean enrichment blocks.</div>
        <SelectionCard label="Saved views" selected compact />
        <NumberStack />
      </aside>

      <main className="crm-column crm-column--center">
        <DealCard
          className="crm-deal--cropped"
          compact
          contact="Maya Chen, VP Sales"
          dealSize="$42,000"
          email="Send pricing package"
          intent="Medium"
          lastContacted="1 day ago"
          title="Vercel deal"
        />
        <DealCard
          contact="Josh Green, Head of Sales"
          dealSize="$55,000"
          email="Send pricing package"
          intent="High"
          lastContacted="3 days ago"
          title="WorkOS deal"
        />

        <FeatureCard
          copy="Automatically record meetings with external participants."
          icon={<MicIcon />}
          media="avatar"
          title="Auto-record meetings"
        />
        <FeatureCard
          copy="Turn meetings into searchable transcripts, follow-ups, and more."
          icon={<PencilLineIcon />}
          media="document"
          title="Generate transcripts"
        />
      </main>

      <aside className="crm-column crm-column--right">
        <WorkspacePanel />
      </aside>
    </div>
  )
}

function SelectionCard({
  compact = false,
  label,
  selected = false,
}: {
  compact?: boolean
  label: string
  selected?: boolean
}) {
  return (
    <div className={cn("crm-selection-card crm-missing", compact && "is-compact")}>
      <span>{label}</span>
      {selected ? <CheckIcon aria-hidden="true" /> : null}
    </div>
  )
}

function NumberStack() {
  return (
    <div className="crm-number-stack crm-missing">
      {[2847, 734, 186, 41, 27, 219, 56].map((value, index) => (
        <span key={value} className={index === 6 ? "is-strong" : undefined}>
          {value.toLocaleString()}
        </span>
      ))}
    </div>
  )
}

function DealCard({
  className,
  compact = false,
  contact,
  dealSize,
  email,
  intent,
  lastContacted,
  title,
}: DealCardProps) {
  const rows: DealRow[] = [
    { icon: DollarSignIcon, label: "Deal size", value: dealSize, ai: true },
    {
      icon: TargetIcon,
      label: "Buying intent",
      value: <IntentBadge value={intent} />,
      ai: true,
    },
    {
      icon: CircleDotIcon,
      label: "Next step",
      value: "Partnership discussion",
      ai: true,
    },
    {
      icon: TagIcon,
      label: "Stage",
      value: (
        <Badge badgeStyle="light" color="sky" size="lg">
          Qualification
        </Badge>
      ),
      ai: true,
    },
  ]

  return (
    <article className={cn("crm-deal-card crm-missing", className)}>
      <header className="crm-deal-card__header">
        <span className="crm-logo-mark crm-missing" aria-hidden="true">
          <LinkIcon />
        </span>
        <h4>{title}</h4>
        <span className="crm-saved-state">
          <CheckIcon aria-hidden="true" />
          Saved
        </span>
      </header>

      {!compact ? (
        <div className="crm-deal-card__summary">
          <DealSummaryRow icon={MailIcon} label="Email" value={email} />
          <DealSummaryRow
            icon={UserIcon}
            label="Contact"
            value={
              <span className="crm-contact-value">
                <Avatar size="sm">
                  <AvatarFallback size="sm">JG</AvatarFallback>
                </Avatar>
                {contact}
              </span>
            }
          />
          <DealSummaryRow
            icon={ClockIcon}
            label="Last contacted"
            value={lastContacted}
          />
        </div>
      ) : null}

      <div className="crm-deal-card__metrics">
        {rows.map((row) => (
          <DealMetricRow key={row.label} {...row} />
        ))}
      </div>
    </article>
  )
}

function DealSummaryRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType
  label: string
  value: React.ReactNode
}) {
  return (
    <div className="crm-summary-row">
      <IconTile>
        <Icon />
      </IconTile>
      <span className="crm-row-label">{label}</span>
      <span className="crm-row-value">{value}</span>
    </div>
  )
}

function DealMetricRow({ ai, icon: Icon, label, value }: DealRow) {
  return (
    <div className="crm-metric-row">
      <IconTile>
        <Icon />
      </IconTile>
      <span className="crm-row-label">
        {label}
        {ai ? (
          <Badge badgeStyle="light" color="purple" size="lg">
            AI
          </Badge>
        ) : null}
      </span>
      <span className="crm-row-value">{value}</span>
    </div>
  )
}

function IntentBadge({ value }: { value: "High" | "Medium" }) {
  return (
    <Badge
      badgeStyle="light"
      color={value === "High" ? "green" : "golden"}
      size="lg"
    >
      {value}
    </Badge>
  )
}

function IconTile({ children }: { children: React.ReactNode }) {
  return (
    <span className="crm-icon-tile crm-missing" aria-hidden="true">
      {children}
    </span>
  )
}

function FeatureCard({
  copy,
  icon,
  media,
  title,
}: {
  copy: string
  icon: React.ReactNode
  media: "avatar" | "document"
  title: string
}) {
  const [enabled, setEnabled] = React.useState(true)

  return (
    <article className="crm-feature-card crm-missing">
      <div className="crm-feature-card__media crm-missing">
        <span className="crm-feature-card__media-icon">{icon}</span>
        {media === "avatar" ? (
          <>
            <Avatar size="lg">
              <AvatarFallback size="lg">JG</AvatarFallback>
            </Avatar>
            <span className="crm-meet-mark crm-missing">
              <VideoIcon aria-hidden="true" />
            </span>
          </>
        ) : (
          <span className="crm-document-preview" />
        )}
      </div>
      <div className="crm-feature-card__content">
        <h4>{title}</h4>
        <p>{copy}</p>
      </div>
      <MissingSwitch checked={enabled} onCheckedChange={setEnabled} />
    </article>
  )
}

function MissingSwitch({
  checked = false,
  onCheckedChange,
}: {
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
}) {
  return (
    <button
      aria-checked={checked}
      aria-label="Toggle setting"
      className="crm-switch crm-missing"
      data-checked={checked ? "true" : "false"}
      onClick={() => onCheckedChange?.(!checked)}
      role="switch"
      type="button"
    >
      <span />
    </button>
  )
}

function WorkspacePanel() {
  const [activeSegment, setActiveSegment] = React.useState("Essentials")
  const [checkedRows, setCheckedRows] = React.useState<Record<string, boolean>>(
    () =>
      Object.fromEntries(
        checklistRows.map((row) => [row.label, row.checked])
      ) as Record<string, boolean>
  )

  return (
    <section className="crm-workspace-panel">
      <div className="crm-chip-row">
        <Tag icon={<UserIcon />} state="disabled" type="icon">
          Friend / Coworker
        </Tag>
        <Tag icon={<UsersIcon />} state="active" type="icon">
          Community
        </Tag>
        <Button size="icon-sm" variant="outline" aria-label="Add collaborator">
          <UsersIcon />
        </Button>
      </div>

      <div className="crm-workspace-form">
        <div className="crm-upload-row">
          <div className="crm-upload-box crm-missing">
            <ImageIcon aria-hidden="true" />
          </div>
          <div>
            <h4>Company logo</h4>
            <p>PNG, JPG, SVG</p>
          </div>
        </div>

        <Input
          className="[--bh-input-width:100%]"
          hasHelperText={false}
          label="Workspace name"
          placeholder="Enter workspace name"
          readOnly
          state="focused"
        />
        <Input
          className="[--bh-input-width:100%]"
          hasHelperText={false}
          label="Workspace handle"
          readOnly
          state="filled"
          value="work.octolane.com/yours"
        />
      </div>

      <div className="crm-segmented-control crm-missing" role="tablist">
        <button
          aria-selected={activeSegment === "Essentials"}
          onClick={() => setActiveSegment("Essentials")}
          role="tab"
          type="button"
        >
          Essentials
        </button>
        <button
          aria-selected={activeSegment === "Signals"}
          onClick={() => setActiveSegment("Signals")}
          role="tab"
          type="button"
        >
          Signals
        </button>
      </div>

      <div className="crm-checklist crm-missing">
        {checklistRows.map(({ icon: Icon, label }) => (
          <label key={label} className="crm-checklist-row">
            <Checkbox
              checked={checkedRows[label]}
              aria-label={label}
              onCheckedChange={(nextChecked) =>
                setCheckedRows((currentRows) => ({
                  ...currentRows,
                  [label]: nextChecked === true,
                }))
              }
            />
            <Icon aria-hidden="true" />
            <span>{label}</span>
          </label>
        ))}
      </div>

      <div className="crm-floating-camera crm-missing">
        <CameraIcon aria-hidden="true" />
      </div>
    </section>
  )
}
