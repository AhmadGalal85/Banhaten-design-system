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
  return <Alert title="Scheduled maintenance is complete" />
}`

const overviewCode = `<div className="grid gap-4">
  <Alert status="danger" title="Payment failed" />
  <Alert status="success" title="Changes saved" />
  <Alert
    actions={[
      { label: "Review details", onClick: openAlertDetails },
      { label: "Dismiss", onClick: dismissAlert },
    ]}
    description="Update it before the next billing attempt."
    isExpandable
    status="warning"
    title="Payment method expires soon"
  />
  <Alert
    actions={[
      { label: "عرض التفاصيل", onClick: openAlertDetails },
      { label: "متابعة", onClick: continueFlow },
    ]}
    description="يمكنك مراجعة التفاصيل أو المتابعة من لوحة التحكم."
    dir="rtl"
    isExpandable
    status="info"
    title="تم حفظ التغييرات"
  />
</div>`

const statusesCode = `<div className="grid gap-4">
  <Alert status="danger" title="Payment failed" />
  <Alert status="success" title="Changes saved" />
  <Alert status="warning" title="Payment method expires soon" />
  <Alert status="info" title="A new report is available" />
  <Alert status="neutral" title="Scheduled maintenance is complete" />
</div>`

const descriptionOnlyCode = `<Alert
  status="info"
  isExpandable
  title="Existing jobs keep their workflow"
  description="Updating a pipeline creates a new version."
/>

<Alert
  status="info"
  isExpandable
  descriptionColor="default"
  title="Existing jobs keep their workflow"
  description="Updating a pipeline creates a new version."
/>`

const layoutsCode = `<div className="grid gap-4">
  <Alert status="info" title="A new report is available" />
  <Alert
    actions={[
      { label: "View report", onClick: openReport },
      { label: "Dismiss", onClick: dismissAlert },
    ]}
    description="View the report from your dashboard."
    isExpandable
    status="info"
    title="A new report is available"
  />
  <Alert
    actions={[
      { label: "View details", onClick: openReport },
      { label: "Dismiss", onClick: dismissAlert },
    ]}
    description="Review the maintenance details."
    isExpandable
    status="neutral"
    title="A scheduled platform maintenance update requires your immediate attention before continuing"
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
    description="Your renewal needs a valid payment method before the next billing date."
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
      { label: "متابعة", onClick: continueFlow },
    ]}
    description="يمكنك مراجعة التفاصيل أو المتابعة من لوحة التحكم."
    dir="rtl"
    isExpandable
    status="success"
    title="تم حفظ التغييرات"
  />
  <Alert dir="rtl" status="danger" title="فشلت عملية الدفع" />
  <Alert
    actions={[{ label: "تحديث الدفع", onClick: openBilling }]}
    description="يلزم تحديث طريقة الدفع قبل موعد التجديد القادم."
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
  { label: "متابعة", onClick: continueFlow },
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
const rtlDescription =
  "يمكنك مراجعة التفاصيل أو المتابعة من لوحة التحكم."

function noop() {}

const alertPreviewActions = [
  { label: "View details", onClick: noop },
  { label: "Dismiss", onClick: noop },
]

const rtlAlertPreviewActions = [
  { label: "عرض التفاصيل", onClick: noop },
  { label: "متابعة", onClick: noop },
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
          <Alert data-audit-alert title="Scheduled maintenance is complete" />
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
        render: () => <Alert status="danger" title="Alert title" />,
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
          data-alert-spacing-case="multiline-title"
          description="Review the maintenance details."
          isExpandable
          status="neutral"
          title="A scheduled platform maintenance update requires your immediate attention before continuing"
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
          description="Updating a pipeline creates a new version. Existing jobs retain their saved stages and history."
          isExpandable
          showCloseButton={false}
          status="info"
          title="Existing jobs keep their workflow"
        />
        <Alert
          description="Updating a pipeline creates a new version. Existing jobs retain their saved stages and history."
          descriptionColor="default"
          isExpandable
          showCloseButton={false}
          status="info"
          title="Existing jobs keep their workflow"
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
          description="Your renewal needs a valid payment method before the next billing date."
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
        <Alert data-audit-alert dir="rtl" status="danger" title="فشلت عملية الدفع" />
        <Alert
          data-audit-alert
          actions={[{ label: "تحديث الدفع", onClick: noop }]}
          description="يلزم تحديث طريقة الدفع قبل موعد التجديد القادم."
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
    description: "Review the payment details and try again.",
    title: "Payment failed",
  },
  success: {
    description: "Your latest account changes are now active.",
    title: "Changes saved",
  },
  warning: {
    description: "Update it before the next billing attempt.",
    title: "Payment method expires soon",
  },
  info: {
    description: "View the report from your dashboard.",
    title: "A new report is available",
  },
  neutral: {
    description: "No action is required.",
    title: "Scheduled maintenance is complete",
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
    return (
      <Alert
        {...props}
        actions={
          actions ?? (isExpandable ? rtlAlertPreviewActions : undefined)
        }
        description={isExpandable ? rtlDescription : undefined}
        dir={dir}
        isExpandable={isExpandable}
        status={status}
        title={rtlTitle}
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
