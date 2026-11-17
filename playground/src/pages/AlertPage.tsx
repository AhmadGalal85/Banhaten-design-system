import * as React from "react"

import { Alert, arabicAlertMessages } from "@/components/ui/alert"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import {
  alertMatrixItems,
  alertStatuses,
  type AlertDirection,
  type AlertStatus,
} from "./shared/specs"

const baseCode = `import { Alert } from "@/components/ui/alert"

export function AlertBase() {
  return <Alert title="Approval pending" />
}`

const overviewCode = `<div className="grid gap-4">
  <Alert status="danger" title="Payment failed" />
  <Alert status="success" title="Changes saved" />
  <Alert
    actions={[
      { label: "View details", onClick: openAlertDetails },
      { label: "Dismiss", onClick: dismissAlert },
    ]}
    description="The 07:40 from Ramses to Banha is running 20 minutes late."
    isExpandable
    status="warning"
    title="Train delayed"
  />
  <Alert
    actions={[
      { label: "عرض التفاصيل", onClick: openAlertDetails },
      { label: "إغلاق", onClick: dismissAlert },
    ]}
    description="المكتب مغلق يوم الاثنين، ويعود الدعم يوم الثلاثاء."
    dir="rtl"
    isExpandable
    status="info"
    title="عطلة شم النسيم"
  />
</div>`

const statusesCode = `<div className="grid gap-4">
  <Alert status="danger" title="Payment failed" />
  <Alert status="success" title="Changes saved" />
  <Alert status="warning" title="Train delayed" />
  <Alert status="info" title="Sham El-Nessim holiday" />
  <Alert status="neutral" title="Approval pending" />
</div>`

const descriptionOnlyCode = `<Alert
  status="info"
  isExpandable
  title="Approved leave keeps its dates"
  description="Laila Mansour updated the leave policy."
/>

<Alert
  status="info"
  isExpandable
  descriptionColor="default"
  title="Approved leave keeps its dates"
  description="Laila Mansour updated the leave policy."
/>`

const layoutsCode = `<div className="grid gap-4">
  <Alert status="info" title="Sham El-Nessim holiday" />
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
    description="The Farid Nada Street studio is closed for maintenance, so work from home that day. Naguib Fawzy shared the details."
    isExpandable
    status="neutral"
    title="Studio closed on Sunday"
  />
</div>`

const actionsCode = `<div className="grid gap-4">
  <Alert
    actions={[{ label: "Retry", onClick: retryPayment }]}
    onClose={dismissAlert}
    status="danger"
    title="Payment failed"
  />
  <Alert
    actions={[
      { label: "Update payment", onClick: openBilling },
      { label: "Contact support", onClick: openSupport },
    ]}
    description="The Atrib Labs plan renews on 1 December and needs a valid payment method."
    isExpandable
    onClose={dismissAlert}
    status="warning"
    title="Payment method required"
  />
</div>`

const rtlCode = `<div dir="rtl" className="grid gap-4">
  <Alert
    actions={[
      { label: "عرض التفاصيل", onClick: openAlertDetails },
      { label: "إغلاق", onClick: dismissAlert },
    ]}
    description="تم حفظ عنوانك الجديد في أتريب."
    dir="rtl"
    isExpandable
    status="success"
    title="تم حفظ التغييرات"
  />
  <Alert dir="rtl" status="danger" title="فشل الدفع" />
  <Alert
    actions={[{ label: "تحديث الدفع", onClick: openBilling }]}
    description="تتجدد باقة أتريب لابز في 1 ديسمبر وتحتاج إلى طريقة دفع صالحة."
    dir="rtl"
    isExpandable
    messages={arabicAlertMessages}
    onClose={dismissAlert}
    status="warning"
    title="تحديث طريقة الدفع مطلوب"
  />
</div>`

const matrixCode = `const ltrActions = [
  { label: "View details", onClick: openAlertDetails },
  { label: "Dismiss", onClick: dismissAlert },
]
const rtlActions = [
  { label: "عرض التفاصيل", onClick: openAlertDetails },
  { label: "إغلاق", onClick: dismissAlert },
]

<div className="relative" data-alert-matrix style={{ height: 2332, width: 1472 }}>
  {alertMatrixItems.map((item) => (
    <div
      key={item.id}
      className="absolute"
      data-alert-matrix-item={item.id}
      data-dir={item.dir}
      data-expandable={item.isExpandable ? "true" : "false"}
      data-status={item.status}
      style={{ height: item.height, left: item.x, top: item.y, width: item.width }}
    >
      <Alert
        actions={
          item.isExpandable
            ? item.dir === "rtl"
              ? rtlActions
              : ltrActions
            : undefined
        }
        description={
          item.isExpandable
            ? alertCopy[item.status].description
            : undefined
        }
        dir={item.dir}
        isExpandable={item.isExpandable}
        status={item.status}
        title={alertCopy[item.status].title}
      />
    </div>
  ))}
</div>`

