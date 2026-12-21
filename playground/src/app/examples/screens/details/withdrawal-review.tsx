import * as React from "react"
import {
  AccountBalance as AccountBalanceIcon,
  AccountBalanceWallet as AccountBalanceWalletIcon,
  Download as DownloadIcon,
  FilterList as FilterListIcon,
  Search as SearchIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import type { TableColumn, TableRowBase } from "@/components/ui/expanded/Table"
import { RecordTable } from "../../shared/record-table"
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import {
  ModalActionButton,
  ModalBody,
  ModalCloseButton,
  ModalDivider,
  ModalFooter,
  ModalHeader,
  ModalRoot,
  ModalSurface,
  ModalTitle,
} from "@/components/ui/modal"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A payouts page with balance, payout accounts and transaction history, under a modal that reviews a $2,000 withdrawal.",
  components: ["Button", "Item", "Divider", "Table", "Modal"],
}

type TxStatus = "Pending" | "In transit" | "Completed"
type TxRow = TableRowBase & { date: string; kind: string; account: string; amount: string; status: TxStatus }

const transactions: TxRow[] = [
  { id: "t1", date: "Sep 23, 2026", kind: "Withdrawal", account: "Chase Bank •••• 1934", amount: "-$2,400", status: "Pending" },
  { id: "t2", date: "Sep 23, 2026", kind: "Withdrawal", account: "Chase Bank •••• 1934", amount: "-$1,200", status: "In transit" },
  { id: "t3", date: "Sep 23, 2026", kind: "Invoice #1048 paid", account: "Acme Inc", amount: "+$2,000", status: "Completed" },
  { id: "t4", date: "Sep 22, 2026", kind: "Invoice #1047 paid", account: "Northstar Labs", amount: "+$2,000", status: "Completed" },
  { id: "t5", date: "Sep 12, 2026", kind: "Withdrawal", account: "Chase Bank •••• 1934", amount: "-$1,000", status: "Completed" },
  { id: "t6", date: "Sep 12, 2026", kind: "Withdrawal", account: "USDC · 0x82…92F", amount: "-$800", status: "Completed" },
]

const statusTone = { Completed: "success", "In transit": "blue", Pending: "amber" } as const

const columns: TableColumn<TxRow>[] = [
  { id: "select", kind: "selection", width: 48 },
  { id: "date", header: "Date", item: (row) => ({ type: "text", value: row.date, weight: "medium" }), width: 150 },
  { id: "kind", header: "Type", item: (row) => ({ type: "text", value: row.kind }), width: "fill" },
  { id: "account", header: "Account", item: (row) => ({ type: "text", value: row.account }), width: 240 },
  { id: "amount", header: "Amount", align: "end", item: (row) => ({ type: "text", value: row.amount, weight: "medium" }), width: 120 },
  {
    id: "status",
    header: "Status",
    item: (row) => ({ type: "badges", items: [{ label: row.status, tone: statusTone[row.status] }] }),
    width: 140,
  },
]

const cardClass =
  "flex flex-col gap-[var(--bh-space-3xl-16)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[var(--bh-space-4xl-20)]"

const stats = [
  { label: "Pending", value: "$2,400" },
  { label: "Available soon", value: "$3,150" },
  { label: "In transit", value: "$1,200" },
]

function BreakdownRow({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">{label}</span>
      <span className={`${strong ? "bh-text-body-sm-medium" : "bh-text-body-sm-regular"} text-[var(--bh-content-default)]`}>
        {value}
      </span>
    </div>
  )
}

