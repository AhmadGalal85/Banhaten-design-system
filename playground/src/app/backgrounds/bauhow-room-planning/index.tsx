import { LockIcon } from "lucide-react"

import { Breadcrumbs } from "@/banban-components/Breadcrumbs"
import { Tabs } from "@/banban-components/Tabs"
import { ToggleField } from "@/components/ui/toggle"
import {
  ActivityIcon,
  Badge,
  Button,
  ChevronDownIcon,
  CircleDotIcon,
  CreditCardIcon,
  DollarSignIcon,
  FolderIcon,
  HomeIcon,
  Input,
  ListIcon,
  MailIcon,
  MoreHorizontalIcon,
  React,
  SearchIcon,
  Select,
  SparklesIcon,
  UsersIcon,
  ZapIcon,
  cn,
  type BackgroundImplementationProps,
} from "../shared"
import "./styles.css"

type RoomPlanningDirection = "ltr" | "rtl"

type RoomPlanningCopy = {
  address: string
  adjacentBelow: string
  adjacentBelowValue: string
  basementDepth: string
  basementPlaceholder: string
  brand: string
  captureSlopedRoof: string
  components: string
  customers: string
  deals: string
  documents: string
  exteriorWallArea: string
  floorArea: string
  floorAreaValue: string
  generalDescription: string
  generalTitle: string
  heatPumps: string
  heating: string
  inferredDescription: string
  inferredTitle: string
  inbox: string
  livingRoom: string
  planning: string
  photovoltaics: string
  projectName: string
  projects: string
  room: string
  roomAreasDescription: string
  roomAreasTitle: string
  roomEnvelopeValue: string
  roomName: string
  roomNameValue: string
  roomPlanning: string
  saveDraft: string
  specialDescription: string
  specialTitle: string
  subsidies: string
  targetTemperature: string
  targetTemperatureValue: string
  tasks: string
  unheatedAdjacentSpace: string
  windowExposure: string
  windowExposureValue: string
}

