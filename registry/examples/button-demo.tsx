import { ArrowRightIcon, ChevronRightIcon, PlusIcon, Trash2Icon } from "lucide-react"

import { Button, CloseButton } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export function ButtonDemo() {
  return (
    <div className="flex flex-col gap-[var(--bh-space-5xl-24)]">
      <div className="flex flex-wrap items-center gap-[var(--bh-space-xl-12)]">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="soft">Soft</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="ghost-primary">Ghost Primary</Button>
        <Button variant="danger">Danger</Button>
        <Button variant="soft-danger">Soft Danger</Button>
        <Button variant="white">White</Button>
        <Button variant="success">Success</Button>
        <Button variant="warning">Warning</Button>
        <Button variant="link">Link</Button>
      </div>

      <div className="flex flex-wrap items-center gap-[var(--bh-space-xl-12)]">
        <Button size="xs">XS</Button>
        <Button size="sm">Small</Button>
        <Button>Medium</Button>
        <Button size="lg">Large</Button>
        <Button size="xl">XL</Button>
      </div>

      <div className="flex flex-wrap items-center gap-[var(--bh-space-3xl-16)]">
        <Button inline variant="link">
          View all
          <ChevronRightIcon data-icon="inline-end" data-rtl-flip="true" />
        </Button>
        <Button inline linkStyle="neutral" variant="link">Neutral link</Button>
        <Button inline linkStyle="danger" variant="link">Danger link</Button>
        <Button inline size="sm" underline variant="link">Underlined</Button>
      </div>

      <div className="flex flex-wrap items-center gap-[var(--bh-space-xl-12)]">
        <CloseButton size="xs" />
        <CloseButton size="sm" />
        <CloseButton />
        <CloseButton size="lg" />
        <CloseButton variant="outlined" />
        <CloseButton disabled />
      </div>

      <div className="flex flex-wrap items-center gap-[var(--bh-space-xl-12)]">
        <Button size="icon-2xs" aria-label="Add item">
          <PlusIcon />
        </Button>
        <Button size="icon-xs" aria-label="Add item">
          <PlusIcon />
        </Button>
        <Button size="icon-sm" aria-label="Add item">
          <PlusIcon />
        </Button>
        <Button size="icon" aria-label="Add item">
          <PlusIcon />
        </Button>
        <Button size="icon-lg" aria-label="Add item">
          <PlusIcon />
        </Button>
        <Button size="icon-xl" aria-label="Add item">
          <PlusIcon />
        </Button>
        <Button shape="pill" size="icon" aria-label="Add item">
          <PlusIcon />
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-[var(--bh-space-xl-12)]">
        <Button>
          <PlusIcon data-icon="inline-start" />
          New item
        </Button>
        <Button variant="outline">
          Continue
          <ArrowRightIcon data-icon="inline-end" data-rtl-flip="true" />
        </Button>
        <Button variant="danger">
          <Trash2Icon data-icon="inline-start" />
          Delete
        </Button>
        <Button disabled aria-busy="true">
          <Spinner data-icon="inline-start" />
          Loading
        </Button>
      </div>

      <div dir="rtl" className="flex flex-wrap items-center gap-[var(--bh-space-xl-12)]">
        <Button>إرسال</Button>
        <Button variant="outline">
          متابعة
          <ArrowRightIcon data-icon="inline-end" data-rtl-flip="true" />
        </Button>
        <Button variant="danger">
          <Trash2Icon data-icon="inline-start" />
          حذف
        </Button>
        <Button disabled aria-busy="true">
          <Spinner data-icon="inline-start" />
          جاري التحميل
        </Button>
      </div>
    </div>
  )
}
