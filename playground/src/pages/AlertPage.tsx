import * as React from "react"
import {
  CalendarClock as CalendarClockIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Alert, arabicAlertMessages } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { type AlertDirection } from "./shared/specs"

const baseCode = `import { Alert } from "@/components/ui/alert"

export function AlertBase() {
  return <Alert title="Approval pending" />
}`

/* Handlers the previews call. In the code samples they stand for your own. */
function noop() {}
const openAlertDetails = noop
const retryPayment = noop
const openBilling = noop
const openSupport = noop
const dismissAlert = noop

export function AlertPage({
  tokens,
}: {
  direction: AlertDirection
  tokens: Record<string, string>
}) {
  return (
    <ComponentDocPage
      componentId="alert"
      title="Alert"
      description="A message inside the page that calls out information, success, a warning or an error."
      tokens={tokens}
      base={{
        children: (
          <Alert data-audit-alert title="Approval pending" />
        ),
        code: baseCode,
      }}
      anatomy={{
        description:
          "Hover the alert to inspect its outer padding, icon, gap, and title without changing the rendered shape.",
        options: [
          {
            id: "shape",
            label: "Shape",
            values: [{ id: "default", label: "Default" }],
          },
        ],
        partSelector:
          '[data-slot="alert-icon"], [data-slot="alert-title"]',
        render: () => <Alert status="danger" title="Payment failed" />,
      }}
      alternatives={alertAlternatives}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Live previews that need state                                       */
/* ------------------------------------------------------------------ */

function DismissibleExample() {
  const [showDelay, setShowDelay] = React.useState(true)
  const [showPayment, setShowPayment] = React.useState(true)

  return (
    <div className="grid gap-4">
      {showDelay ? (
        <Alert
          data-audit-alert
          onClose={() => setShowDelay(false)}
          status="warning"
          title="Delivery delayed"
        />
      ) : null}
      {showPayment ? (
        <Alert
          data-audit-alert
          data-alert-spacing-case="two-line-message"
          actions={[
            { label: "Update payment", onClick: openBilling },
            { label: "Contact support", onClick: openSupport },
          ]}
          description="Your plan renews on 1 December. Add a card now so your projects keep running."
          isExpandable
          onClose={() => setShowPayment(false)}
          status="warning"
          title="Add a payment method"
        />
      ) : null}
      {!showDelay && !showPayment ? (
        <Button
          className="justify-self-start"
          onClick={() => {
            setShowDelay(true)
            setShowPayment(true)
          }}
          size="sm"
          variant="soft"
        >
          Show alerts again
        </Button>
      ) : null}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const alertAlternatives: DocAlternative[] = [
  {
    id: "statuses",
    title: "Statuses",
    code: `<div className="grid gap-4">
  <Alert status="danger" title="Payment failed" />
  <Alert status="success" title="Changes saved" />
  <Alert status="warning" title="Delivery delayed" />
  <Alert status="info" title="Sham El-Nessim holiday" />
  <Alert status="neutral" title="Approval pending" />
</div>`,
    children: (
      <div className="grid gap-4">
        <Alert data-audit-alert status="danger" title="Payment failed" />
        <Alert data-audit-alert status="success" title="Changes saved" />
        <Alert data-audit-alert status="warning" title="Delivery delayed" />
        <Alert data-audit-alert status="info" title="Sham El-Nessim holiday" />
        <Alert data-audit-alert status="neutral" title="Approval pending" />
      </div>
    ),
  },
  {
    id: "layouts",
    title: "Expandable",
    code: `<div className="grid gap-4">
  <Alert
    actions={[
      { label: "View details", onClick: openAlertDetails },
      { label: "Dismiss", onClick: dismissAlert },
    ]}
    description="The office is closed on Monday. Support is back on Tuesday."
    isExpandable
    status="info"
    title="Sham El-Nessim holiday"
  />
  <Alert
    actions={[
      { label: "View details", onClick: openAlertDetails },
      { label: "Dismiss", onClick: dismissAlert },
    ]}
    description="Our Farid Nada Street studio is closed for repairs. Please work from home that day and check your email for updates."
    isExpandable
    status="neutral"
    title="Studio closed on Sunday"
  />
</div>`,
    children: (
      <div className="grid gap-4">
        <Alert
          data-alert-spacing-case="single-line-message"
          data-audit-alert
          actions={[
            { label: "View details", onClick: openAlertDetails },
            { label: "Dismiss", onClick: dismissAlert },
          ]}
          description="The office is closed on Monday. Support is back on Tuesday."
          isExpandable
          status="info"
          title="Sham El-Nessim holiday"
        />
        <Alert
          data-alert-spacing-case="wrapped-message"
          data-audit-alert
          actions={[
            { label: "View details", onClick: openAlertDetails },
            { label: "Dismiss", onClick: dismissAlert },
          ]}
          description="Our Farid Nada Street studio is closed for repairs. Please work from home that day and check your email for updates."
          isExpandable
          status="neutral"
          title="Studio closed on Sunday"
        />
      </div>
    ),
  },
  {
    id: "description-only",
    title: "With description",
    code: `<Alert
  description="Laila updated the leave policy. Leave you already booked stays the same."
  isExpandable
  status="info"
  title="Leave policy updated"
/>`,
    children: (
      <Alert
        data-audit-alert
        description="Laila updated the leave policy. Leave you already booked stays the same."
        isExpandable
        status="info"
        title="Leave policy updated"
      />
    ),
  },
  {
    id: "description-color",
    title: "Description color",
    code: `<div className="grid gap-4">
  <Alert
    description="Leave you already booked stays the same."
    isExpandable
    status="info"
    title="Leave policy updated"
  />
  <Alert
    description="Leave you already booked stays the same."
    descriptionColor="default"
    isExpandable
    status="info"
    title="Leave policy updated"
  />
</div>`,
    children: (
      <div className="grid gap-4">
        <Alert
          data-audit-alert
          description="Leave you already booked stays the same."
          isExpandable
          status="info"
          title="Leave policy updated"
        />
        <Alert
          data-audit-alert
          description="Leave you already booked stays the same."
          descriptionColor="default"
          isExpandable
          status="info"
          title="Leave policy updated"
        />
      </div>
    ),
  },
  {
    id: "actions",
    title: "With action",
    code: `<Alert
  actions={[{ label: "Retry", onClick: retryPayment }]}
  status="danger"
  title="Payment failed"
/>`,
    children: (
      <Alert
        data-audit-alert
        actions={[{ label: "Retry", onClick: retryPayment }]}
        status="danger"
        title="Payment failed"
      />
    ),
  },
  {
    id: "dismissible",
    title: "Dismissible",
    code: `const [showDelay, setShowDelay] = React.useState(true)
const [showPayment, setShowPayment] = React.useState(true)

return (
  <div className="grid gap-4">
    {showDelay ? (
      <Alert
        onClose={() => setShowDelay(false)}
        status="warning"
        title="Delivery delayed"
      />
    ) : null}
    {showPayment ? (
      <Alert
        actions={[
          { label: "Update payment", onClick: openBilling },
          { label: "Contact support", onClick: openSupport },
        ]}
        description="Your plan renews on 1 December. Add a card now so your projects keep running."
        isExpandable
        onClose={() => setShowPayment(false)}
        status="warning"
        title="Add a payment method"
      />
    ) : null}
    {!showDelay && !showPayment ? (
      <Button
        className="justify-self-start"
        onClick={() => {
          setShowDelay(true)
          setShowPayment(true)
        }}
        size="sm"
        variant="soft"
      >
        Show alerts again
      </Button>
    ) : null}
  </div>
)`,
    children: <DismissibleExample />,
  },
  {
    id: "icon",
    title: "Custom icon",
    code: `import {
  CalendarClock as CalendarClockIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

<Alert
  icon={
    <CalendarClockIcon
      aria-hidden="true"
      className="size-[var(--bh-alert-icon-size)]"
    />
  }
  status="info"
  title="Meeting moved to 2:00 PM"
/>`,
    children: (
      <Alert
        data-audit-alert
        icon={
          <CalendarClockIcon
            aria-hidden="true"
            className="size-[var(--bh-alert-icon-size)]"
          />
        }
        status="info"
        title="Meeting moved to 2:00 PM"
      />
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<div dir="rtl" className="grid gap-4">
  <Alert
    actions={[
      { label: "عرض التفاصيل", onClick: openAlertDetails },
      { label: "إغلاق", onClick: dismissAlert },
    ]}
    description="تم حفظ عنوانك الجديد."
    dir="rtl"
    isExpandable
    status="success"
    title="تم حفظ التغييرات"
  />
  <Alert dir="rtl" status="danger" title="فشل الدفع" />
  <Alert
    actions={[{ label: "تحديث الدفع", onClick: openBilling }]}
    description="تتجدد خطتك في 1 ديسمبر. أضف بطاقة الآن ليستمر عمل مشاريعك."
    dir="rtl"
    isExpandable
    messages={arabicAlertMessages}
    onClose={dismissAlert}
    status="warning"
    title="أضف طريقة دفع"
  />
</div>`,
    children: (
      <div dir="rtl" className="grid gap-4">
        <Alert
          data-alert-spacing-case="rtl-message"
          data-audit-alert
          actions={[
            { label: "عرض التفاصيل", onClick: openAlertDetails },
            { label: "إغلاق", onClick: dismissAlert },
          ]}
          description="تم حفظ عنوانك الجديد."
          dir="rtl"
          isExpandable
          status="success"
          title="تم حفظ التغييرات"
        />
        <Alert data-audit-alert dir="rtl" status="danger" title="فشل الدفع" />
        <Alert
          data-audit-alert
          actions={[{ label: "تحديث الدفع", onClick: openBilling }]}
          description="تتجدد خطتك في 1 ديسمبر. أضف بطاقة الآن ليستمر عمل مشاريعك."
          dir="rtl"
          isExpandable
          messages={arabicAlertMessages}
          onClose={dismissAlert}
          status="warning"
          title="أضف طريقة دفع"
        />
      </div>
    ),
  },
]
