import { RadioCard } from "@/components/ui/radio-card"
import { Select } from "@/components/ui/select"

import {
  Button,
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  HomeIcon,
  Input,
  React,
  SparklesIcon,
  Textarea,
  UsersIcon,
  cn,
  type BackgroundImplementationProps,
} from "../shared"
import "./styles.css"

const accountingCopy = {
  ltr: {
    brand: "AccountingOS",
    step: "STEP 1 OF 5",
    title: "Workspace setup",
    subtitle: "Configure your entity structure and financial defaults.",
    companyLabel: "Company Legal Name",
    companyValue: "CNTXT Company LTD",
    entityLabel: "Entity Structure",
    singleTitle: "Single Entity",
    singleDescription: "Manage books for a single company or legal entity.",
    multiTitle: "Multi-Entity",
    multiDescription: "Consolidated reporting across multiple subsidiaries.",
    currencyLabel: "Base Currency",
    currencyValue: "USD -US Dollar",
    fiscalLabel: "Fiscal Year Start",
    fiscalValue: "01/01/2025",
    taxLabel: "Tax ID",
    taxValue: "XX-XXXXXX",
    bookDateLabel: "Opening Balance Date",
    bookDateValue: "01/01/2025",
    addressLabel: "Business Address",
    addressValue:
      "12, Hazza' Bin Zayed The First street, Marina Square, Al Reem Island, Abu Dhabi, United Arab Emirates.",
    countryLabel: "Tax Registration Country",
    countryValue: "United Arab Emirates",
    timezoneLabel: "Reporting Time Zone",
    timezoneValue: "GST (UTC +04:00)",
    templateLabel: "Chart of Accounts Template",
    templateValue: "SaaS & professional services",
    methodLabel: "Accounting Method",
    accrualTitle: "Accrual",
    cashTitle: "Cash",
    save: "Save draft",
    back: "Back",
    continue: "Continue to accounts",
  },
  rtl: {
    brand: "AccountingOS",
    step: "الخطوة 1 من 5",
    title: "إعداد مساحة العمل",
    subtitle: "اضبط هيكل الكيان والإعدادات المالية الافتراضية.",
    companyLabel: "الاسم القانوني للشركة",
    companyValue: "شركة CNTXT المحدودة",
    entityLabel: "هيكل الكيان",
    singleTitle: "كيان واحد",
    singleDescription: "إدارة الدفاتر لشركة واحدة أو كيان قانوني واحد.",
    multiTitle: "كيانات متعددة",
    multiDescription: "تقارير موحدة عبر عدة شركات تابعة.",
    currencyLabel: "العملة الأساسية",
    currencyValue: "دولار أمريكي - USD",
    fiscalLabel: "بداية السنة المالية",
    fiscalValue: "01/01/2025",
    taxLabel: "الرقم الضريبي",
    taxValue: "XX-XXXXXX",
    bookDateLabel: "تاريخ الأرصدة الافتتاحية",
    bookDateValue: "01/01/2025",
    addressLabel: "عنوان العمل",
    addressValue:
      "12، شارع هزاع بن زايد الأول، مارينا سكوير، جزيرة الريم، أبوظبي، الإمارات العربية المتحدة.",
    countryLabel: "دولة التسجيل الضريبي",
    countryValue: "الإمارات العربية المتحدة",
    timezoneLabel: "منطقة التقارير الزمنية",
    timezoneValue: "GST (UTC +04:00)",
    templateLabel: "قالب دليل الحسابات",
    templateValue: "الخدمات المهنية والبرمجيات",
    methodLabel: "طريقة المحاسبة",
    accrualTitle: "الاستحقاق",
    cashTitle: "النقدي",
    save: "حفظ مسودة",
    back: "رجوع",
    continue: "المتابعة إلى الحسابات",
  },
} as const

type AccountingDirection = keyof typeof accountingCopy

