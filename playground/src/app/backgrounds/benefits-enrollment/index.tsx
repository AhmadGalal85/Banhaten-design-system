import {
  Button,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  React,
  cn,
} from "../shared"
import "./styles.css"

type BenefitsEnrollmentBackgroundProps = {
  rtl?: boolean
}

type EnrollmentStep = {
  label: string
  number?: number
  state: "complete" | "active" | "todo"
}

type DetailRow = {
  label: string
  value: string
  valueDirection?: "auto" | "ltr" | "rtl"
}

const ltrSteps: EnrollmentStep[] = [
  { label: "Get Started", state: "complete" },
  { label: "Account", number: 1, state: "active" },
  { label: "Verification", number: 2, state: "todo" },
  { label: "Matching", number: 3, state: "todo" },
  { label: "Documents", number: 4, state: "todo" },
  { label: "Review", number: 5, state: "todo" },
]

const rtlSteps: EnrollmentStep[] = [
  { label: "البدء", state: "complete" },
  { label: "الحساب", number: 1, state: "active" },
  { label: "التحقق", number: 2, state: "todo" },
  { label: "المطابقة", number: 3, state: "todo" },
  { label: "المستندات", number: 4, state: "todo" },
  { label: "المراجعة", number: 5, state: "todo" },
]

const ltrDetails: DetailRow[] = [
  { label: "Full Name", value: "Alex Morgan" },
  { label: "Date of Birth", value: "March 14, 1990" },
  { label: "Nationality", value: "American" },
  { label: "Employee ID", value: "47 803 254 879", valueDirection: "ltr" },
  { label: "Address", value: "1 Hacker Way, Menlo Park, CA 94025" },
  { label: "Email", value: "alex.morgan@example.com", valueDirection: "ltr" },
]

const rtlDetails: DetailRow[] = [
  { label: "الاسم الكامل", value: "أليكس مورغان" },
  { label: "تاريخ الميلاد", value: "14 مارس 1990" },
  { label: "الجنسية", value: "أمريكي" },
  { label: "رقم الموظف", value: "47 803 254 879", valueDirection: "ltr" },
  { label: "العنوان", value: "1 Hacker Way, Menlo Park, CA 94025", valueDirection: "ltr" },
  { label: "البريد الإلكتروني", value: "alex.morgan@example.com", valueDirection: "ltr" },
]

export function BenefitsEnrollmentBackground({
  rtl = false,
}: BenefitsEnrollmentBackgroundProps) {
  const steps = rtl ? rtlSteps : ltrSteps
  const details = rtl ? rtlDetails : ltrDetails
  const BackIcon = rtl ? ChevronRightIcon : ChevronLeftIcon
  const copy = {
    back: rtl ? "رجوع" : "Back",
    cardTitle: rtl ? "التفاصيل الشخصية" : "Personal Details",
    edit: rtl ? "تعديل" : "Edit",
    heading: rtl ? "المعلومات الشخصية" : "Personal Information",
    save: rtl ? "حفظ وخروج" : "Save & Exit",
    subtitle: rtl
      ? "تأكد من تفاصيلك لبدء التسجيل في المزايا."
      : "Confirm your details to begin benefits enrollment.",
    topStep: rtl ? "المعلومات الشخصية" : "Personal Info",
  }

  return (
    <div
      aria-label={
        rtl ? "خلفية تسجيل المزايا" : "Benefits Enrollment Background"
      }
      className="benefits-canvas"
      data-rtl={rtl ? "true" : "false"}
      dir={rtl ? "rtl" : "ltr"}
      role="group"
    >
      <div
        className="benefits-device benefits-gap benefits-gap--composed"
        data-gap="layout/composition pattern"
        data-gap-id="angled-benefits-screen-shell"
      >
        <div className="benefits-device__bezel">
          <div className="benefits-screen">
            <header className="benefits-topbar">
              <div className="benefits-topbar__start">
                <Button
                  aria-label={copy.back}
                  className="benefits-back-button"
                  size="sm"
                  type="button"
                  variant="secondary"
                >
                  <BackIcon aria-hidden="true" data-icon="inline-start" />
                  {copy.back}
                </Button>
                <div className="benefits-top-step">
                  <span>1</span>
                  <strong>{copy.topStep}</strong>
                </div>
              </div>

              <EnrollmentProgress steps={steps} />

              <Button
                className="benefits-save-button"
                size="sm"
                type="button"
                variant="secondary"
              >
                {copy.save}
              </Button>
            </header>

            <main className="benefits-workspace">
              <section className="benefits-content" aria-label={copy.heading}>
                <div className="benefits-intro">
                  <h3>{copy.heading}</h3>
                  <p>{copy.subtitle}</p>
                </div>

                <section
                  className="benefits-review-card benefits-gap benefits-gap--composed"
                  data-gap="component"
                  data-gap-id="personal-details-review-card"
                >
                  <header className="benefits-review-card__header">
                    <h4>{copy.cardTitle}</h4>
                    <button className="benefits-edit-button" type="button">
                      {copy.edit}
                    </button>
                  </header>

                  <dl
                    className="benefits-detail-list benefits-gap benefits-gap--composed"
                    data-gap="component"
                    data-gap-id="definition-list-review-rows"
                  >
                    {details.map((row) => (
                      <div className="benefits-detail-row" key={row.label}>
                        <dt>{row.label}</dt>
                        <dd dir={row.valueDirection || "auto"}>{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              </section>
            </main>
          </div>
        </div>
      </div>
    </div>
  )
}

export function BenefitsEnrollmentRtlBackground() {
  return <BenefitsEnrollmentBackground rtl />
}

function EnrollmentProgress({ steps }: { steps: EnrollmentStep[] }) {
  return (
    <ol
      aria-label="Enrollment progress"
      className="benefits-progress benefits-gap benefits-gap--composed"
      data-gap="component"
      data-gap-id="enrollment-progress-header"
    >
      {steps.map((step, index) => (
        <li
          className={cn("benefits-progress__step", `is-${step.state}`)}
          data-state={step.state}
          key={`${step.label}-${index}`}
        >
          <span className="benefits-progress__marker">
            {step.state === "complete" ? (
              <CheckIcon aria-hidden="true" />
            ) : (
              step.number
            )}
          </span>
          <span className="benefits-progress__label">{step.label}</span>
          {index < steps.length - 1 ? (
            <span className="benefits-progress__connector" aria-hidden="true" />
          ) : null}
        </li>
      ))}
    </ol>
  )
}
