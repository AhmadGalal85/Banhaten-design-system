import * as React from "react"
import {
  Add as AddIcon,
  ArrowOutward as ArrowOutwardIcon,
  BarChart as BarChartIcon,
  CalendarMonth as CalendarMonthIcon,
  Download as DownloadIcon,
  Group as GroupIcon,
  MedicalServices as MedicalServicesIcon,
  Receipt as ReceiptIcon,
  SouthEast as SouthEastIcon,
  SpaceDashboard as SpaceDashboardIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DataChart } from "@/components/ui/data-chart"
import { Table, type TableColumn, type TableRowBase } from "@/components/ui/expanded/Table"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { castPortrait } from "@/lib/portraits"

import { ExampleAppShell, ExampleSidebar } from "../../shared/app-shell"

export const meta = {
  summary:
    "A clinic's morning view: four KPI cards, weekly appointments by visit type, who is in today and the next appointments.",
  components: ["Sidebar", "Button", "Badge", "Tabs", "Data chart", "Item", "Avatar", "Table"],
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

const cardClass =
  "rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)]"

export function Screen() {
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
                <p className="m-0 bh-text-heading-xl-medium text-[var(--bh-content-default)]">{stat.value}</p>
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
