import * as React from "react"
import {
  MedicalServices as MedicalServicesIcon,
  Search as SearchIcon,
  Stethoscope as StethoscopeIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { Input } from "@/components/ui/input"
import { Pagination } from "@/components/ui/pagination"
import { RadioCard } from "@/components/ui/radio-card"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "Book a clinic visit: pick a doctor and a branch, then check the visit summary with insurance and the amount to pay.",
  components: ["Radio Card", "Input", "Pagination", "Button", "Divider"],
}

const doctors = [
  { id: "laila", name: "Dr. Laila Mansour", detail: "Dentist · next free 10:00 AM", price: "EGP 450" },
  { id: "naguib", name: "Dr. Naguib Fawzy", detail: "General practice · 11:30 AM", price: "EGP 350" },
  { id: "zeina", name: "Dr. Zeina Farouk", detail: "Eye doctor · 1:00 PM", price: "EGP 400" },
]

const branches = [
  { id: "central", name: "Banha Central", detail: "14 Farid Nada Street, Banha, Qalyubia", distance: "0.4 km" },
  { id: "gedida", name: "Banha El Gedida", detail: "12 Saad Zaghloul Street, Banha, Qalyubia", distance: "2.1 km" },
  { id: "qalyub", name: "Qalyub", detail: "3 Mahatta Square, Qalyub, Qalyubia", distance: "9.6 km" },
]

const visitItems = [
  {
    icon: StethoscopeIcon,
    title: "Dental check-up",
    lines: ["Dr. Laila Mansour · Room 2", "Tue 9 Mar · 10:00 AM"],
    price: "EGP 450",
  },
  {
    icon: MedicalServicesIcon,
    title: "X-ray",
    lines: ["Panoramic · same visit", "1x EGP 300"],
    price: "EGP 300",
  },
]

const totals = [
  { label: "Subtotal", value: "EGP 750" },
  { label: "Insurance", value: "-EGP 225", positive: true },
  { label: "Booking fee", value: "EGP 0.00" },
]

function SectionInfo({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex w-[384px] shrink-0 flex-col gap-[var(--bh-space-xxs-2)] max-w-full @max-6xl/block:w-full">
      <h2 className="m-0 bh-text-body-md-medium text-[var(--bh-content-default)]">{title}</h2>
      <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">{description}</p>
    </div>
  )
}

const dotted = <Divider className="w-full" decorative type="dotted" />

