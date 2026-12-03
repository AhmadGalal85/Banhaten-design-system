import * as React from "react"
import {
  Add as AddIcon,
  ArrowOutward as ArrowOutwardIcon,
  BarChart as BarChartIcon,
  CalendarMonth as CalendarMonthIcon,
  Delete as DeleteIcon,
  Download as DownloadIcon,
  Group as GroupIcon,
  MedicalServices as MedicalServicesIcon,
  Receipt as ReceiptIcon,
  SouthEast as SouthEastIcon,
  SpaceDashboard as SpaceDashboardIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Alert } from "@/components/ui/alert"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox, CheckboxField } from "@/components/ui/checkbox"
import { DataChart } from "@/components/ui/data-chart"
import { Divider } from "@/components/ui/divider"
import { Table, type TableColumn, type TableRowBase } from "@/components/ui/expanded/Table"
import { Input } from "@/components/ui/input"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Select, SelectMenuItem } from "@/components/ui/select"
import {
  Slideout,
  SlideoutBody,
  SlideoutContent,
  SlideoutFooter,
  SlideoutHeader,
  SlideoutTitle,
} from "@/components/ui/slideout"
import { TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { ToggleField } from "@/components/ui/toggle"
import { castPortrait } from "@/lib/portraits"

import { ExampleAppShell, ExampleSidebar } from "../../shared/app-shell"

export const meta = {
  summary:
    "The clinic dashboard behind a floating Slideout where reception builds a new patient intake form: basics, privacy, SMS delivery and the question list.",
  components: [
    "Sidebar",
    "Button",
    "Badge",
    "Tabs",
    "Data chart",
    "Item",
    "Avatar",
    "Table",
    "Slideout",
    "Input",
    "Select",
    "Checkbox",
    "Alert",
    "Toggle",
    "Divider",
  ],
}

const stats = [
  { label: "Appointments today", value: "48", change: "8%", up: true },
  { label: "New patients", value: "12", change: "3%", up: true },
  { label: "Average wait", value: "14 min", change: "2 min", up: false },
  { label: "Revenue today", value: "EGP 21.6K", change: "11%", up: true },
]

const chartData = [
  { month: "Jan", checkups: 185, followups: 80 },
  { month: "Feb", checkups: 302, followups: 200 },
  { month: "Mar", checkups: 237, followups: 120 },
  { month: "Apr", checkups: 173, followups: 190 },
  { month: "May", checkups: 209, followups: 130 },
  { month: "Jun", checkups: 282, followups: 140 },
]

type DoctorStatus = "In clinic" | "Back at 2 PM" | "On a break" | "Off today"

const doctors: { name: string; role: string; status: DoctorStatus }[] = [
  { name: "Laila Mansour", role: "Dentist · Room 2", status: "In clinic" },
  { name: "Naguib Fawzy", role: "GP · Room 1", status: "In clinic" },
  { name: "Malek Adel", role: "Kids · Room 3", status: "In clinic" },
  { name: "Zeina Farouk", role: "Eyes · Room 4", status: "Back at 2 PM" },
  { name: "Farida Mostafa", role: "Physio · Room 5", status: "On a break" },
  { name: "Seif Mahmoud", role: "Skin · Room 6", status: "Off today" },
]

const doctorBadgeColor: Record<DoctorStatus, "green" | "amber" | "neutral"> = {
  "Back at 2 PM": "amber",
  "In clinic": "green",
  "Off today": "neutral",
  "On a break": "amber",
}

type AppointmentRow = TableRowBase & {
  patient: string
  visit: string
  time: string
  doctor: string
  status: "Checked in" | "Waiting" | "Booked"
}

const appointments: AppointmentRow[] = [
  { id: "a1", patient: "Salma Nabil", visit: "Check-up", time: "9:30 AM", doctor: "Dr. Laila Mansour", status: "Checked in" },
  { id: "a2", patient: "Wesam Tarek", visit: "Follow-up", time: "10:00 AM", doctor: "Dr. Naguib Fawzy", status: "Waiting" },
  { id: "a3", patient: "Seif Mahmoud", visit: "Eye exam", time: "10:30 AM", doctor: "Dr. Zeina Farouk", status: "Booked" },
]

const columns: TableColumn<AppointmentRow>[] = [
  {
    id: "patient",
    header: "Patient",
    item: (row) => ({ type: "avatarText", name: row.patient, src: castPortrait(row.patient) }),
    width: "fill",
  },
  { id: "visit", header: "Visit", item: (row) => ({ type: "text", value: row.visit }), width: "fill" },
  { id: "time", header: "Time", item: (row) => ({ type: "text", value: row.time }), width: "fill" },
  { id: "doctor", header: "Doctor", item: (row) => ({ type: "text", value: row.doctor }), width: "fill" },
  {
    id: "status",
    header: "Status",
    item: (row) => ({
      type: "badges",
      items: [
        {
          label: row.status,
          tone: row.status === "Checked in" ? "success" : row.status === "Waiting" ? "amber" : "blue",
        },
      ],
    }),
    width: "fill",
  },
  {
    id: "actions",
    kind: "actions",
    item: (row) => ({ type: "action", icon: "more", label: `More for ${row.patient}` }),
    width: 52,
  },
]

const answerTypes = ["Short text", "Long text", "Date", "Number", "Yes or no"]

type Question = { id: string; label: string; type: string; required: boolean }

const initialQuestions: Question[] = [
  { id: "q1", label: "Full name", type: "Short text", required: true },
  { id: "q2", label: "Date of birth", type: "Date", required: true },
  { id: "q3", label: "Allergies", type: "Long text", required: false },
]

const cardClass =
  "rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)]"

function ClinicDashboard() {
  const [range, setRange] = React.useState("week")
  const spec = React.useMemo(
    () => ({
      categoryKey: "month",
      data: chartData,
      family: "bar" as const,
      legend: true,
      series: [
        { key: "checkups", label: "Check-ups" },
        { key: "followups", label: "Follow-ups" },
      ],
    }),
    []
  )

  return (
    <ExampleAppShell
      sidebar={
        <ExampleSidebar
          groups={[
            {
              label: "Clinic",
              items: [
                { label: "Overview", icon: <SpaceDashboardIcon />, active: true },
                { label: "Appointments", icon: <CalendarMonthIcon /> },
                { label: "Patients", icon: <GroupIcon /> },
                { label: "Doctors", icon: <MedicalServicesIcon /> },
                { label: "Billing", icon: <ReceiptIcon /> },
                { label: "Reports", icon: <BarChartIcon /> },
              ],
            },
          ]}
        />
      }
    >
      <main className="flex flex-1 flex-col gap-[var(--bh-space-4xl-20)] px-[var(--bh-space-8xl-48)] py-[var(--bh-space-6xl-32)]">
        <header className="flex items-center justify-between gap-[var(--bh-space-3xl-16)]">
          <div className="flex flex-col gap-[var(--bh-space-xs-4)]">
            <h1 className="m-0 bh-text-heading-md-semibold text-[var(--bh-content-default)]">
              Good morning, Farida
            </h1>
            <p className="m-0 bh-text-body-md-regular text-[var(--bh-content-subtle)]">
              Here is what is happening at City Clinic today.
            </p>
          </div>
          <div className="flex items-center gap-[var(--bh-space-md-8)]">
            <Button size="md" variant="secondary">
              <DownloadIcon aria-hidden="true" />
              Export
            </Button>
            <Button size="md">
              <AddIcon aria-hidden="true" />
              New appointment
            </Button>
          </div>
        </header>

        <section aria-label="Today at a glance" className="grid grid-cols-4 gap-[var(--bh-space-3xl-16)]">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`${cardClass} flex flex-col gap-[var(--bh-space-md-8)] p-[var(--bh-space-3xl-16)]`}
            >
              <p className="m-0 bh-text-body-sm-medium text-[var(--bh-content-subtle)]">{stat.label}</p>
              <div className="flex flex-col gap-[var(--bh-space-xs-4)]">
                <p className="m-0 bh-text-heading-md-semibold text-[var(--bh-content-default)]">{stat.value}</p>
                <div className="flex items-center gap-[var(--bh-space-sm-6)]">
                  <Badge
                    badgeStyle="light"
                    color={stat.up ? "green" : "danger"}
                    size="sm"
                    type="leading-icon"
                  >
                    {stat.up ? <ArrowOutwardIcon aria-hidden="true" /> : <SouthEastIcon aria-hidden="true" />}
                    {stat.change}
                  </Badge>
                  <span className="bh-text-body-xs-regular text-[var(--bh-content-muted)]">vs last week</span>
                </div>
              </div>
            </div>
          ))}
        </section>

        <div className="flex gap-[var(--bh-space-3xl-16)]">
          <section
            aria-label="Appointments this week"
            className={`${cardClass} flex min-w-0 flex-1 flex-col gap-[var(--bh-space-3xl-16)] p-[var(--bh-space-5xl-24)]`}
          >
            <div className="flex items-center justify-between">
              <h2 className="m-0 bh-text-body-lg-semibold text-[var(--bh-content-default)]">
                Appointments this week
              </h2>
              <TabsRoot onValueChange={setRange} value={range}>
                <TabsList aria-label="Range" size="sm" variant="underline">
                  <TabsTrigger value="week">Week</TabsTrigger>
                  <TabsTrigger value="month">Month</TabsTrigger>
                  <TabsTrigger value="year">Year</TabsTrigger>
                </TabsList>
              </TabsRoot>
            </div>
            <DataChart className="h-[300px] w-full" label="Appointments this week" spec={spec} />
          </section>

          <section
            aria-label="Today's doctors"
            className={`${cardClass} flex w-[320px] shrink-0 flex-col gap-[var(--bh-space-xl-12)] p-[var(--bh-space-5xl-24)]`}
          >
            <div className="flex items-center justify-between">
              <h2 className="m-0 bh-text-body-lg-semibold text-[var(--bh-content-default)]">Today's doctors</h2>
              <Button inline size="default" variant="link">
                Schedule
              </Button>
            </div>
            <div className="flex flex-1 flex-col justify-between">
              {doctors.map((doctor) => (
                <Item key={doctor.name} size="sm">
                  <ItemMedia variant="default">
                    <Avatar size="md">
                      <AvatarImage alt="" src={castPortrait(doctor.name)} />
                    </Avatar>
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle>{doctor.name}</ItemTitle>
                    <ItemDescription>{doctor.role}</ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <Badge badgeStyle="light" color={doctorBadgeColor[doctor.status]} size="sm" type="dot">
                      {doctor.status}
                    </Badge>
                  </ItemActions>
                </Item>
              ))}
            </div>
          </section>
        </div>

        <section aria-label="Next appointments" className={`${cardClass} overflow-hidden`}>
          <div className="flex items-center justify-between px-[var(--bh-space-4xl-20)] py-[var(--bh-space-3xl-16)]">
            <h2 className="m-0 bh-text-body-lg-semibold text-[var(--bh-content-default)]">Next appointments</h2>
            <Button inline size="default" variant="link">
              View all
            </Button>
          </div>
          <Table columns={columns} framed={false} rows={appointments} size="sm" />
        </section>
      </main>
    </ExampleAppShell>
  )
}

function FormSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section aria-label={title} className="flex flex-col gap-[var(--bh-space-3xl-16)]">
      <h3 className="m-0 bh-text-body-md-semibold text-[var(--bh-content-default)]">{title}</h3>
      {children}
    </section>
  )
}

function IntakeForm() {
  const [questions, setQuestions] = React.useState(initialQuestions)

  const update = (id: string, patch: Partial<Question>) =>
    setQuestions((list) => list.map((q) => (q.id === id ? { ...q, ...patch } : q)))

  return (
    <div className="flex flex-col gap-[var(--bh-space-5xl-24)]">
      <FormSection title="Basics">
        <Input className="w-full" defaultValue="New patient intake" isRequired label="Form name" state="filled" />
        <Input
          className="w-full"
          defaultValue="A few questions so the doctor is ready for you."
          label="Note for patients"
          state="filled"
        />
      </FormSection>
      <Divider className="w-full" />
      <FormSection title="Privacy">
        <CheckboxField
          defaultChecked
          description="Reception sees that the form is done, not what it says"
          label="Only the treating doctor can see the answers"
        />
        <Alert status="warning" title="Answers become part of the medical record" />
      </FormSection>
      <Divider className="w-full" />
      <FormSection title="Delivery">
        <ToggleField
          controlPosition="end"
          defaultChecked
          label="Send the form by SMS when a visit is booked"
          size="sm"
        />
      </FormSection>
      <Divider className="w-full" />
      <FormSection title="Questions">
        <div className="flex flex-col gap-[var(--bh-space-3xl-16)]">
          <div className="flex items-center gap-[var(--bh-space-md-8)] bh-text-body-xs-semibold text-[var(--bh-content-subtle)]">
            <span className="min-w-0 flex-1">Question</span>
            <span className="w-[140px]">Answer type</span>
            <span className="w-[72px] text-center">Required</span>
            <span aria-hidden="true" className="w-[32px]" />
          </div>
          {questions.map((question) => (
            <div key={question.id} className="flex items-center gap-[var(--bh-space-md-8)]">
              <Input
                aria-label="Question"
                className="w-auto min-w-0 flex-1"
                defaultValue={question.label}
                hasLabel={false}
                size="sm"
                state="filled"
              />
              <Select
                aria-label="Answer type"
                className="w-[140px] shrink-0"
                hasLabel={false}
                onValueChange={(value) => update(question.id, { type: value })}
                selectValue={question.type}
                size="sm"
                state="filled"
                value={question.type}
              >
                {answerTypes.map((type) => (
                  <SelectMenuItem key={type} label={type} selected={type === question.type} value={type} />
                ))}
              </Select>
              <div className="flex w-[72px] shrink-0 items-center justify-center">
                <Checkbox
                  aria-label={`${question.label} is required`}
                  checked={question.required}
                  onCheckedChange={(checked) => update(question.id, { required: checked === true })}
                />
              </div>
              <Button
                aria-label={`Delete ${question.label}`}
                onClick={() => setQuestions((list) => list.filter((q) => q.id !== question.id))}
                size="icon-sm"
                variant="ghost"
              >
                <DeleteIcon aria-hidden="true" />
              </Button>
            </div>
          ))}
          <div>
            <Button
              onClick={() =>
                setQuestions((list) => [
                  ...list,
                  { id: `q${Date.now()}`, label: "New question", type: "Short text", required: false },
                ])
              }
              size="sm"
              variant="ghost"
            >
              <AddIcon aria-hidden="true" />
              Add question
            </Button>
          </div>
        </div>
      </FormSection>
    </div>
  )
}

