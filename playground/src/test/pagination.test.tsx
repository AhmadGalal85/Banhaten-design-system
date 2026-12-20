import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"

import { arabicPaginationMessages, Pagination } from "@/components/ui/pagination"

test("updates Arabic captions and controls on the last partial page", () => {
  const props = { messages: arabicPaginationMessages, pageSize: 10, totalItems: 23 }
  const { rerender } = render(<Pagination {...props} page={1} />)
  const nav = screen.getByRole("navigation", { name: "الترقيم" })

  expect(nav).toHaveTextContent("عرض 1 إلى 10 من أصل 23")
  expect(screen.getByRole("button", { name: "الصفحة السابقة" })).toBeDisabled()
  expect(screen.queryByRole("button", { name: "الصفحة 10" })).toBeNull()

  rerender(<Pagination {...props} page={3} />)
  expect(nav).toHaveTextContent("عرض 21 إلى 23 من أصل 23")
  expect(screen.getByRole("button", { name: "الصفحة 3" })).toHaveAttribute("aria-current", "page")
  expect(screen.getByRole("button", { name: "الصفحة التالية" })).toBeDisabled()

  rerender(<Pagination {...props} totalItems={0} />)
  expect(nav).toHaveTextContent("لا توجد نتائج")
  expect(screen.getByRole("button", { name: "الصفحة التالية" })).toBeDisabled()

  rerender(<Pagination {...props} totalItems={97} page={6} />)
  const selected = screen.getByRole("button", { name: "الصفحة 6" })
  expect(selected).toHaveAttribute("aria-current", "page")
  expect(selected.parentElement?.children[2]).toBe(selected)
})

test("shows only the current Arabic page when no total was supplied", () => {
  const { rerender } = render(
    <Pagination messages={arabicPaginationMessages} page={7} type="summary" />
  )
  expect(screen.getByText("الصفحة 7")).toBeInTheDocument()

  rerender(<Pagination messages={arabicPaginationMessages} page={8} pageCount={12} type="summary" />)
  expect(screen.getByText("الصفحة 8 من 12")).toBeInTheDocument()
})

test("keeps direct and catalog text overrides ahead of generated messages", () => {
  const props = {
    messages: { ...arabicPaginationMessages, caption: "نطاق مخصص", summary: "ملخص مخصص" },
    page: 2, pageSize: 5, totalItems: 7,
  }
  const { rerender } = render(<Pagination {...props} type="simple" />)
  expect(screen.getByText("نطاق مخصص")).toBeInTheDocument()
  rerender(<Pagination {...props} summary="الصفحة الأخيرة" type="summary" />)
  expect(screen.getByText("الصفحة الأخيرة")).toBeInTheDocument()
})

test("falls back to English for undefined formatters regardless of direction", () => {
  const props = {
    messages: { formatRange: undefined, formatSummary: undefined },
    page: 2, pageSize: 5, totalItems: 7,
  }
  const { rerender } = render(<Pagination dir="rtl" {...props} />)
  expect(screen.getByText("Showing 6 to 7 of 7 results")).toBeInTheDocument()
  rerender(<Pagination dir="rtl" {...props} type="summary" />)
  expect(screen.getByText("Page 2 of 2")).toBeInTheDocument()
})
