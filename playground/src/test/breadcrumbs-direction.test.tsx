import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"

import { Breadcrumbs } from "@/banban-components/Breadcrumbs"

const longLatinLabel =
  "Maximiliano Alessandro Fernández de la Vega y Santibáñez"

test("resolves every crumb label from its own content in RTL", () => {
  const { container } = render(
    <Breadcrumbs
      aria-label="المسار"
      dir="rtl"
      items={[
        { href: "#home", label: "الرئيسية" },
        { href: "#system", label: "النظام" },
        { current: true, label: longLatinLabel },
      ]}
    />
  )

  const labels = container.querySelectorAll(".ds-breadcrumbs__label")

  expect(labels).toHaveLength(3)
  labels.forEach((label) => expect(label).toHaveAttribute("dir", "auto"))
  expect(screen.getByText(longLatinLabel)).toHaveAttribute("dir", "auto")
  expect(container.querySelector(".ds-breadcrumbs")).toHaveAttribute(
    "dir",
    "rtl"
  )
})