const roomPlanningCopy: Record<RoomPlanningDirection, RoomPlanningCopy> = {
  ltr: {
    address: "3045, 5th Avenue, NY",
    adjacentBelow: "Adjacent below",
    adjacentBelowValue: "heated above 15 °C",
    basementDepth: "Basement depth",
    basementPlaceholder: "Select a value...",
    brand: "Bauhow",
    captureSlopedRoof: "Capture sloped roof",
    components: "Components",
    customers: "Customers",
    deals: "Deals",
    documents: "Documents",
    exteriorWallArea: "External wall area (m²)",
    floorArea: "Floor area (m²)",
    floorAreaValue: "10",
    generalDescription: "Name and basic classification of the room.",
    generalTitle: "General room information",
    heatPumps: "Heat pumps",
    heating: "Heating",
    inferredDescription:
      "Completed continuation for exposed walls and glazing.",
    inferredTitle: "Room envelope",
    inbox: "Inbox",
    livingRoom: "Living Room",
    planning: "Planning",
    photovoltaics: "Photovoltaics",
    projectName: "Projects",
    projects: "Projects",
    room: "Room",
    roomAreasDescription:
      "Areas, height, target temperature, and adjacent spaces for the heat load.",
    roomAreasTitle: "Room areas and temperatures",
    roomEnvelopeValue: "18",
    roomName: "Room name",
    roomNameValue: "Living Room",
    roomPlanning: "Room-by-room planning",
    saveDraft: "Save draft",
    specialDescription:
      "Optional details for sloped roofs and unheated adjacent rooms.",
    specialTitle: "Special room geometry",
    subsidies: "Subsidies",
    targetTemperature: "Target temperature",
    targetTemperatureValue: "20 °C",
    tasks: "Tasks",
    unheatedAdjacentSpace: "Unheated adjacent space",
    windowExposure: "Window exposure",
    windowExposureValue: "Medium glazing",
  },
  rtl: {
    address: "٣٠٤٥، الجادة الخامسة، نيويورك",
    adjacentBelow: "المساحة أسفل الغرفة",
    adjacentBelowValue: "مدفأة فوق ١٥ °C",
    basementDepth: "عمق القبو",
    basementPlaceholder: "اختر قيمة...",
    brand: "Bauhow",
    captureSlopedRoof: "تسجيل السقف المائل",
    components: "المكونات",
    customers: "العملاء",
    deals: "الصفقات",
    documents: "المستندات",
    exteriorWallArea: "مساحة الجدار الخارجي (م²)",
    floorArea: "مساحة الأرضية (م²)",
    floorAreaValue: "١٠",
    generalDescription: "اسم الغرفة وتصنيفها الأساسي.",
    generalTitle: "معلومات الغرفة العامة",
    heatPumps: "المضخات الحرارية",
    heating: "التدفئة",
    inferredDescription: "استكمال محسوب للجدران المكشوفة والزجاج.",
    inferredTitle: "غلاف الغرفة",
    inbox: "الوارد",
    livingRoom: "غرفة المعيشة",
    planning: "التخطيط",
    photovoltaics: "الألواح الشمسية",
    projectName: "المشاريع",
    projects: "المشاريع",
    room: "الغرفة",
    roomAreasDescription:
      "المساحات والارتفاع ودرجة الحرارة والمساحات المجاورة لحساب الحمل الحراري.",
    roomAreasTitle: "مساحات الغرفة ودرجات الحرارة",
    roomEnvelopeValue: "١٨",
    roomName: "اسم الغرفة",
    roomNameValue: "غرفة المعيشة",
    roomPlanning: "تخطيط غرفة بغرفة",
    saveDraft: "حفظ المسودة",
    specialDescription: "تفاصيل اختيارية للأسقف المائلة والغرف غير المدفأة.",
    specialTitle: "هندسة الغرفة الخاصة",
    subsidies: "الدعم",
    targetTemperature: "درجة الحرارة المستهدفة",
    targetTemperatureValue: "20 °C",
    tasks: "المهام",
    unheatedAdjacentSpace: "مساحة مجاورة غير مدفأة",
    windowExposure: "تعرض النوافذ",
    windowExposureValue: "زجاج متوسط",
  },
}

const primaryNavItems = [
  { icon: MailIcon, key: "inbox" },
  { icon: UsersIcon, key: "customers" },
  { active: true, icon: FolderIcon, key: "projects" },
  { icon: ListIcon, key: "tasks" },
  { icon: SparklesIcon, key: "documents" },
  { icon: CreditCardIcon, key: "deals" },
] satisfies Array<{
  active?: boolean
  icon: React.ElementType
  key: keyof RoomPlanningCopy
}>

const planningNavItems = [
  { icon: ActivityIcon, key: "heatPumps", locked: true },
  { icon: ZapIcon, key: "photovoltaics" },
  { icon: DollarSignIcon, key: "subsidies" },
] satisfies Array<{
  icon: React.ElementType
  key: keyof RoomPlanningCopy
  locked?: boolean
}>

export function BauhowRoomPlanningBackground({
  rtl = false,
}: BackgroundImplementationProps) {
  return <BauhowRoomPlanningScene direction={rtl ? "rtl" : "ltr"} />
}

export function BauhowRoomPlanningRtlBackground() {
  return <BauhowRoomPlanningScene direction="rtl" />
}

function BauhowRoomPlanningScene({
  direction,
}: {
  direction: RoomPlanningDirection
}) {
  const copy = roomPlanningCopy[direction]
  const isRtl = direction === "rtl"

  return (
    <div
      aria-label={isRtl ? "اختبار تخطيط غرفة Bauhow" : "Bauhow room planning background"}
      className={cn("room-planning-canvas", isRtl && "is-rtl")}
      data-theme="orange"
      dir={direction}
      role="group"
    >
      <section
        className="room-planning-shell room-planning-marker room-planning-marker--missing"
        data-gap="layout/composition pattern"
        data-gap-id="room-planning-workspace-shell"
      >
        <RoomPlanningSidebar copy={copy} />
        <main className="room-planning-main">
          <RoomPlanningTopbar copy={copy} direction={direction} />
          <RoomPlanningContent copy={copy} direction={direction} />
        </main>
      </section>
    </div>
  )
}

