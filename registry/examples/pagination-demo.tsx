import {
  arabicPaginationMessages,
  Pagination,
} from "@/components/ui/pagination"

export function PaginationDemo() {
  return (
    <div className="grid gap-[var(--bh-space-5xl-24)]">
      <Pagination aria-label="Soft numeric pagination" />
      <Pagination aria-label="Ghost numeric pagination" variant="ghost" />

      <Pagination aria-label="Simple pagination" type="simple" />
      <Pagination aria-label="Summary pagination" type="summary" />

      <div dir="rtl">
        <Pagination aria-label="ترقيم الصفحات العربية" dir="rtl" messages={arabicPaginationMessages} />
      </div>
    </div>
  )
}
