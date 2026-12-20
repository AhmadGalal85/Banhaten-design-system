import * as React from "react"
import {
  Add as AddIcon,
  LocationOn as LocationOnIcon,
  Remove as RemoveIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import { DatePicker } from "@/components/ui/date-picker"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectMenuItem } from "@/components/ui/select"

import type { DemoDirection } from "./types"

const copy = {
  ltr: {
    arrival: "Arrival",
    book: "Reserve now",
    cities: { alexandria: "Alexandria", banha: "Banha", luxor: "Luxor" },
    currency: "EGP",
    decrease: "Remove a guest",
    departure: "Departure",
    destination: "Destination",
    guests: "Guests",
    increase: "Add a guest",
    legend: "Plan your stay",
    nights: "nights",
    pickDate: "Select date",
    rooms: {
      deluxe: ["Deluxe room", "Nile view, king bed"],
      standard: ["Standard room", "City view, queen bed"],
      suite: ["Family suite", "Two bedrooms, living area"],
    },
    roomType: "Room type",
    total: "Total",
  },
  rtl: {
    arrival: "تاريخ الوصول",
    book: "احجز الآن",
    cities: { alexandria: "الإسكندرية", banha: "بنها", luxor: "الأقصر" },
    currency: "ج.م",
    decrease: "إزالة ضيف",
    departure: "تاريخ المغادرة",
    destination: "الوجهة",
    guests: "عدد الضيوف",
    increase: "إضافة ضيف",
    legend: "خطط لإقامتك",
    nights: "ليالٍ",
    pickDate: "اختر التاريخ",
    rooms: {
      deluxe: ["غرفة ديلوكس", "إطلالة على النيل، سرير كبير"],
      standard: ["غرفة عادية", "إطلالة على المدينة، سرير مزدوج"],
      suite: ["جناح عائلي", "غرفتا نوم وصالة معيشة"],
    },
    roomType: "نوع الغرفة",
    total: "الإجمالي",
  },
} as const

const rates = { deluxe: 6000, standard: 4250, suite: 10500 } as const

// English reads "EGP 6,000", Arabic "6,000 ج.م".
function formatPrice(value: number, direction: DemoDirection, currency: string) {
  const amount = value.toLocaleString("en-US")
  return direction === "rtl" ? `${amount} ${currency}` : `${currency} ${amount}`
}
type RoomType = keyof typeof rates

export function Demo({ direction }: { direction: DemoDirection }) {
  const text = copy[direction]
  const id = React.useId()
  const [city, setCity] = React.useState<keyof typeof text.cities>("banha")
  const [arrival, setArrival] = React.useState(new Date(2026, 11, 12))
  const [departure, setDeparture] = React.useState(new Date(2026, 11, 15))
  const [room, setRoom] = React.useState<RoomType>("deluxe")
  const [guests, setGuests] = React.useState(2)

  const nights = Math.round((departure.getTime() - arrival.getTime()) / 86400000)
  const total = Math.max(nights, 0) * rates[room]

  return (
    <CardSurface className="w-full max-w-md p-[var(--bh-space-5xl-24)]" dir={direction}>
      <FieldSet>
        <FieldLegend>{text.legend}</FieldLegend>
        <FieldGroup>
          <Field controlId={`${id}-city`}>
            <FieldLabel>{text.destination}</FieldLabel>
            <Select
              className="w-full"
              dir={direction}
              hasLeadingIcon
              leadingIcon={<LocationOnIcon />}
              onValueChange={(next) => setCity(next as typeof city)}
              selectValue={city}
              triggerId={`${id}-city`}
              value={text.cities[city]}
            >
              {Object.entries(text.cities).map(([value, label]) => (
                <SelectMenuItem key={value} label={label} value={value} />
              ))}
            </Select>
          </Field>

          <div className="grid grid-cols-2 gap-[var(--bh-space-xl-12)]">
            <Field controlId={`${id}-arrival`}>
              <FieldLabel>{text.arrival}</FieldLabel>
              <DatePicker
                className="w-full"
                dir={direction}
                locale={direction === "rtl" ? "ar-EG" : undefined}
                onSelect={setArrival}
                placeholder={text.pickDate}
                triggerClassName="w-full"
                triggerProps={{ id: `${id}-arrival` }}
                value={arrival}
              />
            </Field>
            <Field controlId={`${id}-departure`}>
              <FieldLabel>{text.departure}</FieldLabel>
              <DatePicker
                className="w-full"
                dir={direction}
                locale={direction === "rtl" ? "ar-EG" : undefined}
                onSelect={setDeparture}
                placeholder={text.pickDate}
                triggerClassName="w-full"
                triggerProps={{ id: `${id}-departure` }}
                value={departure}
              />
            </Field>
          </div>

          <RadioGroup
            label={text.roomType}
            onValueChange={(next) => setRoom(next as RoomType)}
            value={room}
          >
            {(Object.keys(rates) as RoomType[]).map((key) => (
              <RadioGroupItem
                controlPosition="start"
                description={text.rooms[key][1]}
                key={key}
                label={`${text.rooms[key][0]} · ${formatPrice(rates[key], direction, text.currency)}`}
                value={key}
              />
            ))}
          </RadioGroup>

          <Field
            className="flex items-center justify-between"
            controlId={`${id}-guests`}
          >
            <FieldLabel>{text.guests}</FieldLabel>
            <div className="flex items-center gap-[var(--bh-space-xl-12)]">
              <Button
                aria-label={text.decrease}
                disabled={guests <= 1}
                onClick={() => setGuests(guests - 1)}
                size="icon-md"
                variant="outline"
              >
                <RemoveIcon />
              </Button>
              <output
                aria-live="polite"
                className="min-w-6 text-center text-foreground"
                dir="ltr"
                id={`${id}-guests`}
              >
                {guests}
              </output>
              <Button
                aria-label={text.increase}
                disabled={guests >= 6}
                onClick={() => setGuests(guests + 1)}
                size="icon-md"
                variant="outline"
              >
                <AddIcon />
              </Button>
            </div>
          </Field>

          <div className="flex items-center justify-between border-t border-border pt-[var(--bh-space-3xl-16)]">
            <span className="text-muted-foreground">
              {nights > 0 ? `${nights} ${text.nights}` : "—"}
            </span>
            <span className="text-foreground">
              {text.total}: {formatPrice(total, direction, text.currency)}
            </span>
          </div>

          <Button disabled={nights < 1} size="xl">
            {text.book}
          </Button>
        </FieldGroup>
      </FieldSet>
    </CardSurface>
  )
}