function RoomPlanningSidebar({ copy }: { copy: RoomPlanningCopy }) {
  return (
    <aside
      className="room-planning-sidebar room-planning-marker room-planning-marker--missing"
      data-gap="component"
      data-gap-id="room-planning-sidebar-navigation"
    >
      <div
        className="room-planning-brand room-planning-marker room-planning-marker--approx"
        data-gap="icon asset"
        data-gap-id="room-planning-brand-glyphs"
      >
        <span className="room-planning-brand__mark" aria-hidden="true">
          <HomeIcon />
        </span>
        <strong>{copy.brand}</strong>
        <ChevronDownIcon aria-hidden="true" />
      </div>

      <Button
        aria-label="Search"
        className="room-planning-search-button"
        size="icon-sm"
        type="button"
        variant="ghost"
      >
        <SearchIcon />
      </Button>

      <nav className="room-planning-nav" aria-label={copy.projects}>
        {primaryNavItems.map(({ active, icon: Icon, key }) => (
          <span
            className={cn("room-planning-nav-row", active && "is-active")}
            key={key}
          >
            <Icon aria-hidden="true" />
            <span>{copy[key]}</span>
          </span>
        ))}
      </nav>

      <div className="room-planning-section-label">
        <span>{copy.planning}</span>
        <ChevronDownIcon aria-hidden="true" />
      </div>

      <nav className="room-planning-nav room-planning-nav--planning" aria-label={copy.planning}>
        {planningNavItems.map(({ icon: Icon, key, locked }) => (
          <span className="room-planning-nav-row" key={key}>
            <Icon aria-hidden="true" />
            <span>{copy[key]}</span>
            {locked ? (
              <Badge
                aria-label="Locked"
                badgeStyle="solid"
                className="room-planning-lock"
                color="amber"
                size="xs"
              >
                <LockIcon aria-hidden="true" />
              </Badge>
            ) : null}
          </span>
        ))}
      </nav>
    </aside>
  )
}

function RoomPlanningTopbar({
  copy,
  direction,
}: {
  copy: RoomPlanningCopy
  direction: RoomPlanningDirection
}) {
  return (
    <header
      className="room-planning-topbar room-planning-marker room-planning-marker--approx"
      data-gap="component"
      data-gap-id="room-planning-breadcrumb-tabs"
    >
      <Breadcrumbs
        aria-label={copy.roomPlanning}
        dir={direction}
        items={[
          {
            href: "#background-bauhow-room-planning",
            icon: <FolderIcon />,
            label: copy.projectName,
          },
          {
            href: "#background-bauhow-room-planning",
            icon: <CircleDotIcon />,
            label: copy.address,
          },
          {
            href: "#background-bauhow-room-planning",
            icon: <FolderIcon />,
            label: copy.roomPlanning,
          },
          {
            current: true,
            label: copy.livingRoom,
          },
        ]}
        separator="chevron"
      />
    </header>
  )
}

