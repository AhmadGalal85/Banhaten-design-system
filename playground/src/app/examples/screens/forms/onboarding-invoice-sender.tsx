import * as React from "react"
import { Person as PersonIcon } from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Avatar, AvatarFallback, AvatarIcon } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { CompanyLogo } from "@/components/ui/company-logo"
import { Divider } from "@/components/ui/divider"
import { Table, type TableColumn, type TableRowBase } from "@/components/ui/expanded/Table"
import { Input } from "@/components/ui/input"
import { SelectMenu, SelectMenuItem } from "@/components/ui/select"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "Step three of an invoicing sign-up: sender name, logo, email and phone with the country list open, beside a live invoice preview.",
  components: ["Input", "Avatar", "Button", "Select menu", "Divider", "Company logo", "Table"],
}

const countries = [
  { code: "EG", name: "Egypt (EG)", dial: "+20" },
  { code: "AE", name: "United Arab Emirates (AE)", dial: "+971" },
  { code: "GB", name: "United Kingdom (GB)", dial: "+44" },
  { code: "US", name: "United States (US)", dial: "+1" },
  { code: "UY", name: "Uruguay (UY)", dial: "+598" },
]

type LineRow = TableRowBase & { item: string; qty: string }

const lines: LineRow[] = [{ id: "l1", item: "Product design support", qty: "1" }]

const columns: TableColumn<LineRow>[] = [
  { id: "item", header: "Item", item: (row) => ({ type: "text", value: row.item }), width: "fill" },
  { id: "qty", header: "Qty", align: "end", item: (row) => ({ type: "text", value: row.qty }), width: 64 },
]

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="m-0 bh-text-body-3xs-medium text-[var(--bh-content-subtle)]">{children}</p>
}