export function Screen() {
  const [reviewing, setReviewing] = React.useState(true)
  const [selected, setSelected] = React.useState<string[]>([])

  return (
    <div className={`${blockClass} relative flex min-h-full flex-1 flex-col items-center bg-[var(--bh-bg-subtle)] py-[var(--bh-space-8xl-48)]`}>
      <main inert={reviewing} className={`flex w-[1080px] flex-col gap-[var(--bh-space-5xl-24)] max-w-full @max-4xl/block:px-6 @max-[40rem]/block:px-4 ${reviewing ? "max-h-[920px] overflow-hidden" : ""}`}>
        <h1 className="m-0 bh-text-heading-md-semibold text-[var(--bh-content-default)]">Money</h1>

        <div className="flex gap-[var(--bh-space-3xl-16)] @max-5xl/block:flex-col">
          <section aria-label="Available balance" className={`${cardClass} h-[300px] w-[440px] justify-between @max-5xl/block:w-full`}>
            <h2 className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">Available balance</h2>
            <div className="flex flex-col items-center gap-[var(--bh-space-xs-4)]">
              <p className="m-0 bh-text-heading-xl-medium text-[var(--bh-content-default)]">$8,420.00</p>
              <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">Ready to withdraw</p>
            </div>
            <Button className="w-full" size="lg" onClick={() => setReviewing(true)}>
              Withdraw
            </Button>
          </section>

          <section aria-label="Payout accounts" className={`${cardClass} min-h-[300px] min-w-0 flex-1 justify-between`}>
            <h2 className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">Payout accounts</h2>
            <ItemGroup size="sm">
              <Item role="listitem">
                <ItemMedia variant="tile">
                  <AccountBalanceIcon />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>Bank account</ItemTitle>
                  <ItemDescription>Chase Bank •••• 1934</ItemDescription>
                </ItemContent>
              </Item>
              <Item role="listitem">
                <ItemMedia variant="tile">
                  <AccountBalanceWalletIcon />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>Crypto wallet</ItemTitle>
                  <ItemDescription>USDC · 0x82…92F</ItemDescription>
                </ItemContent>
              </Item>
            </ItemGroup>
            <div className="flex gap-[var(--bh-space-md-8)]">
              <Button className="flex-1" size="md" variant="secondary">
                Add account
              </Button>
              <Button className="flex-1" size="md" variant="secondary">
                Manage
              </Button>
            </div>
          </section>
        </div>

        <section
          aria-label="Balance breakdown"
          className="flex rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] @max-3xl/block:flex-col"
        >
          {stats.map((stat, index) => (
            <React.Fragment key={stat.label}>
              {index > 0 && <Divider className="h-auto self-stretch @max-3xl/block:hidden" direction="vertical" />}
              <div className="flex flex-1 flex-col gap-[var(--bh-space-md-8)] p-[var(--bh-space-4xl-20)]">
                <span className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">{stat.label}</span>
                <span className="bh-text-heading-sm-semibold text-[var(--bh-content-default)]">{stat.value}</span>
              </div>
            </React.Fragment>
          ))}
        </section>

        <section aria-label="Transactions history" className={cardClass}>
          <div className="flex items-center gap-[var(--bh-space-md-8)] flex-wrap">
            <h2 className="m-0 flex-1 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">Transactions history</h2>
            <Button aria-label="Filter" shape="pill" size="icon-sm" variant="secondary">
              <FilterListIcon />
            </Button>
            <Button aria-label="Search" shape="pill" size="icon-sm" variant="secondary">
              <SearchIcon />
            </Button>
            <Button aria-label="Download" shape="pill" size="icon-sm" variant="secondary">
              <DownloadIcon />
            </Button>
          </div>
          <RecordTable
            columns={columns}
            framed={false}
            onSelectedRowIdsChange={setSelected}
            rows={transactions}
            selectedRowIds={selected}
            size="sm"
            summarize={(row) => ({
              title: row.kind,
              caption: row.date,
              value: row.amount,
              details: [["Account", row.account], ["Status", row.status]],
            })}
          />
        </section>
      </main>

      {reviewing && (
        <>
          <div aria-hidden="true" className="absolute inset-0 bg-[var(--bh-bg-backdrop)]" />

          <div className="absolute inset-0 flex items-center justify-center p-3">
            <ModalRoot modal={false} open={reviewing} onOpenChange={setReviewing}>
              <ModalSurface className="max-h-full max-w-full" aria-label="Review withdrawal" role="dialog" size="sm">
                <ModalHeader>
                  <ModalTitle>Review withdrawal</ModalTitle>
                  <ModalCloseButton />
                </ModalHeader>
                <ModalBody>
                  <div className="flex w-full flex-col gap-[var(--bh-space-4xl-20)]">
                    <div className="flex flex-col items-center gap-[var(--bh-space-xs-4)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] px-[var(--bh-space-5xl-24)] py-[var(--bh-space-7xl-40)]">
                      <span className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">You’re withdrawing</span>
                      <span className="bh-text-heading-md-semibold text-[var(--bh-content-default)]">$2,000.00</span>
                    </div>
                    <div className="flex flex-col gap-[var(--bh-space-xl-12)]">
                      <span className="bh-text-body-sm-medium text-[var(--bh-content-default)]">Amount breakdown</span>
                      <BreakdownRow label="Withdrawal amount" value="$2,000.00" />
                      <BreakdownRow label="Fee (0.5%)" value="-$10.00" />
                      <Divider className="w-full" />
                      <BreakdownRow label="You’ll receive" strong value="$1,990.00" />
                      <BreakdownRow label="Estimated arrival" strong value="0–3 business days" />
                    </div>
                    <Divider className="w-full" />
                    <div className="flex flex-col gap-[var(--bh-space-xl-12)]">
                      <span className="bh-text-body-sm-medium text-[var(--bh-content-default)]">Payout method</span>
                      <Item size="md" variant="outline">
                        <ItemMedia variant="tile">
                          <AccountBalanceIcon />
                        </ItemMedia>
                        <ItemContent>
                          <ItemTitle>Bank account</ItemTitle>
                          <ItemDescription>American Express •••• 1934</ItemDescription>
                        </ItemContent>
                      </Item>
                    </div>
                  </div>
                </ModalBody>
                <ModalDivider />
                <ModalFooter className="justify-between flex-wrap">
                  <ModalActionButton variant="soft" onClick={() => setReviewing(false)}>Back</ModalActionButton>
                  <ModalActionButton>Confirm withdrawal</ModalActionButton>
                </ModalFooter>
              </ModalSurface>
            </ModalRoot>
          </div>
        </>
      )}
    </div>
  )
}
