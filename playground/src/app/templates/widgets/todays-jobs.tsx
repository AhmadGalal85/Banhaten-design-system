import * as React from "react"
import { CheckCircle2Icon, ChevronRightIcon } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import avatar1 from "../../../../../registry/assets/avatars/avatar-03.jpg"
import avatar2 from "../../../../../registry/assets/avatars/avatar-04.jpg"
import avatar3 from "../../../../../registry/assets/avatars/avatar-05.jpg"
import { WidgetCard } from "./shared"
import "./todays-jobs.css"

type JobStatus = "In progress" | "Scheduled" | "Completed"
const statuses: JobStatus[] = ["In progress", "Scheduled", "Completed"]
const initialJobs = [
  { id: "JOB-2451", vehicle: "2020 Mazda CX-5", time: "13:00–14:00", service: "Full-front PPF", technician: "Sara Miller", avatar: avatar1, bay: "Bay 1", status: "In progress" as JobStatus },
  { id: "JOB-2452", vehicle: "2024 Chevrolet Corvette", time: "13:15–14:00", service: "Ceramic window tint", technician: "Alex Rivera", avatar: avatar2, bay: "Bay 2", status: "In progress" as JobStatus },
  { id: "JOB-2453", vehicle: "2022 Subaru WRX", time: "13:00–15:00", service: "Full-color change wrap", technician: "Jordan Lee", avatar: avatar3, bay: "Bay 3", status: "In progress" as JobStatus },
  { id: "JOB-2454", vehicle: "2023 Porsche Macan", time: "15:00–16:00", service: "Ceramic coating", technician: "Sara Miller", avatar: avatar1, bay: "Bay 1", status: "Scheduled" as JobStatus },
]

export function TodaysJobsWidget() {
  const [jobs, setJobs] = React.useState(initialJobs)
  const [filter, setFilter] = React.useState<JobStatus | "All">("In progress")
  const [selected, setSelected] = React.useState<string | null>(null)
  const [notice, setNotice] = React.useState("")
  const detailPrefix = React.useId()
  const options = statuses.map((status) => `${status} ${jobs.filter((job) => job.status === status).length}`)
  const visibleJobs = jobs.filter((job) => filter === "All" || job.status === filter)

  function updateStatus(id: string, status: JobStatus) {
    setJobs((items) => items.map((job) => job.id === id ? { ...job, status } : job))
    setSelected(null)
    setNotice(`${id} ${status === "Completed" ? "marked complete" : "started"}.`)
  }

  return <WidgetCard label="Today’s jobs" tone="neutral">
    <header className="bh-business__header">
      <h2>Today’s jobs</h2>
      <Button size="sm" variant="ghost" aria-pressed={filter === "All"} onClick={() => { setFilter(filter === "All" ? "In progress" : "All"); setSelected(null) }}>{filter === "All" ? "Show in progress" : "View all"}<ChevronRightIcon aria-hidden="true" data-rtl-flip="true" /></Button>
    </header>
    <div className="bh-widget__body">
      <SegmentedControl className="bh-jobs__filters" aria-label="Job status" density="compact" type="single" value={filter === "All" ? "" : filter} onValueChange={(value) => { if (statuses.includes(value as JobStatus)) { setFilter(value as JobStatus); setSelected(null) } }}>
        {statuses.map((status, index) => <SegmentedControlItem key={status} value={status} aria-label={options[index]}><span>{status}</span><strong>{jobs.filter((job) => job.status === status).length}</strong></SegmentedControlItem>)}
      </SegmentedControl>
      <ul className="bh-jobs__list" aria-label={filter === "All" ? "All jobs today" : `${filter} jobs`}>
        {visibleJobs.map((job) => <li key={job.id}>
          <Button variant="ghost" className="bh-jobs__row" data-status={job.status} aria-label={`View ${job.vehicle}, ${job.id}, ${job.status}`} aria-expanded={selected === job.id} aria-controls={`${detailPrefix}-${job.id}`} onClick={() => setSelected(selected === job.id ? null : job.id)}>
            <span className="bh-jobs__copy"><strong>{job.vehicle}</strong><span className="bh-jobs__meta"><time>{job.time}</time><span>{job.service}</span></span>{filter === "All" && <span className="bh-jobs__status">{job.status}</span>}</span>
            <Avatar size="lg"><AvatarImage src={job.avatar} alt={job.technician} /><AvatarFallback>{job.technician.split(" ").map((name) => name[0]).join("")}</AvatarFallback></Avatar>
          </Button>
          <div id={`${detailPrefix}-${job.id}`} hidden={selected !== job.id} className="bh-business__panel">
            <div className="bh-widget__row"><strong>{job.id}</strong><Badge color="neutral" badgeStyle="outline">{job.status}</Badge></div>
            <dl className="bh-business__facts"><div><dt>Technician</dt><dd>{job.technician}</dd></div><div><dt>Workspace</dt><dd>{job.bay}</dd></div><div><dt>Service</dt><dd>{job.service}</dd></div></dl>
            {job.status !== "Completed" && <Button size="sm" onClick={() => updateStatus(job.id, job.status === "Scheduled" ? "In progress" : "Completed")}>{job.status === "Scheduled" ? "Start job" : "Mark complete"}</Button>}
          </div>
        </li>)}
      </ul>
      {visibleJobs.length === 0 && <div className="bh-business__empty"><CheckCircle2Icon aria-hidden="true" /><strong>{filter === "Completed" ? "No completed jobs yet" : `No ${filter.toLowerCase()} jobs`}</strong><p className="bh-widget__muted">{filter === "Completed" ? "Finished work will appear here." : "View all to see the rest of today’s work."}</p></div>}
      {notice && <p className="bh-business__notice" role="status">{notice}</p>}
    </div>
    <footer className="bh-business__footnote">Sep 8 · {jobs.length} jobs today · Sample schedule</footer>
  </WidgetCard>
}