function RoomPlanningContent({
  copy,
  direction,
}: {
  copy: RoomPlanningCopy
  direction: RoomPlanningDirection
}) {
  const isRtl = direction === "rtl"

  return (
    <div className="room-planning-content">
      <header className="room-planning-page-title">
        <div>
          <span className="room-planning-title-icon" aria-hidden="true" />
          <h3>{copy.livingRoom}</h3>
        </div>
        <Button
          aria-label="More room actions"
          className="room-planning-title-more"
          size="icon-xs"
          type="button"
          variant="ghost"
        >
          <MoreHorizontalIcon />
        </Button>
      </header>

      <Tabs
        activeIndex={0}
        ariaLabel={copy.livingRoom}
        className="room-planning-tabs"
        dir={direction}
        items={[copy.room, copy.components, copy.heating]}
        size="sm"
        variant="underline"
      />

      <div
        className="room-planning-form room-planning-marker room-planning-marker--approx"
        data-gap="component"
        data-gap-id="room-planning-form-sections"
      >
        <RoomPlanningSection
          description={copy.generalDescription}
          title={copy.generalTitle}
        >
          <RoomInputField
            direction={direction}
            label={copy.roomName}
            value={copy.roomNameValue}
          />
        </RoomPlanningSection>

        <RoomPlanningSection
          description={copy.roomAreasDescription}
          title={copy.roomAreasTitle}
        >
          <div className="room-planning-field-stack">
            <RoomInputField
              direction={direction}
              label={copy.targetTemperature}
              value={copy.targetTemperatureValue}
            />
            <RoomInputField
              direction={direction}
              label={copy.floorArea}
              value={copy.floorAreaValue}
            />
            <RoomSelectField
              direction={direction}
              label={copy.basementDepth}
              placeholder={copy.basementPlaceholder}
            />
            <RoomSelectField
              direction={direction}
              label={copy.adjacentBelow}
              value={copy.adjacentBelowValue}
            />
          </div>
        </RoomPlanningSection>

        <RoomPlanningSection
          description={copy.specialDescription}
          title={copy.specialTitle}
        >
          <div className="room-planning-toggle-stack">
            <ToggleField
              className="room-planning-toggle"
              defaultChecked
              label={copy.captureSlopedRoof}
              size="md"
            />
            <ToggleField
              className="room-planning-toggle"
              label={copy.unheatedAdjacentSpace}
              size="md"
            />
          </div>
        </RoomPlanningSection>

        <section
          className="room-planning-completion room-planning-marker room-planning-marker--inferred"
          data-gap="inferred continuation"
          data-gap-id="room-planning-inferred-continuation"
        >
          <div>
            <h4>{copy.inferredTitle}</h4>
            <p>{copy.inferredDescription}</p>
          </div>
          <div className="room-planning-completion__fields">
            <RoomSelectField
              direction={direction}
              label={copy.windowExposure}
              value={copy.windowExposureValue}
            />
            <RoomInputField
              direction={direction}
              label={copy.exteriorWallArea}
              value={copy.roomEnvelopeValue}
            />
            <Button
              className="room-planning-save"
              size="sm"
              type="button"
              variant="outline"
            >
              {copy.saveDraft}
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}

function RoomPlanningSection({
  children,
  description,
  title,
}: {
  children: React.ReactNode
  description: string
  title: string
}) {
  return (
    <section className="room-planning-section">
      <div className="room-planning-section__copy">
        <h4>{title}</h4>
        <p>{description}</p>
      </div>
      <div className="room-planning-section__controls">{children}</div>
    </section>
  )
}

function RoomInputField({
  direction,
  label,
  value,
}: {
  direction: RoomPlanningDirection
  label: string
  value: string
}) {
  return (
    <Input
      className="room-planning-field"
      dir={direction}
      hasHelperText={false}
      hasInformationIcon={false}
      kind="inline-add-on"
      label={label}
      readOnly
      size="md"
      state="filled"
      value={value}
    />
  )
}

function RoomSelectField({
  direction,
  label,
  placeholder,
  value,
}: {
  direction: RoomPlanningDirection
  label: string
  placeholder?: string
  value?: string
}) {
  return (
    <Select
      className="room-planning-field"
      dir={direction}
      hasHelperText={false}
      hasInformationIcon={false}
      hasLeadingIcon={false}
      hasTrailingIcon={false}
      label={label}
      placeholder={placeholder}
      size="md"
      state={value ? "filled" : "default"}
      value={value}
    />
  )
}
