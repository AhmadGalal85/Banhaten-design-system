import { StarIcon } from "lucide-react"

import {
  Avatar,
  AvatarFallback,
  Badge,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  CreditCardIcon,
  FilterIcon,
  React,
  cn,
} from "../shared"
import "./styles.css"

type NutritionSchedulingBackgroundProps = {
  rtl?: boolean
}

const calendarRows = [
  [28, 29, 30, 31, 1, 2, 3],
  [4, 5, 6, 7, 8, 9, 10],
  [11, 12, 13, 14, 15, 16, 17],
  [18, 19, 20, 21, 22, 23, 24],
  [25, 26, 27, 28, 29, 1, 2],
]

const specialties = [
  ["Prenatal/postnatal nutrition", "تغذية الحمل وما بعد الولادة"],
  ["Fertility", "الخصوبة"],
  ["Chronic fatigue/Low energy levels", "الإرهاق المزمن/انخفاض الطاقة"],
]

export function NutritionSchedulingBackground({
  rtl = false,
}: NutritionSchedulingBackgroundProps) {
  const weekdays = rtl
    ? ["أحد", "اثن", "ثلا", "أرب", "خمي", "جمع", "سبت"]
    : ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]

  return (
    <div
      aria-label={
        rtl ? "خلفية جدولة اختصاصي التغذية" : "Nutrition Scheduling Background"
      }
      className="nutrition-canvas"
      data-rtl={rtl ? "true" : "false"}
      dir={rtl ? "rtl" : "ltr"}
      role="group"
    >
      <section
        className="nutrition-top-panel nutrition-gap nutrition-gap--missing"
        data-gap="layout/composition pattern"
        data-gap-id="appointment-booking-flow"
      >
        <CalendarCard rtl={rtl} weekdays={weekdays} />
        <ProviderPanel rtl={rtl} />
        <SlotPanel rtl={rtl} />
      </section>

      <section
        className="nutrition-selected-card nutrition-gap nutrition-gap--composed"
        data-gap="layout/composition pattern"
        data-gap-id="appointment-hold-and-summary-cards"
      >
        <ProviderIdentity rtl={rtl} />
        <span className="nutrition-fit-note">
          <StarIcon aria-hidden="true" />
          {rtl ? "مناسبة جداً لك!" : "Great fit for you!"}
        </span>
        <div className="nutrition-hold-card">
          <span>{rtl ? "الوقت المحدد في" : "Selected time on"}</span>
          <strong>
            <CalendarIcon aria-hidden="true" />
            {rtl ? "الخميس، 2 فبراير" : "Thursday, February 2nd"}
          </strong>
          <strong>
            <ClockIcon aria-hidden="true" />
            {rtl ? "11:30 ص - 12:30 م EST" : "11:30 - 12:30 PM EST"}
          </strong>
          <footer>
            <Badge badgeStyle="light" color="golden">
              {rtl ? "نحتفظ بموعدك لمدة: 14:48" : "Holding your appointment for: 14:48"}
            </Badge>
            <button className="nutrition-calendar-button" type="button">
              <span aria-hidden="true"></span>
              <span aria-hidden="true">G</span>
              <span aria-hidden="true">O</span>
              {rtl ? "إضافة إلى التقويم" : "Add to Calendar"}
            </button>
          </footer>
        </div>
      </section>

      <section
        className="nutrition-checkout-card nutrition-gap nutrition-gap--composed"
        data-gap="layout/composition pattern"
        data-gap-id="appointment-hold-and-summary-cards"
      >
        <ProviderSummary rtl={rtl} />
        <div className="nutrition-risk-row">
          <Badge badgeStyle="light" color="green" type="leading-icon">
            <CheckIcon aria-hidden="true" />
            {rtl ? "بدون مخاطرة" : "Risk-free"}
          </Badge>
          <span>{rtl ? "95% من الأعضاء مغطون بالكامل!" : "95% members fully covered!"}</span>
        </div>
        <label
          className="nutrition-payment-field nutrition-gap nutrition-gap--missing"
          data-gap="component"
          data-gap-id="secure-payment-field"
        >
          <CreditCardIcon aria-hidden="true" />
          <span>{rtl ? "رقم البطاقة" : "Card Number"}</span>
          <small dir="ltr">MM/YY</small>
          <small dir="ltr">CVC</small>
        </label>
        <footer className="nutrition-payment-brands">
          <span>{rtl ? "مؤمن بواسطة" : "Secured by"} <strong>stripe</strong></span>
          <span className="nutrition-card-brand">VISA</span>
          <span className="nutrition-card-brand">AMEX</span>
          <span className="nutrition-card-brand">DISCOVER</span>
          <span className="nutrition-card-brand">MC</span>
        </footer>
      </section>
    </div>
  )
}