export function Screen() {
  const [country, setCountry] = React.useState("EG")
  const [menuOpen, setMenuOpen] = React.useState(true)
  const [query, setQuery] = React.useState("")
  const options = countries.filter((entry) => entry.name.toLowerCase().includes(query.trim().toLowerCase()))

  return (
    <div className={`${blockClass} relative flex min-h-full flex-1 bg-[var(--bh-bg-default)] p-[clamp(12px,4%,64px)]`}>
      <div className="flex flex-1 items-center overflow-hidden rounded-[var(--bh-radius-5xl-24)] bg-[var(--bh-bg-subtle)] min-w-0 @max-6xl/block:flex-col">
        <main className="flex min-w-0 flex-1 p-8 @max-[40rem]/block:p-4 items-center justify-center self-stretch">
          <form className="flex w-[448px] flex-col gap-[var(--bh-space-5xl-24)] max-w-full" onSubmit={(event) => event.preventDefault()}>
            <div className="flex flex-col gap-[var(--bh-space-xs-4)]">
              <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">Step 3 of 4</p>
              <h1 className="m-0 bh-text-heading-sm-medium text-[var(--bh-content-default)]">Who are your invoices from?</h1>
              <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
                Add the details your clients will see when they receive an invoice from you.
              </p>
            </div>

            <div className="flex flex-col gap-[var(--bh-space-3xl-16)]">
              <Input className="w-full" defaultValue="Banha Studio" label="Sender / business name" state="filled" />
              <div className="flex flex-col gap-[var(--bh-space-sm-6)]">
                <p className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">Avatar (optional)</p>
                <div className="flex items-center gap-[var(--bh-space-xl-12)] rounded-[var(--bh-radius-full)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-md-8)] flex-wrap">
                  <Avatar size="md">
                    <AvatarFallback size="md">B</AvatarFallback>
                  </Avatar>
                  <div className="flex min-w-0 flex-1 flex-col min-w-[90px]">
                    <p className="m-0 bh-text-body-xs-medium text-[var(--bh-content-default)]">Banha logo.jpg</p>
                    <p className="m-0 bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">324 KB</p>
                  </div>
                  <Button size="sm" variant="secondary">
                    Change photo
                  </Button>
                </div>
              </div>
              <Input className="w-full" defaultValue="hello@banhastudio.com" label="Email" state="filled" type="email" />
              <Input
                buttonLabel={country}
                buttonProps={{ "aria-expanded": menuOpen, onClick: () => setMenuOpen(!menuOpen) }}
                className="w-full"
                defaultValue="+20 100 211 6543"
                kind="leading-dropdown"
                label="Phone number (optional)"
                state="filled"
                type="tel"
              />
            </div>

            {menuOpen && (
              <SelectMenu aria-label="Country" className="static max-h-64 w-full max-w-full overflow-y-auto">
                <Input aria-label="Search country" className="w-full" placeholder="Search country…" value={query} onChange={(event) => setQuery(event.target.value)} size="sm" />
                {options.map((entry) => (
                  <SelectMenuItem
                    key={entry.code}
                    addonText={entry.dial}
                    label={entry.name}
                    onClick={() => { setCountry(entry.code); setMenuOpen(false); setQuery("") }}
                    selected={entry.code === country}
                  />
                ))}
                {!options.length && <p className="p-3 text-sm">No matching countries</p>}
              </SelectMenu>
            )}

            <div className="flex items-center gap-[var(--bh-space-md-8)]">
              <Button size="md" variant="secondary">
                Back
              </Button>
              <Button className="flex-1" size="md" type="submit">
                Continue
              </Button>
            </div>
          </form>
        </main>

        <aside
          aria-label="Invoice preview"
          className="flex w-full max-w-[620px] @max-6xl/block:p-6 @max-md/block:p-3 min-w-0 flex-1 flex-col overflow-hidden bg-[var(--bh-bg-accent-amber-subtle)] pt-[var(--bh-space-8xl-48)] pl-[var(--bh-space-8xl-48)]"
        >
          <div className="flex w-[520px] flex-1 flex-col gap-[var(--bh-space-5xl-24)] bg-[var(--bh-bg-default)] p-[var(--bh-space-6xl-32)] shadow-[var(--elevation-03)] max-w-full @max-md/block:p-4 @max-md/block:[overflow-wrap:anywhere]">
            <div className="flex flex-col">
              <p className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">Banha.</p>
              <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">Banha studio</p>
            </div>
            <Divider className="w-full" />
            <div className="grid grid-cols-2 gap-3 @max-md/block:grid-cols-1">
              <div className="flex flex-col gap-[var(--bh-space-xs-4)]">
                <Eyebrow>AMOUNT DUE</Eyebrow>
                <p className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">$3,780.00</p>
              </div>
              <div className="flex flex-col gap-[var(--bh-space-xs-4)]">
                <Eyebrow>ISSUED</Eyebrow>
                <p className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">Oct 14, 2026</p>
              </div>
            </div>
            <Divider className="w-full" />
            <div className="grid grid-cols-2 gap-3 @max-md/block:grid-cols-1">
              <div className="flex flex-col items-start gap-[var(--bh-space-xs-4)]">
                <Eyebrow>FROM</Eyebrow>
                <Avatar size="sm">
                  <AvatarIcon>
                    <PersonIcon />
                  </AvatarIcon>
                </Avatar>
                <p className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">Banha Studio</p>
                <p className="m-0 bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">
                  hello@banhastudio.com · +20 100 211 6543
                </p>
                <p className="m-0 bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">12 Farid Nada St, Banha, Egypt</p>
              </div>
              <div className="flex flex-col items-start gap-[var(--bh-space-xs-4)]">
                <Eyebrow>BILLED TO</Eyebrow>
                <CompanyLogo logo="logo08" size="lg" />
                <p className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">Acme Inc</p>
                <p className="m-0 bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">finance@acme.com</p>
              </div>
            </div>
            <Table columns={columns} framed={false} minWidth={0} rows={lines} size="sm" />
          </div>
        </aside>
      </div>
    </div>
  )
}