type AccountingOption = {
  description?: string
  icon?: React.ElementType
  selected?: boolean
  title: string
}

type AccountingFieldProps = {
  label: string
  required?: boolean
  rtl: boolean
  value: string
}

type AccountingTextFieldProps = AccountingFieldProps & {
  icon?: React.ReactNode
}

export function AccountingWorkspaceSetupBackground({
  rtl = false,
}: BackgroundImplementationProps) {
  return <AccountingWorkspaceSetupScene direction={rtl ? "rtl" : "ltr"} />
}

export function AccountingWorkspaceSetupBackgroundRtl() {
  return <AccountingWorkspaceSetupScene direction="rtl" />
}

function AccountingWorkspaceSetupScene({
  direction,
}: {
  direction: AccountingDirection
}) {
  const copy = accountingCopy[direction]
  const isRtl = direction === "rtl"
  const NextIcon = isRtl ? ChevronLeftIcon : ChevronRightIcon
  const PreviousIcon = isRtl ? ChevronRightIcon : ChevronLeftIcon
  const entityOptions: AccountingOption[] = [
    {
      description: copy.singleDescription,
      icon: HomeIcon,
      selected: true,
      title: copy.singleTitle,
    },
    {
      description: copy.multiDescription,
      icon: UsersIcon,
      title: copy.multiTitle,
    },
  ]
  const methodOptions: AccountingOption[] = [
    {
      selected: true,
      title: copy.accrualTitle,
    },
    {
      title: copy.cashTitle,
    },
  ]

  return (
    <div
      aria-label="AccountingOS workspace setup"
      className="accounting-setup-canvas"
      dir={direction}
      role="group"
    >
      <section
        className="accounting-shell accounting-marker accounting-marker--missing"
        data-gap="layout/composition pattern"
        data-gap-id="setup-onboarding-shell"
      >
        <header className="accounting-topbar">
          <div className="accounting-brand">
            <span className="accounting-brand__mark" aria-hidden="true">
              <SparklesIcon />
            </span>
            <span>{copy.brand}</span>
          </div>

          <div
            className="accounting-progress accounting-marker accounting-marker--approx"
            data-gap="approximation"
            data-gap-id="setup-progress-indicator"
          >
            <span>{copy.step}</span>
            <div aria-hidden="true" className="accounting-progress__bars">
              {Array.from({ length: 5 }).map((_, index) => (
                <span data-active={index === 0 ? "true" : "false"} key={index} />
              ))}
            </div>
          </div>
        </header>

        <main className="accounting-workspace">
          <div className="accounting-workspace__content">
            <div className="accounting-workspace__intro">
              <h3>{copy.title}</h3>
              <p>{copy.subtitle}</p>
            </div>

            <section
              className="accounting-form-card accounting-marker accounting-marker--approx"
              data-gap="approximation"
              data-gap-id="setup-form-step-card"
            >
              <AccountingTextField
                label={copy.companyLabel}
                required
                rtl={isRtl}
                value={copy.companyValue}
              />

              <div className="accounting-field-block">
                <AccountingLabel required>{copy.entityLabel}</AccountingLabel>
                <div className="accounting-radio-grid">
                  {entityOptions.map((option) => (
                    <AccountingRadioCard
                      direction={direction}
                      key={option.title}
                      {...option}
                    />
                  ))}
                </div>
              </div>

              <div className="accounting-field-grid">
                <AccountingSelectField
                  label={copy.currencyLabel}
                  required
                  rtl={isRtl}
                  value={copy.currencyValue}
                />
                <AccountingTextField
                  icon={<CalendarIcon />}
                  label={copy.fiscalLabel}
                  required
                  rtl={isRtl}
                  value={copy.fiscalValue}
                />
                <AccountingTextField
                  label={copy.taxLabel}
                  required
                  rtl={isRtl}
                  value={copy.taxValue}
                />
                <AccountingTextField
                  icon={<CalendarIcon />}
                  label={copy.bookDateLabel}
                  required
                  rtl={isRtl}
                  value={copy.bookDateValue}
                />
              </div>

              <Textarea
                className="accounting-field"
                hasHelperIcon={false}
                hasHelperText={false}
                hasInformationIcon={false}
                isOptional={false}
                isRequired
                label={copy.addressLabel}
                readOnly
                rows={3}
                rtl={isRtl}
                rtlLabel={copy.addressLabel}
                state="filled"
                value={copy.addressValue}
              />

              <section
                className="accounting-continuation accounting-marker accounting-marker--inferred"
                data-gap="inferred continuation"
                data-gap-id="setup-cropped-continuation"
              >
                <div className="accounting-field-grid">
                  <AccountingSelectField
                    label={copy.countryLabel}
                    required
                    rtl={isRtl}
                    value={copy.countryValue}
                  />
                  <AccountingSelectField
                    label={copy.timezoneLabel}
                    required
                    rtl={isRtl}
                    value={copy.timezoneValue}
                  />
                </div>

                <AccountingSelectField
                  label={copy.templateLabel}
                  required
                  rtl={isRtl}
                  value={copy.templateValue}
                />

                <div className="accounting-field-block">
                  <AccountingLabel required>{copy.methodLabel}</AccountingLabel>
                  <div className="accounting-radio-grid accounting-radio-grid--compact">
                    {methodOptions.map((option) => (
                      <AccountingRadioCard
                        compact
                        direction={direction}
                        key={option.title}
                        {...option}
                      />
                    ))}
                  </div>
                </div>

                <footer className="accounting-action-footer">
                  <Button size="lg" variant="outline">
                    <PreviousIcon data-icon="inline-start" />
                    {copy.back}
                  </Button>
                  <div>
                    <Button size="lg" variant="ghost">
                      {copy.save}
                    </Button>
                    <Button size="lg">
                      {copy.continue}
                      <NextIcon data-icon="inline-end" />
                    </Button>
                  </div>
                </footer>
              </section>
            </section>
          </div>
        </main>
      </section>
    </div>
  )
}