export function Screen() {
  const [host, setHost] = React.useState<HTMLDivElement | null>(null)
  const [open, setOpen] = React.useState(true)

  return (
    <div ref={setHost} className="relative flex flex-1 flex-col bg-[var(--bh-bg-default)] [contain:layout]">
      <div className="flex h-[988px] flex-col overflow-hidden rounded-[var(--bh-radius-4xl-20)] border border-[var(--bh-border-default)]">
        <ClinicDashboard />
      </div>
      {open && <div aria-hidden="true" className="absolute inset-0 bg-[var(--bh-bg-backdrop)]" />}
      {host && (
        <Slideout modal={false} onOpenChange={setOpen} open={open}>
          <SlideoutContent
            aria-describedby={undefined}
            container={host}
            onCloseAutoFocus={(event) => event.preventDefault()}
            onInteractOutside={(event) => event.preventDefault()}
            onOpenAutoFocus={(event) => event.preventDefault()}
            size="lg"
            variant="floating"
          >
            <SlideoutHeader
              action={
                <Button inline size="default" variant="link">
                  Preview
                </Button>
              }
            >
              <SlideoutTitle>New intake form</SlideoutTitle>
            </SlideoutHeader>
            <SlideoutBody>
              <IntakeForm />
            </SlideoutBody>
            <SlideoutFooter>
              <Button onClick={() => setOpen(false)} size="md" variant="soft">
                Cancel
              </Button>
              <Button onClick={() => setOpen(false)} size="md">
                Save form
              </Button>
            </SlideoutFooter>
          </SlideoutContent>
        </Slideout>
      )}
    </div>
  )
}
