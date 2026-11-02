import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { CardSurface } from "@/components/ui/card"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { Tag } from "@/components/ui/tag"
import {
  Toolbar,
  ToolbarButton,
  ToolbarSearch,
  ToolbarSection,
  ToolbarText,
} from "@/components/ui/toolbar"

import type { DemoDirection } from "../types"

type Status = "overdue" | "paid" | "pending"
type Region = "cairo" | "dubai" | "riyadh"

const invoices: { amount: number; id: string; region: Region; status: Status }[] = [
  { amount: 4820, id: "INV-2041", region: "cairo", status: "pending" },
  { amount: 12400, id: "INV-2042", region: "riyadh", status: "paid" },
  { amount: 7150, id: "INV-2043", region: "cairo", status: "overdue" },
  { amount: 3980, id: "INV-2044", region: "dubai", status: "pending" },
  { amount: 21300, id: "INV-2045", region: "cairo", status: "paid" },
  { amount: 5260, id: "INV-2046", region: "cairo", status: "pending" },
  { amount: 9870, id: "INV-2047", region: "riyadh", status: "overdue" },
  { amount: 2640, id: "INV-2048", region: "dubai", status: "paid" },
]

const statusColor = { overdue: "danger", paid: "green", pending: "amber" } as const

const copy = {
  ltr: {
    allRegions: "All regions",
    allStatuses: "All statuses",
    clear: "Clear all",
    count: (n: number) => `${n} ${n === 1 ? "invoice" : "invoices"}`,
    customers: ["Nile Logistics", "Atlas Foods", "Delta Pharma", "Gulf Textiles", "Orbit Telecom", "Palm Hospitality", "Sahara Energy", "Nova Retail"],
    empty: "No invoices match these filters.",
    regionLabel: "Region",
    regions: { cairo: "Cairo", dubai: "Dubai", riyadh: "Riyadh" },
    remove: (label: string) => `Remove filter: ${label}`,
    search: "Search by customer or invoice number",
    statusLabel: "Status",
    statuses: { overdue: "Overdue", paid: "Paid", pending: "Pending" },
  },
  rtl: {
    allRegions: "كل المناطق",
    allStatuses: "كل الحالات",
    clear: "مسح الكل",
    count: (n: number) => `${n} ${n === 1 ? "فاتورة" : "فواتير"}`,
    customers: ["النيل للشحن", "أطلس للأغذية", "دلتا للأدوية", "الخليج للنسيج", "أوربت للاتصالات", "بالم للضيافة", "الصحراء للطاقة", "نوفا للتجزئة"],
    empty: "لا توجد فواتير تطابق هذه التصفية.",
    regionLabel: "المنطقة",
    regions: { cairo: "القاهرة", dubai: "دبي", riyadh: "الرياض" },
    remove: (label: string) => `إزالة التصفية: ${label}`,
    search: "ابحث باسم العميل أو رقم الفاتورة",
    statusLabel: "الحالة",
    statuses: { overdue: "متأخرة", paid: "مدفوعة", pending: "قيد الانتظار" },
  },
} as const

export function Demo({ direction }: { direction: DemoDirection }) {
  const text = copy[direction]
  const [query, setQuery] = React.useState("")
  const [status, setStatus] = React.useState<Status | "all">("pending")
  const [region, setRegion] = React.useState<Region | "all">("cairo")

  const rows = invoices
    .map((invoice, index) => ({ ...invoice, customer: text.customers[index] }))
    .filter((row) => {
      const needle = query.trim().toLowerCase()
      return (
        (status === "all" || row.status === status) &&
        (region === "all" || row.region === region) &&
        (!needle || `${row.customer} ${row.id}`.toLowerCase().includes(needle))
      )
    })
  const applied = [
    ...(status === "all" ? [] : [{ clear: () => setStatus("all"), label: text.statuses[status] }]),
    ...(region === "all" ? [] : [{ clear: () => setRegion("all"), label: text.regions[region] }]),
  ]

  return (
    <div className="grid w-full gap-[var(--bh-space-3xl-16)]" dir={direction}>
      <Toolbar aria-label={text.search} layout="stack">
        <ToolbarSection wrap>
          <ToolbarSearch
            aria-label={text.search}
            className="flex-[1_1_14rem]"
            dir={direction}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={text.search}
            value={query}
            width="auto"
          />
          <Select
            aria-label={text.statusLabel}
            className="w-44"
            dir={direction}
            onValueChange={(next) => setStatus(next as Status | "all")}
            selectValue={status}
            value={status === "all" ? text.allStatuses : text.statuses[status]}
          >
            <SelectMenuItem label={text.allStatuses} value="all" />
            {(Object.keys(text.statuses) as Status[]).map((key) => (
              <SelectMenuItem key={key} label={text.statuses[key]} value={key} />
            ))}
          </Select>
          <Select
            aria-label={text.regionLabel}
            className="w-44"
            dir={direction}
            onValueChange={(next) => setRegion(next as Region | "all")}
            selectValue={region}
            value={region === "all" ? text.allRegions : text.regions[region]}
          >
            <SelectMenuItem label={text.allRegions} value="all" />
            {(Object.keys(text.regions) as Region[]).map((key) => (
              <SelectMenuItem key={key} label={text.regions[key]} value={key} />
            ))}
          </Select>
        </ToolbarSection>
        <ToolbarSection align="between" wrap>
          <ToolbarSection>
            {applied.map((filter) => (
              <Tag
                closeLabel={text.remove(filter.label)}
                key={filter.label}
                onClose={filter.clear}
                showCloseButton
                state="active"
              >
                {filter.label}
              </Tag>
            ))}
            <ToolbarButton
              disabled={applied.length === 0 && !query}
              onClick={() => {
                setQuery("")
                setStatus("all")
                setRegion("all")
              }}
              variant="link"
            >
              {text.clear}
            </ToolbarButton>
          </ToolbarSection>
          <ToolbarText aria-live="polite">{text.count(rows.length)}</ToolbarText>
        </ToolbarSection>
      </Toolbar>

      <CardSurface className="w-full">
        {rows.length === 0 ? (
          <p className="m-0 p-[var(--bh-space-5xl-24)] text-center text-sm text-muted-foreground">{text.empty}</p>
        ) : (
          <ul className="m-0 w-full list-none divide-y divide-border p-0">
            {rows.map((row) => (
              <li className="flex items-center gap-[var(--bh-space-3xl-16)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-xl-12)]" key={row.id}>
                <div className="grid min-w-0 flex-1">
                  <span className="truncate text-sm font-medium text-foreground">{row.customer}</span>
                  <span className="text-xs text-muted-foreground" dir="ltr">{row.id}</span>
                </div>
                <span className="hidden w-24 text-sm text-muted-foreground sm:block">{text.regions[row.region]}</span>
                <Badge color={statusColor[row.status]}>{text.statuses[row.status]}</Badge>
                <span className="w-20 text-end text-sm font-medium text-foreground" dir="ltr">
                  ${row.amount.toLocaleString("en-US")}
                </span>
              </li>
            ))}
          </ul>
        )}
      </CardSurface>
    </div>
  )
}
