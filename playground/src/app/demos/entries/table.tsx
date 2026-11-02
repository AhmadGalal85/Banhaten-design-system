import * as React from "react"
import { EllipsisIcon, PencilIcon, SendIcon, Trash2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Table,
  type TableColumn,
  type TableRowBase,
} from "@/components/ui/expanded/Table"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuItemIcon,
  MenuItemText,
  MenuItemTitle,
  MenuPortal,
  MenuSeparator,
  MenuTrigger,
} from "@/components/ui/menu"
import { arabicPaginationMessages, Pagination } from "@/components/ui/pagination"

import type { DemoDirection } from "../types"

type Role = "owner" | "admin" | "editor" | "viewer"
type Status = "active" | "invited" | "suspended"
type Member = TableRowBase & {
  email: string
  name: string
  role: Role
  status: Status
}

const roleTone = { admin: "blue", editor: "neutral", owner: "fuchsia", viewer: "neutral" } as const
const statusTone = { active: "success", invited: "warning", suspended: "danger" } as const

const copy = {
  ltr: {
    columns: { actions: "Actions", member: "Member", role: "Role", status: "Status" },
    edit: "Edit role",
    members: [
      { email: "sara.whitfield@banhaten.com", id: "1", name: "Sara Whitfield", role: "owner", status: "active" },
      { email: "omar.haddad@banhaten.com", id: "2", name: "Omar Haddad", role: "admin", status: "active" },
      { email: "lina.petrov@banhaten.com", id: "3", name: "Lina Petrov", role: "editor", status: "active" },
      { email: "daniel.okafor@banhaten.com", id: "4", name: "Daniel Okafor", role: "editor", status: "invited" },
      { email: "mei.tanaka@banhaten.com", id: "5", name: "Mei Tanaka", role: "viewer", status: "active" },
      { email: "ravi.menon@banhaten.com", id: "6", name: "Ravi Menon", role: "viewer", status: "suspended" },
    ],
    pagination: "Team members pagination",
    range: (page: number) => `Showing ${(page - 1) * 6 + 1} to ${page * 6} of 24 members`,
    remove: "Remove member",
    resend: "Resend invite",
    roles: { admin: "Admin", editor: "Editor", owner: "Owner", viewer: "Viewer" },
    rowActions: (name: string) => `Actions for ${name}`,
    statuses: { active: "Active", invited: "Invited", suspended: "Suspended" },
  },
  rtl: {
    columns: { actions: "الإجراءات", member: "العضو", role: "الدور", status: "الحالة" },
    edit: "تعديل الدور",
    members: [
      { email: "sara.whitfield@banhaten.com", id: "1", name: "سارة الشمري", role: "owner", status: "active" },
      { email: "omar.haddad@banhaten.com", id: "2", name: "عمر حداد", role: "admin", status: "active" },
      { email: "lina.petrov@banhaten.com", id: "3", name: "لينا الخطيب", role: "editor", status: "active" },
      { email: "daniel.okafor@banhaten.com", id: "4", name: "داود العلي", role: "editor", status: "invited" },
      { email: "mei.tanaka@banhaten.com", id: "5", name: "مي الحربي", role: "viewer", status: "active" },
      { email: "ravi.menon@banhaten.com", id: "6", name: "رامي منصور", role: "viewer", status: "suspended" },
    ],
    pagination: "ترقيم صفحات أعضاء الفريق",
    range: (page: number) => `عرض ${(page - 1) * 6 + 1} إلى ${page * 6} من 24 عضواً`,
    remove: "إزالة العضو",
    resend: "إعادة إرسال الدعوة",
    roles: { admin: "مشرف", editor: "محرر", owner: "مالك", viewer: "مشاهد" },
    rowActions: (name: string) => `إجراءات ${name}`,
    statuses: { active: "نشط", invited: "مدعو", suspended: "موقوف" },
  },
} as const

export function Demo({ direction }: { direction: DemoDirection }) {
  const text = copy[direction]
  const [page, setPage] = React.useState(1)

  const columns: TableColumn<Member>[] = [
    {
      id: "member",
      header: text.columns.member,
      item: (row) => ({ type: "avatarText", caption: row.email, name: row.name }),
      minWidth: 240,
      width: 300,
    },
    {
      id: "role",
      header: text.columns.role,
      item: (row) => ({ type: "badges", items: [{ label: text.roles[row.role], tone: roleTone[row.role] }] }),
      width: 110,
    },
    {
      id: "status",
      header: text.columns.status,
      item: (row) => ({
        type: "badges",
        items: [{ dot: true, label: text.statuses[row.status], tone: statusTone[row.status] }],
      }),
      width: 130,
    },
    {
      id: "actions",
      align: "end",
      header: text.columns.actions,
      kind: "actions",
      renderCell: (row) => (
        <Menu dir={direction}>
          <MenuTrigger asChild>
            <Button aria-label={text.rowActions(row.name)} size="icon-xs" type="button" variant="ghost">
              <EllipsisIcon aria-hidden="true" />
            </Button>
          </MenuTrigger>
          <MenuPortal>
            <MenuContent align="end" aria-label={text.rowActions(row.name)} sideOffset={4}>
              <MenuItem>
                <MenuItemIcon><PencilIcon aria-hidden="true" /></MenuItemIcon>
                <MenuItemText><MenuItemTitle>{text.edit}</MenuItemTitle></MenuItemText>
              </MenuItem>
              <MenuItem disabled={row.status !== "invited"}>
                <MenuItemIcon><SendIcon aria-hidden="true" /></MenuItemIcon>
                <MenuItemText><MenuItemTitle>{text.resend}</MenuItemTitle></MenuItemText>
              </MenuItem>
              <MenuSeparator />
              <MenuItem disabled={row.role === "owner"}>
                <MenuItemIcon><Trash2Icon aria-hidden="true" /></MenuItemIcon>
                <MenuItemText><MenuItemTitle>{text.remove}</MenuItemTitle></MenuItemText>
              </MenuItem>
            </MenuContent>
          </MenuPortal>
        </Menu>
      ),
      width: 80,
    },
  ]

  return (
    <div className="grid w-full max-w-4xl [--bh-table-min-width:640px] gap-[var(--bh-space-3xl-16)]" dir={direction}>
      <Table columns={columns} dir={direction} rows={[...text.members]} size="lg" />
      <Pagination
        aria-label={text.pagination}
        caption={text.range(page)}
        dir={direction}
        messages={direction === "rtl" ? arabicPaginationMessages : undefined}
        nextDisabled={page === 4}
        onPageChange={(next) => setPage(Math.min(4, Math.max(1, next)))}
        page={page}
        pages={[1, 2, 3, 4]}
        previousDisabled={page === 1}
      />
    </div>
  )
}
