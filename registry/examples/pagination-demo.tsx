import * as React from "react"
import {
  arabicPaginationMessages,
  Pagination,
} from "@/components/ui/pagination"

export function PaginationDemo() {
  const [page, setPage] = React.useState(2)
  return (
    <div className="grid gap-[var(--bh-space-5xl-24)]">
      <Pagination aria-label="Soft numeric pagination" />
      <Pagination aria-label="Ghost numeric pagination" variant="ghost" />

      <Pagination aria-label="Simple pagination" type="simple" />
      <Pagination aria-label="Summary pagination" type="summary" />

      <div dir="rtl" lang="ar">
        <Pagination
          dir="rtl"
          messages={arabicPaginationMessages}
          onPageChange={setPage}
          page={page}
          pageSize={10}
          totalItems={97}
        />
      </div>
    </div>
  )
}
