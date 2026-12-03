import {
  Add as AddIcon,
  ArrowForward as ArrowForwardIcon,
  ChevronRight as ChevronRightIcon,
  Delete as DeleteIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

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
        <Button variant="link">Link</Button>
      </div>

      <div className="flex flex-wrap items-center gap-[var(--bh-space-xl-12)]">
        <Button size="sm">XS</Button>
        <Button size="md">Small</Button>
        <Button>Medium</Button>
        <Button size="xl">Large</Button>
        <Button size="2xl">XL</Button>
      </div>

      <div className="flex flex-wrap items-center gap-[var(--bh-space-3xl-16)]">
        <Button inline variant="link">
          View all
          <ChevronRightIcon data-icon="inline-end" data-rtl-flip="true" />
        </Button>
        <Button inline linkStyle="neutral" variant="link">Neutral link</Button>
        <Button inline linkStyle="danger" variant="link">Danger link</Button>
        <Button inline size="md" underline variant="link">Underlined</Button>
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
        <Button size="icon-xs" aria-label="Add item">
          <AddIcon />
        </Button>
        <Button size="icon-sm" aria-label="Add item">
          <AddIcon />
        </Button>
        <Button size="icon-md" aria-label="Add item">
          <AddIcon />
        </Button>
        <Button size="icon-lg" aria-label="Add item">
          <AddIcon />
        </Button>
        <Button size="icon-xl" aria-label="Add item">
          <AddIcon />
        </Button>
        <Button size="icon-2xl" aria-label="Add item">
          <AddIcon />
        </Button>
        <Button shape="pill" size="icon-lg" aria-label="Add item">
          <AddIcon />
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-[var(--bh-space-xl-12)]">
        <Button>
          <AddIcon data-icon="inline-start" />
          New request
        </Button>
        <Button variant="outline">
          Continue
          <ArrowForwardIcon data-icon="inline-end" data-rtl-flip="true" />
        </Button>
        <Button variant="danger">
          <DeleteIcon data-icon="inline-start" />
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
          <ArrowForwardIcon data-icon="inline-end" data-rtl-flip="true" />
        </Button>
        <Button variant="danger">
          <DeleteIcon data-icon="inline-start" />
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