export function Screen() {
  const [doctor, setDoctor] = React.useState("laila")
  const [branch, setBranch] = React.useState("central")
  const [page, setPage] = React.useState(1)

  return (
    <div className={`${blockClass} flex min-h-full flex-1 flex-col bg-[var(--bh-bg-default)]`}>
      <header className="flex min-h-[64px] flex-wrap gap-y-2 py-3 @max-[40rem]/block:px-4 shrink-0 items-center border-b border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)] px-[var(--bh-space-7xl-40)]">
        <div className="flex flex-1 items-center">
          <span className="bh-text-body-md-regular text-[var(--bh-content-default)]">Menu</span>
        </div>
        <span className="bh-text-body-xl-medium text-[var(--bh-content-default)]">CITY CLINIC</span>
        <nav aria-label="Account" className="flex flex-1 items-center justify-end gap-[var(--bh-space-5xl-24)] @max-xl/block:basis-full @max-xl/block:justify-start">
          {["Doctors", "My visits", "Account"].map((item) => (
            <span key={item} className="bh-text-body-md-regular text-[var(--bh-content-default)]">
              {item}
            </span>
          ))}
        </nav>
      </header>

      <div className="flex min-h-[960px] @max-4xl/block:flex-col">
        <main className="flex min-w-0 flex-[1.7] @max-6xl/block:p-6 @max-[40rem]/block:p-4 flex-col gap-[var(--bh-space-5xl-24)] p-[var(--bh-space-7xl-40)]">
          <div className="flex flex-col gap-[var(--bh-space-5xl-24)]">
            <div className="flex flex-col gap-[var(--bh-space-6xl-32)]">
              <h1 className="m-0 bh-text-heading-md-medium text-[var(--bh-content-default)]">Book a visit</h1>
              {dotted}
            </div>

            <div className="flex flex-col gap-[var(--bh-space-5xl-24)]">
              <section className="flex gap-[var(--bh-space-6xl-32)] @max-6xl/block:flex-col @max-6xl/block:gap-4">
                <SectionInfo description="Who would you like to see?" title="Doctor" />
                <div className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-xl-12)]">
                  {doctors.map((item) => (
                    <RadioCard
                      key={item.id}
                      checked={doctor === item.id}
                      description={item.detail}
                      inputProps={{ name: "doctor", onChange: () => setDoctor(item.id), value: item.id }}
                      label={item.name}
                      showSupportDescription={false}
                      supportLabel={item.price}
                      type="icon-radio-left"
                    />
                  ))}
                </div>
              </section>

              {dotted}

              <section className="flex gap-[var(--bh-space-6xl-32)] @max-6xl/block:flex-col @max-6xl/block:gap-4">
                <SectionInfo description="Choose a branch near you" title="Branch" />
                <div className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-6xl-32)]">
                  <div className="flex flex-col gap-[var(--bh-space-xl-12)]">
                    <Input
                      aria-label="Search branches"
                      className="w-full"
                      leadingIcon={<SearchIcon aria-hidden="true" />}
                      placeholder="Search"
                      type="search"
                      variant="soft"
                    />
                    {branches.map((item) => (
                      <RadioCard
                        key={item.id}
                        checked={branch === item.id}
                        description={item.detail}
                        inputProps={{ name: "branch", onChange: () => setBranch(item.id), value: item.id }}
                        label={item.name}
                        showSupportDescription={false}
                        supportLabel={item.distance}
                        type="icon-radio-left"
                      />
                    ))}
                    <div className="pt-[var(--bh-space-md-8)]">
                      <Pagination
                        caption={`${page} of 4 pages`}
                        nextDisabled={page === 4}
                        onPageChange={setPage}
                        page={page}
                        pages={[1, 2, 3, 4]}
                        previousDisabled={page === 1}
                        type="simple"
                        variant="ghost"
                      />
                    </div>
                  </div>
                  <Button className="w-full" size="xl">
                    Continue to payment
                  </Button>
                </div>
              </section>
            </div>
          </div>

          <div className="flex flex-col gap-[var(--bh-space-6xl-32)]">
            {dotted}
            <h2 className="m-0 bh-text-heading-md-medium text-[var(--bh-content-default)]">Payment</h2>
            {dotted}
          </div>
        </main>

        <aside
          aria-label="Your visit"
          className="flex min-w-0 flex-1 flex-col border-s border-[var(--bh-border-default)] bg-[var(--bh-bg-subtle)] p-[var(--bh-space-7xl-40)] @max-6xl/block:p-6 @max-4xl/block:items-center @max-4xl/block:border-s-0 @max-4xl/block:border-t @max-[40rem]/block:p-4"
        >
          <div className="flex w-[456px] flex-col gap-[var(--bh-space-6xl-32)] max-w-full">
            <div className="flex items-center justify-between">
              <h2 className="m-0 bh-text-heading-md-medium text-[var(--bh-content-default)]">Your visit</h2>
              <span className="bh-text-body-md-regular text-[var(--bh-content-subtle)]">Edit</span>
            </div>
            {dotted}
            <div className="flex flex-col gap-[var(--bh-space-6xl-32)]">
              {visitItems.map((item) => (
                <div key={item.title} className="flex gap-[var(--bh-space-4xl-20)] @max-6xl/block:gap-3">
                  <div className="flex size-[74px] shrink-0 items-center justify-center rounded-[var(--bh-radius-lg-8)] bg-[var(--bh-bg-muted)] @max-6xl/block:size-12">
                    <item.icon aria-hidden="true" className="size-[18px] text-[var(--bh-content-subtle)]" />
                  </div>
                  <div className="flex min-w-0 flex-1 items-end justify-between flex-wrap gap-2">
                    <div className="flex flex-col">
                      <p className="m-0 bh-text-body-md-medium text-[var(--bh-content-default)]">{item.title}</p>
                      {item.lines.map((line) => (
                        <p key={line} className="m-0 bh-text-body-md-regular text-[var(--bh-content-subtle)]">
                          {line}
                        </p>
                      ))}
                    </div>
                    <p className="m-0 bh-text-body-md-regular text-[var(--bh-content-default)]">{item.price}</p>
                  </div>
                </div>
              ))}
            </div>
            {dotted}
            <div className="flex items-end gap-[var(--bh-space-xl-12)] flex-wrap">
              <Input className="min-w-0 flex-1 min-w-[155px]" label="Insurance or promo code?" placeholder="Please enter code" />
              <Button size="md" variant="secondary">
                Apply
              </Button>
            </div>
            {dotted}
            <dl className="m-0 flex flex-col gap-[var(--bh-space-xl-12)]">
              {totals.map((line) => (
                <div key={line.label} className="flex items-center justify-between">
                  <dt className="bh-text-body-md-medium text-[var(--bh-content-subtle)]">{line.label}</dt>
                  <dd
                    className={`m-0 bh-text-body-md-medium ${
                      line.positive ? "text-[var(--bh-content-success-strong)]" : "text-[var(--bh-content-default)]"
                    }`}
                  >
                    {line.value}
                  </dd>
                </div>
              ))}
            </dl>
            {dotted}
            <div className="flex items-center justify-between">
              <span className="bh-text-body-lg-semibold text-[var(--bh-content-default)]">To pay</span>
              <span className="bh-text-body-lg-semibold text-[var(--bh-content-default)]">EGP 525</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
