import * as React from "react"
import {
  Delete as DeleteIcon,
  Edit as EditIcon,
  MoreHoriz as MoreHorizIcon,
  Send as SendIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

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

import { portraits } from "../../../lib/portraits"
import type { DemoDirection } from "../types"

// One portrait per member id, so a person looks the same in both directions.
const memberPortraits: Record<string, string> = {
  "1": portraits[1],
  "2": portraits[0],
  "3": portraits[3],
  "4": portraits[2],
  "5": portraits[5],
  "6": portraits[4],
}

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
      { email: "menna@banhaten.com", id: "1", name: "Menna Hassan", role: "owner", status: "active" },
      { email: "ahmed@ahmedgalal.com", id: "2", name: "Ahmed Galal", role: "admin", status: "active" },
      { email: "laila@banhaten.com", id: "3", name: "Laila Mansour", role: "editor", status: "active" },
      { email: "malek@banhaten.com", id: "4", name: "Malek Adel", role: "editor", status: "invited" },
      { email: "salma@banhaten.com", id: "5", name: "Salma Nabil", role: "viewer", status: "active" },
      { email: "wesam@banhaten.com", id: "6", name: "Wesam Tarek", role: "viewer", status: "suspended" },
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
      { email: "menna@banhaten.com", id: "1", name: "منة حسن", role: "owner", status: "active" },
      { email: "ahmed@ahmedgalal.com", id: "2", name: "أحمد جلال", role: "admin", status: "active" },
      { email: "laila@banhaten.com", id: "3", name: "ليلى منصور", role: "editor", status: "active" },
      { email: "malek@banhaten.com", id: "4", name: "مالك عادل", role: "editor", status: "invited" },
      { email: "salma@banhaten.com", id: "5", name: "سلمى نبيل", role: "viewer", status: "active" },
      { email: "wesam@banhaten.com", id: "6", name: "وسام طارق", role: "viewer", status: "suspended" },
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
      item: (row) => ({
        type: "avatarText",
        caption: row.email,
        name: row.name,
        src: memberPortraits[row.id],
      }),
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
            <Button aria-label={text.rowActions(row.name)} size="icon-sm" type="button" variant="ghost">
              <MoreHorizIcon aria-hidden="true" />
            </Button>
          </MenuTrigger>
          <MenuPortal>
            <MenuContent align="end" aria-label={text.rowActions(row.name)} sideOffset={4}>
              <MenuItem>
                <MenuItemIcon><EditIcon aria-hidden="true" /></MenuItemIcon>
                <MenuItemText><MenuItemTitle>{text.edit}</MenuItemTitle></MenuItemText>
              </MenuItem>
              <MenuItem disabled={row.status !== "invited"}>
                <MenuItemIcon><SendIcon aria-hidden="true" /></MenuItemIcon>
                <MenuItemText><MenuItemTitle>{text.resend}</MenuItemTitle></MenuItemText>
              </MenuItem>
              <MenuSeparator />
              <MenuItem disabled={row.role === "owner"}>
                <MenuItemIcon><DeleteIcon aria-hidden="true" /></MenuItemIcon>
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
