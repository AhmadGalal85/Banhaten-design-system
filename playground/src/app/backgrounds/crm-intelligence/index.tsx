import {
  React,
  Badge,
  Button,
  CameraIcon,
  CheckIcon,
  Checkbox,
  CircleDotIcon,
  ClockIcon,
  DollarSignIcon,
  ImageIcon,
  Input,
  LinkIcon,
  MailIcon,
  MapPinIcon,
  MicIcon,
  PencilLineIcon,
  SparklesIcon,
  SegmentedControl,
  SegmentedControlItem,
  Tag,
  TagIcon,
  TargetIcon,
  UserIcon,
  UsersIcon,
  VideoIcon,
  Avatar,
  AvatarFallback,
  cn,
  type DealCardProps,
  type DealRow,
} from "../shared"
import "./styles.css"

const checklistRows = [
  { icon: TagIcon, label: "Industry", checked: true },
  { icon: MapPinIcon, label: "Region", checked: true },
  { icon: TagIcon, label: "Account segment", checked: true },
  { icon: TargetIcon, label: "ICP fit score", checked: true },
  { icon: SparklesIcon, label: "AI enrichment", checked: false },
]

export function CrmIntelligenceBackground() {
  return (
    <div
      aria-label="CRM Intelligence Background"
      className="crm-background-canvas"
      data-gap-id="background-shell"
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
          targetId="deal-card"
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
  targetId,
  title,
}: DealCardProps & { targetId?: string }) {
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
    <article
      className={cn("crm-deal-card crm-missing", className)}
      data-gap-id={targetId}
    >
      <header className="crm-deal-card__header">
        <span
          className="crm-logo-mark crm-missing"
          data-gap-id="brand-logo-mark"
          aria-hidden="true"
        >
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
    <span
      className="crm-icon-tile crm-missing"
      data-gap-id="icon-tile"
      aria-hidden="true"
    >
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
      <div
        className="crm-feature-card__media crm-missing"
        data-gap-id="meeting-thumbnails"
      >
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
      data-gap-id="switch"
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
          <div className="crm-upload-box crm-missing" data-gap-id="media-upload">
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

      <div className="crm-segmented-control-wrap">
        <SegmentedControl
          aria-label="Workspace configuration"
          className="crm-segmented-control"
          density="comfortable"
          onValueChange={(value) =>
            setActiveSegment(typeof value === "string" ? value : "")
          }
          value={activeSegment}
        >
          <SegmentedControlItem value="Essentials">
          Essentials
          </SegmentedControlItem>
          <SegmentedControlItem value="Signals">Signals</SegmentedControlItem>
        </SegmentedControl>
      </div>

      <div className="crm-checklist crm-missing" data-gap-id="checklist-panel">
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