function AccountingTextField({
  icon,
  label,
  required,
  rtl,
  value,
}: AccountingTextFieldProps) {
  return (
    <Input
      className="accounting-field"
      hasHelperText={false}
      hasInformationIcon={Boolean(icon)}
      isRequired={required}
      label={label}
      readOnly
      rtl={rtl}
      rtlLabel={label}
      state="filled"
      trailingIcon={icon}
      value={value}
    />
  )
}

function AccountingSelectField({
  label,
  required,
  rtl,
  value,
}: AccountingFieldProps) {
  return (
    <Select
      className="accounting-field"
      hasHelperText={false}
      hasInformationIcon={false}
      hasLeadingIcon={false}
      hasTrailingIcon={false}
      isRequired={required}
      label={label}
      rtl={rtl}
      rtlLabel={label}
      rtlValue={value}
      state="filled"
      value={value}
    />
  )
}

function AccountingLabel({
  children,
  required = false,
}: {
  children: React.ReactNode
  required?: boolean
}) {
  return (
    <span className="accounting-label">
      <span>{children}</span>
      {required ? <span aria-hidden="true">*</span> : null}
    </span>
  )
}

function AccountingRadioCard({
  compact = false,
  description,
  direction,
  icon: Icon,
  selected = false,
  title,
}: AccountingOption & {
  compact?: boolean
  direction: AccountingDirection
}) {
  return (
    <RadioCard
      checked={selected}
      className={cn("accounting-radio-card", compact && "is-compact")}
      description={description}
      direction={direction}
      icon={Icon ? <Icon /> : undefined}
      inputProps={{ readOnly: true }}
      label={title}
      showDescription={Boolean(description)}
      type={compact ? "radio-label" : "with-icon"}
    />
  )
}