function CalendarCard({
  rtl,
  weekdays,
}: {
  rtl: boolean
  weekdays: string[]
}) {
  return (
    <article
      className="nutrition-calendar-card nutrition-gap nutrition-gap--missing"
      data-gap="component"
      data-gap-id="date-picker-calendar"
    >
      <header>
        <ChevronLeftIcon aria-hidden="true" />
        <h3>{rtl ? "فبراير" : "February"}</h3>
        <ChevronRightIcon aria-hidden="true" />
      </header>
      <div className="nutrition-weekdays">
        {weekdays.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <div className="nutrition-date-grid">
        {calendarRows.flatMap((row, rowIndex) =>
          row.map((day, columnIndex) => {
            const isSelected = rowIndex === 0 && columnIndex === 5
            const isMuted =
              (rowIndex === 0 && columnIndex < 4) ||
              (rowIndex === 4 && columnIndex > 4)

            return (
              <span
                className={cn(isSelected && "is-selected", isMuted && "is-muted")}
                key={`${rowIndex}-${columnIndex}-${day}`}
              >
                {day}
              </span>
            )
          })
        )}
      </div>
      <footer>
        <span>i</span>
        {rtl ? "تم ضبط منطقتك الزمنية على التوقيت الشرقي" : "Your time zone is set to Eastern Time"}
      </footer>
    </article>
  )
}

function ProviderPanel({ rtl }: { rtl: boolean }) {
  return (
    <article
      className="nutrition-provider-panel nutrition-gap nutrition-gap--composed"
      data-gap="component"
      data-gap-id="nutritionist-profile-and-slots"
    >
      <Badge badgeStyle="light" color="golden">
        {rtl ? "اختصاصيا تغذية متاحان" : "2 available nutritionists"}
      </Badge>
      <div className="nutrition-provider-header">
        <ProviderAvatar />
        <div>
          <h3>{rtl ? "جين دو" : "Jane Doe"}</h3>
          <p>RDN, LDN</p>
        </div>
        <button type="button">{rtl ? "عرض السيرة" : "Show Bio"}</button>
      </div>
      <div className="nutrition-specialties">
        <span>{rtl ? "التخصصات" : "Specialties"}</span>
        <strong>
          <StarIcon aria-hidden="true" />
          {rtl ? "مناسبة جداً لك!" : "Great fit for you!"}
        </strong>
        <div>
          {specialties.map(([label, rtlLabel]) => (
            <Badge badgeStyle="light" color="green" key={label} type="leading-icon">
              <CheckIcon aria-hidden="true" />
              {rtl ? rtlLabel : label}
            </Badge>
          ))}
        </div>
        <a href="#background-nutrition-scheduling">{rtl ? "اثنان آخران" : "+2 more"}</a>
      </div>
    </article>
  )
}

function SlotPanel({ rtl }: { rtl: boolean }) {
  return (
    <aside
      className="nutrition-slot-panel nutrition-gap nutrition-gap--composed"
      data-gap="component"
      data-gap-id="nutritionist-profile-and-slots"
    >
      <button className="nutrition-filter-button" type="button">
        <FilterIcon aria-hidden="true" />
        {rtl ? "الخصوبة" : "Fertility"}
        <ChevronDownIcon aria-hidden="true" />
      </button>
      <span>{rtl ? "الأوقات المتاحة" : "Available slots"}</span>
      <button type="button">{rtl ? "9:00 ص" : "9:00 AM"}</button>
      <button type="button">{rtl ? "11:30 ص" : "11:30 AM"}</button>
      <a href="#background-nutrition-scheduling">{rtl ? "عرض المزيد" : "See more"}</a>
    </aside>
  )
}

function ProviderSummary({ rtl }: { rtl: boolean }) {
  return (
    <div className="nutrition-provider-summary">
      <ProviderAvatar />
      <div>
        <h3>{rtl ? "جين دو" : "Jane Doe"}</h3>
        <p>RDN, LDN</p>
      </div>
      <span>
        <StarIcon aria-hidden="true" />
        {rtl ? "مناسبة جداً لك!" : "Great fit for you!"}
      </span>
      <strong>
        <CalendarIcon aria-hidden="true" />
        {rtl ? "الخميس، 2 فبراير" : "Thursday, February 2nd"}
      </strong>
      <strong>
        <ClockIcon aria-hidden="true" />
        {rtl ? "11:30 ص - 12:30 م EST" : "11:30 - 12:30 PM EST"}
      </strong>
    </div>
  )
}

function ProviderIdentity({ rtl }: { rtl: boolean }) {
  return (
    <div className="nutrition-provider-identity">
      <ProviderAvatar />
      <div>
        <h3>{rtl ? "جين دو" : "Jane Doe"}</h3>
        <p>RDN, LDN</p>
      </div>
    </div>
  )
}

function ProviderAvatar() {
  return (
    <span className="nutrition-provider-avatar">
      <Avatar size="lg">
        <AvatarFallback className="nutrition-provider-avatar__fallback" size="lg">
          JD
        </AvatarFallback>
      </Avatar>
    </span>
  )
}