const rtlTitle = "تم حفظ التغييرات"
const rtlDescription = "تم حفظ عنوانك الجديد في أتريب."

function noop() {}

const alertPreviewActions = [
  { label: "View details", onClick: noop },
  { label: "Dismiss", onClick: noop },
]

const rtlAlertPreviewActions = [
  { label: "عرض التفاصيل", onClick: noop },
  { label: "إغلاق", onClick: noop },
]

export function AlertPage({
  direction,
  tokens,
}: {
  direction: AlertDirection
  tokens: Record<string, string>
}) {
  return (
    <ComponentDocPage
      componentId="alert"
      title="Alert"
      description="Contextual feedback primitive with compact and expandable layouts, five semantic statuses, inline actions, a close control, bilingual RTL behavior, and the exact Figma matrix reference."
      tokens={tokens}
      base={{
        children: (
          <Alert data-audit-alert title="Approval pending" />
        ),
        code: baseCode,
        description:
          "A neutral compact alert with no options applied. Everything below adds one axis of variation to this component.",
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

const alertAlternatives: DocAlternative[] = [
  {
    id: "overview",
    title: "Default alert set",
    description:
      "Danger, success, warning, and RTL info examples using the installed component.",
    code: overviewCode,
    children: (
      <div className="grid gap-4">
        <AlertPreview data-audit-alert status="danger" />
        <AlertPreview data-audit-alert status="success" />
        <AlertPreview data-audit-alert isExpandable status="warning" />
        <AlertPreview data-audit-alert dir="rtl" isExpandable status="info" />
      </div>
    ),
  },
  {
    id: "statuses",
    title: "Statuses",
    description:
      "Five semantic tones from the Figma Alert component set. Danger and warning also switch the root role to alert.",
    code: statusesCode,
    children: (
      <div className="grid gap-4">
        {alertStatuses.map((status) => (
          <AlertPreview key={status.id} data-audit-alert status={status.id} />
        ))}
      </div>
    ),
  },
  {
    id: "layouts",
    title: "Layouts",
    description:
      "Compact is a single title row; expandable adds the description and stacks the actions under it.",
    code: layoutsCode,
    children: (
      <div className="grid gap-4">
        <AlertPreview data-audit-alert status="info" />
        <AlertPreview
          data-alert-spacing-case="single-line-message"
          data-audit-alert
          isExpandable
          status="info"
        />
        <Alert
          actions={alertPreviewActions}
          data-alert-spacing-case="wrapped-message"
          description="The Farid Nada Street studio is closed for maintenance, so work from home that day. Naguib Fawzy shared the details."
          isExpandable
          status="neutral"
          title="Studio closed on Sunday"
        />
      </div>
    ),
  },
  {
    id: "description-only",
    title: "Description without actions",
    description:
      "An expandable alert with a description and no actions, as in the library Alert with Actions Links off. The description takes the status colour; `descriptionColor=\"default\"` sets it in content/default, as the ATS360 frames do.",
    code: descriptionOnlyCode,
    children: (
      <div className="grid gap-4">
        <Alert
          description="Laila Mansour updated the leave policy. Leave you already booked keeps its dates and balance."
          isExpandable
          showCloseButton={false}
          status="info"
          title="Approved leave keeps its dates"
        />
        <Alert
          description="Laila Mansour updated the leave policy. Leave you already booked keeps its dates and balance."
          descriptionColor="default"
          isExpandable
          showCloseButton={false}
          status="info"
          title="Approved leave keeps its dates"
        />
      </div>
    ),
  },
  {
    id: "actions",
    title: "Actions and close",
    description:
      "Compact alerts show one inline action, expandable alerts show two, and onClose reveals the dismiss control.",
    code: actionsCode,
    children: (
      <div className="grid gap-4">
        <Alert
          data-audit-alert
          actions={[{ label: "Retry", onClick: noop }]}
          onClose={noop}
          status="danger"
          title="Payment failed"
        />
        <Alert
          data-audit-alert
          data-alert-spacing-case="two-line-message"
          actions={[
            { label: "Update payment", onClick: noop },
            { label: "Contact support", onClick: noop },
          ]}
          description="The Atrib Labs plan renews on 1 December and needs a valid payment method."
          isExpandable
          onClose={noop}
          status="warning"
          title="Payment method required"
        />
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "RTL switches root direction, action order, and close placement without changing the selected language. Product copy and the close label are always supplied by the caller.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="grid gap-4">
        <Alert
          actions={rtlAlertPreviewActions}
          data-alert-spacing-case="rtl-message"
          data-audit-alert
          dir="rtl"
          description={rtlDescription}
          isExpandable
          status="success"
          title={rtlTitle}
        />
        <Alert data-audit-alert dir="rtl" status="danger" title="فشل الدفع" />
        <Alert
          data-audit-alert
          actions={[{ label: "تحديث الدفع", onClick: noop }]}
          description="تتجدد باقة أتريب لابز في 1 ديسمبر وتحتاج إلى طريقة دفع صالحة."
          dir="rtl"
          isExpandable
          messages={arabicAlertMessages}
          onClose={noop}
          status="warning"
          title="تحديث طريقة الدفع مطلوب"
        />
      </div>
    ),
  },
  {
    id: "matrix",
    title: "Figma matrix",
    description:
      "Exact Figma node positions for all compact, expandable, LTR, RTL, and status variants.",
    code: matrixCode,
    children: (
      <div className="max-h-[600px] w-full overflow-auto rounded-lg border border-border bg-muted/20 p-4">
        <div
          className="relative shrink-0 bg-background"
          data-alert-matrix
          style={{
            height: 2332,
            width: 1472,
          }}
        >
          <MatrixLabel x={207} y={120}>
            LTR compact
          </MatrixLabel>
          <MatrixLabel x={763} y={120}>
            LTR expandable
          </MatrixLabel>
          <MatrixLabel x={207} y={1188}>
            RTL compact
          </MatrixLabel>
          <MatrixLabel x={763} y={1188}>
            RTL expandable
          </MatrixLabel>
          {alertMatrixItems.map((item) => (
            <div
              key={item.id}
              className="absolute"
              data-alert-matrix-item={item.id}
              data-dir={item.dir}
              data-expandable={item.isExpandable ? "true" : "false"}
              data-status={item.status}
              style={{
                height: item.height,
                left: item.x,
                top: item.y,
                width: item.width,
              }}
            >
              <AlertPreview
                data-audit-alert
                dir={item.dir}
                isExpandable={item.isExpandable}
                status={item.status}
              />
            </div>
          ))}
        </div>
      </div>
    ),
  },
]

const alertPreviewCopy: Record<AlertStatus, { description: string; title: string }> = {
  danger: {
    description: "Your card was declined for the Atrib Labs plan.",
    title: "Payment failed",
  },
  success: {
    description: "Your new address in Atrib was saved.",
    title: "Changes saved",
  },
  warning: {
    description: "The 07:40 from Ramses to Banha is running 20 minutes late.",
    title: "Train delayed",
  },
  info: {
    description: "The office is closed on Monday. Support is back on Tuesday.",
    title: "Sham El-Nessim holiday",
  },
  neutral: {
    description: "Leave requests from Malek and Salma need your review.",
    title: "Approval pending",
  },
}

const rtlAlertPreviewCopy: Record<AlertStatus, { description: string; title: string }> = {
  danger: {
    description: "تم رفض بطاقتك لباقة أتريب لابز.",
    title: "فشل الدفع",
  },
  success: {
    description: rtlDescription,
    title: rtlTitle,
  },
  warning: {
    description: "قطار 07:40 من رمسيس إلى بنها متأخر 20 دقيقة.",
    title: "تأخر القطار",
  },
  info: {
    description: "المكتب مغلق يوم الاثنين، ويعود الدعم يوم الثلاثاء.",
    title: "عطلة شم النسيم",
  },
  neutral: {
    description: "طلبات إجازة مالك وسلمى بانتظار مراجعتك.",
    title: "موافقة معلّقة",
  },
}

function AlertPreview({
  actions,
  dir,
  isExpandable,
  status = "neutral",
  ...props
}: React.ComponentProps<typeof Alert>) {
  if (dir === "rtl") {
    const rtlCopy = rtlAlertPreviewCopy[status]
    return (
      <Alert
        {...props}
        actions={
          actions ?? (isExpandable ? rtlAlertPreviewActions : undefined)
        }
        description={isExpandable ? rtlCopy.description : undefined}
        dir={dir}
        isExpandable={isExpandable}
        status={status}
        title={rtlCopy.title}
      />
    )
  }

  const copy = alertPreviewCopy[status]
  return (
    <Alert
      {...props}
      actions={actions ?? (isExpandable ? alertPreviewActions : undefined)}
      description={isExpandable ? copy.description : undefined}
      dir={dir}
      isExpandable={isExpandable}
      status={status}
      title={copy.title}
    />
  )
}

function MatrixLabel({
  children,
  x,
  y,
}: {
  children: React.ReactNode
  x: number
  y: number
}) {
  return (
    <div
      className="absolute text-sm font-semibold text-muted-foreground"
      style={{ left: x, top: y }}
    >
      {children}
    </div>
  )
}
