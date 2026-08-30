import { render, screen, within } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import {
  CustomerActivityDashboardBackground,
  CustomerActivityDashboardRtlBackground,
} from "../app/backgrounds/customer-activity-dashboard"
import {
  MeridianLabsOwnersBackground,
  MeridianLabsOwnersRtlBackground,
} from "../app/backgrounds/meridian-labs-owners"
import {
  QuranAudioAddEmployeeBackground,
  QuranAudioAddEmployeeRtlBackground,
} from "../app/backgrounds/quran-audio-add-employee"
import {
  ShipmentListBackground,
  ShipmentListRtlBackground,
} from "../app/backgrounds/shipment-list"

describe("Select consumer accessible names", () => {
  it.each([
    {
      locale: "English",
      names: ["Shipment status filter", "Advanced Filters"],
      rtl: false,
    },
    {
      locale: "Arabic",
      names: ["تصفية حسب حالة الشحنة", "فلاتر متقدمة"],
      rtl: true,
    },
  ])("names every $locale shipment filter by purpose", ({ names, rtl }) => {
    render(rtl ? <ShipmentListRtlBackground /> : <ShipmentListBackground />)

    expectNamedComboboxes(names)
  })

  it.each([
    {
      locale: "English",
      names: [
        "Calendar year",
        "Price filter",
        "Product filter",
        "Region filter",
        "Purchase status for John Clarkson",
        "Purchase status for Aspen Lubin",
        "Purchase status for Michael Ekstrom",
        "Purchase status for Kianna Vaccaro",
        "Purchase status for Livia Saris",
      ],
      rtl: false,
    },
    {
      locale: "Arabic",
      names: [
        "السنة التقويمية",
        "تصفية حسب السعر",
        "تصفية حسب المنتج",
        "تصفية حسب المنطقة",
        "حالة الشراء للعميل جون كلاركسون",
        "حالة الشراء للعميل أسبن لوبين",
        "حالة الشراء للعميل مايكل إكستروم",
        "حالة الشراء للعميل كيانا فاكارو",
        "حالة الشراء للعميل ليفيا ساريس",
      ],
      rtl: true,
    },
  ])(
    "names every $locale customer filter and disambiguates each purchase row",
    ({ names, rtl }) => {
      render(
        rtl ? (
          <CustomerActivityDashboardRtlBackground />
        ) : (
          <CustomerActivityDashboardBackground />
        )
      )

      expectNamedComboboxes(names)
    }
  )

  it.each([
    {
      locale: "English",
      renderBackground: () => <QuranAudioAddEmployeeBackground />,
    },
    {
      locale: "Arabic",
      renderBackground: () => <QuranAudioAddEmployeeRtlBackground />,
    },
  ])(
    "associates every $locale employee Select with its visible field label",
    ({ renderBackground }) => {
      const { container } = render(renderBackground())
      const selectFields = Array.from(
        container.querySelectorAll<HTMLElement>(".quran-audio-field")
      ).filter((field) => within(field).queryByRole("combobox"))

      expect(selectFields).toHaveLength(13)
      for (const field of selectFields) {
        const label = field.querySelector<HTMLElement>(
          ".quran-audio-field-label"
        )
        if (!label) {
          throw new Error("Employee Select field is missing its label")
        }

        const combobox = within(field).getByRole("combobox")
        expect(label.id).not.toBe("")
        expect(combobox).toHaveAttribute("aria-labelledby", label.id)
        expect(combobox).toHaveAccessibleName(label.textContent ?? "")
      }
    }
  )

  it.each([
    {
      locale: "English",
      names: ["Citizenship status", "Country code"],
      rtl: false,
    },
    {
      locale: "Arabic",
      names: ["حالة الجنسية", "رمز الدولة"],
      rtl: true,
    },
  ])("names every $locale Meridian Select by purpose", ({ names, rtl }) => {
    render(
      rtl ? <MeridianLabsOwnersRtlBackground /> : <MeridianLabsOwnersBackground />
    )

    expectNamedComboboxes(names)
  })
})

function expectNamedComboboxes(names: string[]) {
  const comboboxes = screen.getAllByRole("combobox")
  expect(comboboxes).toHaveLength(names.length)

  for (const combobox of comboboxes) {
    expect(combobox).toHaveAccessibleName()
  }
  for (const name of names) {
    expect(screen.getByRole("combobox", { name })).toBeInTheDocument()
  }
}
