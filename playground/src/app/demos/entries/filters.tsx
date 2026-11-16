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
type Region = "banha" | "cairo" | "alexandria"

const invoices: { amount: number; id: string; region: Region; status: Status }[] = [
  { amount: 241000, id: "INV-2041", region: "banha", status: "pending" },
  { amount: 620000, id: "INV-2042", region: "cairo", status: "paid" },
  { amount: 357500, id: "INV-2043", region: "banha", status: "overdue" },
  { amount: 199000, id: "INV-2044", region: "alexandria", status: "pending" },
  { amount: 1065000, id: "INV-2045", region: "banha", status: "paid" },
  { amount: 263000, id: "INV-2046", region: "banha", status: "pending" },
  { amount: 493500, id: "INV-2047", region: "cairo", status: "overdue" },
  { amount: 132000, id: "INV-2048", region: "alexandria", status: "paid" },
]

const statusColor = { overdue: "danger", paid: "green", pending: "amber" } as const

const copy = {
  ltr: {
    allRegions: "All regions",
    allStatuses: "All statuses",
    clear: "Clear all",
    count: (n: number) => `${n} ${n === 1 ? "invoice" : "invoices"}`,
    customers: ["Farid Nada Pharmacy", "Qalyubia Fresh", "Atrib Clinics", "Qalyubia Textiles", "Moshtohor Farms", "Al-Fellal Bookshop", "Ramses Print House", "Nile Shipping"],
    empty: "No invoices match these filters.",
    regionLabel: "Region",
    regions: { banha: "Banha", cairo: "Cairo", alexandria: "Alexandria" },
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
    customers: ["صيدلية فريد ندا", "قليوبية فريش", "عيادات أتريب", "القليوبية للنسيج", "مزارع مشتهر", "مكتبة الفلل", "مطبعة رمسيس", "النيل للشحن"],
    empty: "لا توجد فواتير تطابق هذه التصفية.",
    regionLabel: "المنطقة",
    regions: { banha: "بنها", cairo: "القاهرة", alexandria: "الإسكندرية" },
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
  const [region, setRegion] = React.useState<Region | "all">("banha")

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
                <span className="w-28 text-end text-sm font-medium text-foreground" dir={direction}>
                  {direction === "rtl"
                    ? `${row.amount.toLocaleString("en-US")} ج.م`
                    : `EGP ${row.amount.toLocaleString("en-US")}`}
                </span>
              </li>
            ))}
          </ul>
        )}
      </CardSurface>
    </div>
  )
}
