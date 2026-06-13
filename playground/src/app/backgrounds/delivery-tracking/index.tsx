import {
  BellIcon,
  CheckCheckIcon,
  GiftIcon,
  HeadphonesIcon,
  LeafIcon,
  MessageSquareIcon,
  PhoneIcon,
  ReceiptTextIcon,
  ShoppingBagIcon,
} from "lucide-react"

import {
  React,
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  ClockIcon,
  CreditCardIcon,
  MapPinIcon,
  PackageIcon,
  StarIcon,
  TruckIcon,
  cn,
  type BackgroundImplementationProps,
} from "../shared"
import "./styles.css"

type ShipmentItem = {
  imageSrc: string
  price: string
  subtitle: string
  title: string
}

type UpdateItem = {
  active?: boolean
  detail: string
  title: string
}

type NotificationItem = {
  checked: boolean
  detail: string
  title: string
}

type TimelineStep = {
  body: string
  current?: boolean
  done?: boolean
  muted?: boolean
  status?: string
  time: string
  title: string
}

type DeliveryCopy = {
  address: {
    destination: string
    destinationLabel: string
    instructions: string
    instructionsLabel: string
  }
  carbon: {
    detail: string
    title: string
  }
  courier: {
    detail: string
    name: string
  }
  help: {
    action: string
    body: string
    title: string
  }
  items: ShipmentItem[]
  map: {
    distance: string
    eta: string
  }
  notifications: {
    items: NotificationItem[]
    title: string
  }
  payment: {
    detail: string
    paid: string
    title: string
  }
  points: {
    detail: string
    title: string
  }
  ratingQuestion: string
  shipment: {
    count: string
    title: string
  }
  status: {
    arrival: string
    badge: string
    estimatedBy: string
    order: string
    progress: string
    percent: string
    time: string
  }
  timeline: {
    steps: TimelineStep[]
  }
  totals: {
    rows: Array<{ label: string; strong?: boolean; tone?: "success"; value: string }>
    title: string
  }
  updates: {
    items: UpdateItem[]
    title: string
  }
  window: {
    date: string
    label: string
    time: string
  }
}

const ltrCopy: DeliveryCopy = {
  address: {
    destination: "1846 Linden Ave, Apt 5C, Brooklyn, NY 11215",
    destinationLabel: "Delivering to Home",
    instructions: "Leave at the front door. Gate code #4821.",
    instructionsLabel: "Drop-off Instructions",
  },
  carbon: {
    detail: "This shipment's emissions are fully offset.",
    title: "Carbon-neutral Delivery",
  },
  courier: {
    detail: "Your courier - White van",
    name: "Diego Marlow",
  },
  help: {
    action: "Manage delivery",
    body: "Reschedule, change the drop-off spot, or report an issue with this order.",
    title: "Need a Hand?",
  },
  items: [
    {
      price: "$1,245.00",
      subtitle: "Graphite - 1 unit",
      title: "Aeron Lounge Chair",
      imageSrc: "/references/delivery-tracking-aeron-chair.png",
    },
    {
      price: "$329.00",
      subtitle: "Round - 1 unit",
      title: "Walnut Side Table",
      imageSrc: "/references/delivery-tracking-walnut-table.png",
    },
    {
      price: "$78.00",
      subtitle: "Sand - 2 units",
      title: "Linen Throw Pillow",
      imageSrc: "/references/delivery-tracking-linen-pillow.png",
    },
  ],
  map: {
    distance: "2.4 mi away",
    eta: "~14 min",
  },
  notifications: {
    items: [
      {
        checked: true,
        detail: "Texts at each milestone",
        title: "SMS updates",
      },
      {
        checked: true,
        detail: "Order and delivery summary",
        title: "Email receipts",
      },
      {
        checked: false,
        detail: "When the courier is nearby",
        title: "Push alerts",
      },
    ],
    title: "Notifications",
  },
  payment: {
    detail: "Charged $1,795.21",
    paid: "Paid",
    title: "Visa -- 4242",
  },
  points: {
    detail: "Redeem on your next order",
    title: "+180 Points Earned",
  },
  ratingQuestion: "How's your delivery so far?",
  shipment: {
    count: "3 items",
    title: "In this Shipment",
  },
  status: {
    arrival: "Arriving Today",
    badge: "Out For Delivery",
    estimatedBy: "Estimated by",
    order: "ORDER #DG-48127",
    progress: "3 of 4 steps complete",
    percent: "75%",
    time: "5:30 PM",
  },
  timeline: {
    steps: [
      {
        body: "We received your order",
        done: true,
        time: "Mon, Jun 9 - 2:14 PM",
        title: "Order placed",
      },
      {
        body: "Your items left the warehouse",
        done: true,
        time: "Tue, Jun 10 - 9:02 AM",
        title: "Packed",
      },
      {
        body: "Handed to the courier",
        done: true,
        time: "Wed, Jun 11 - 6:40 PM",
        title: "Shipped",
      },
      {
        body: "Arriving today by 5:30 PM",
        current: true,
        status: "In Progress",
        time: "Today - 11:18 AM",
        title: "Out for delivery",
      },
      {
        body: "Dropped at your front door",
        muted: true,
        time: "",
        title: "Delivered",
      },
    ],
  },
  totals: {
    rows: [
      { label: "Subtotal", value: "$1,652.00" },
      { label: "Shipping", tone: "success", value: "Free" },
      { label: "Tax", value: "$143.21" },
      { label: "Total", strong: true, value: "$1,795.21" },
    ],
    title: "Order Total",
  },
  updates: {
    items: [
      {
        active: true,
        detail: "11:18 AM",
        title: "Out for delivery from Brooklyn hub",
      },
      {
        detail: "6:40 PM",
        title: "Departed sorting facility - Maspeth, NY",
      },
      {
        detail: "9:02 AM",
        title: "Package processed at warehouse",
      },
    ],
    title: "Latest Updates",
  },
  window: {
    date: "Today, Friday - June 12",
    label: "DELIVERY WINDOW",
    time: "4:30 - 5:30 PM",
  },
}

const rtlCopy: DeliveryCopy = {
  address: {
    destination: "1846 شارع ليندن، شقة 5C، بروكلين، نيويورك 11215",
    destinationLabel: "التوصيل إلى المنزل",
    instructions: "اتركها عند الباب الأمامي. رمز البوابة #4821.",
    instructionsLabel: "تعليمات التسليم",
  },
  carbon: {
    detail: "تم تعويض انبعاثات هذه الشحنة بالكامل.",
    title: "توصيل محايد الكربون",
  },
  courier: {
    detail: "مندوبك - شاحنة بيضاء",
    name: "دييغو مارلو",
  },
  help: {
    action: "إدارة التوصيل",
    body: "أعد الجدولة أو غيّر موقع التسليم أو أبلغ عن مشكلة في هذا الطلب.",
    title: "هل تحتاج مساعدة؟",
  },
  items: [
    {
      price: "$1,245.00",
      subtitle: "غرافيت - وحدة واحدة",
      title: "كرسي صالة أيرون",
      imageSrc: "/references/delivery-tracking-aeron-chair.png",
    },
    {
      price: "$329.00",
      subtitle: "دائري - وحدة واحدة",
      title: "طاولة جانبية خشب الجوز",
      imageSrc: "/references/delivery-tracking-walnut-table.png",
    },
    {
      price: "$78.00",
      subtitle: "رملي - وحدتان",
      title: "وسادة كتان",
      imageSrc: "/references/delivery-tracking-linen-pillow.png",
    },
  ],
  map: {
    distance: "على بعد 2.4 ميل",
    eta: "~14 دقيقة",
  },
  notifications: {
    items: [
      {
        checked: true,
        detail: "رسائل عند كل مرحلة",
        title: "تحديثات SMS",
      },
      {
        checked: true,
        detail: "ملخص الطلب والتوصيل",
        title: "إيصالات البريد",
      },
      {
        checked: false,
        detail: "عندما يكون المندوب قريباً",
        title: "تنبيهات الدفع",
      },
    ],
    title: "الإشعارات",
  },
  payment: {
    detail: "تم خصم $1,795.21",
    paid: "مدفوع",
    title: "Visa -- 4242",
  },
  points: {
    detail: "استبدلها في طلبك التالي",
    title: "+180 نقطة مكتسبة",
  },
  ratingQuestion: "كيف تجربة التوصيل حتى الآن؟",
  shipment: {
    count: "3 عناصر",
    title: "في هذه الشحنة",
  },
  status: {
    arrival: "يصل اليوم",
    badge: "قيد التوصيل",
    estimatedBy: "المتوقع",
    order: "الطلب #DG-48127",
    progress: "اكتملت 3 من 4 خطوات",
    percent: "75%",
    time: "5:30 م",
  },
  timeline: {
    steps: [
      {
        body: "استلمنا طلبك",
        done: true,
        time: "الإثنين، 9 يونيو - 2:14 م",
        title: "تم إنشاء الطلب",
      },
      {
        body: "غادرت أغراضك المستودع",
        done: true,
        time: "الثلاثاء، 10 يونيو - 9:02 ص",
        title: "تم التغليف",
      },
      {
        body: "تم تسليمها للمندوب",
        done: true,
        time: "الأربعاء، 11 يونيو - 6:40 م",
        title: "تم الشحن",
      },
      {
        body: "تصل اليوم بحلول 5:30 م",
        current: true,
        status: "قيد التنفيذ",
        time: "اليوم - 11:18 ص",
        title: "خرجت للتوصيل",
      },
      {
        body: "تُترك عند بابك الأمامي",
        muted: true,
        time: "",
        title: "تم التسليم",
      },
    ],
  },
  totals: {
    rows: [
      { label: "المجموع الفرعي", value: "$1,652.00" },
      { label: "الشحن", tone: "success", value: "مجاني" },
      { label: "الضريبة", value: "$143.21" },
      { label: "الإجمالي", strong: true, value: "$1,795.21" },
    ],
    title: "إجمالي الطلب",
  },
  updates: {
    items: [
      {
        active: true,
        detail: "11:18 ص",
        title: "خرجت للتوصيل من مركز بروكلين",
      },
      {
        detail: "6:40 م",
        title: "غادرت مركز الفرز - ماسبث، نيويورك",
      },
      {
        detail: "9:02 ص",
        title: "تمت معالجة الطرد في المستودع",
      },
    ],
    title: "آخر التحديثات",
  },
  window: {
    date: "اليوم، الجمعة - 12 يونيو",
    label: "نافذة التسليم",
    time: "4:30 - 5:30 م",
  },
}

export function DeliveryTrackingBackground({
  rtl = false,
}: BackgroundImplementationProps) {
  const copy = rtl ? rtlCopy : ltrCopy

  return (
    <div
      aria-label={rtl ? "خلفية تتبع التوصيل" : "Delivery Tracking Background"}
      className={cn("delivery-tracking-canvas", rtl && "is-rtl")}
      dir={rtl ? "rtl" : "ltr"}
      role="group"
    >
      <section
        className="delivery-layout delivery-gap"
        data-gap="layout/composition pattern"
        data-gap-id="delivery-tracking-dashboard-shell"
      >
        <div className="delivery-column delivery-column--status">
          <StatusCard copy={copy} />
          <MapCard copy={copy} />
          <DeliveryWindowCard copy={copy} />
          <CourierCard copy={copy} />
          <RatingCard copy={copy} />
          <PaymentCard copy={copy} />
          <PointsCard copy={copy} />
        </div>

        <section
          aria-label={copy.totals.title}
          className="delivery-column delivery-column--details delivery-info-stack delivery-gap"
          data-gap="component"
          data-gap-id="shipment-detail-card-stack"
          data-gap-severity="approximation"
        >
          <ShipmentItemsCard copy={copy} />
          <OrderTotalCard copy={copy} />
          <AddressCard copy={copy} />
          <CarbonCard copy={copy} />
          <HelpCard copy={copy} />
        </section>

        <div className="delivery-column delivery-column--timeline">
          <UpdatesCard copy={copy} />
          <NotificationsCard copy={copy} />
          <TimelineCard copy={copy} />
        </div>
      </section>
    </div>
  )
}

export function DeliveryTrackingRtlBackground() {
  return <DeliveryTrackingBackground rtl />
}

function StatusCard({ copy }: { copy: DeliveryCopy }) {
  return (
    <article className="delivery-card delivery-status-card">
      <div className="delivery-status-header">
        <div>
          <p>{copy.status.order}</p>
          <h3>{copy.status.arrival}</h3>
        </div>
        <Badge
          badgeStyle="light"
          className="delivery-status-badge"
          color="danger"
          type="leading-icon"
        >
          <TruckIcon aria-hidden="true" />
          {copy.status.badge}
        </Badge>
      </div>
      <p className="delivery-estimate">
        <ClockIcon aria-hidden="true" />
        <span>{copy.status.estimatedBy}</span>
        <strong>{copy.status.time}</strong>
      </p>
      <div className="delivery-progress" aria-hidden="true">
        <span />
      </div>
      <div className="delivery-progress-meta">
        <span>{copy.status.progress}</span>
        <span>{copy.status.percent}</span>
      </div>
    </article>
  )
}

function MapCard({ copy }: { copy: DeliveryCopy }) {
  return (
    <article
      className="delivery-card delivery-map-card delivery-gap"
      data-gap="image asset"
      data-gap-id="delivery-map-and-route-visual"
      data-gap-severity="approximation"
    >
      <div className="delivery-map-art" aria-hidden="true">
        <span className="delivery-map-river" />
        <span className="delivery-map-park" />
        <span className="delivery-map-pin">
          <MapPinIcon />
        </span>
      </div>
      <footer className="delivery-map-footer">
        <span>
          <TruckIcon aria-hidden="true" />
          {copy.map.distance}
        </span>
        <strong>{copy.map.eta}</strong>
      </footer>
    </article>
  )
}

function DeliveryWindowCard({ copy }: { copy: DeliveryCopy }) {
  return (
    <article className="delivery-card delivery-window-card">
      <p>{copy.window.label}</p>
      <strong>{copy.window.time}</strong>
      <span>{copy.window.date}</span>
    </article>
  )
}

function CourierCard({ copy }: { copy: DeliveryCopy }) {
  return (
    <article className="delivery-card delivery-courier-card">
      <div
        className="delivery-courier-identity delivery-gap"
        data-gap="image asset"
        data-gap-id="delivery-courier-avatar-asset"
        data-gap-severity="approximation"
      >
        <Avatar className="delivery-courier-avatar" size="lg">
          <AvatarFallback className="delivery-courier-fallback" size="lg">
            DM
          </AvatarFallback>
        </Avatar>
        <div>
          <strong>{copy.courier.name}</strong>
          <span>{copy.courier.detail}</span>
        </div>
      </div>
      <div className="delivery-courier-actions">
        <Button aria-label="Message courier" size="icon-sm" type="button" variant="outline">
          <MessageSquareIcon />
        </Button>
        <Button aria-label="Call courier" size="icon-sm" type="button" variant="outline">
          <PhoneIcon />
        </Button>
      </div>
    </article>
  )
}

function RatingCard({ copy }: { copy: DeliveryCopy }) {
  return (
    <article
      className="delivery-card delivery-rating-card delivery-gap"
      data-gap="component"
      data-gap-id="delivery-rating-control"
    >
      <p>{copy.ratingQuestion}</p>
      <div className="delivery-stars" aria-label="4 out of 5 stars">
        {[0, 1, 2, 3, 4].map((index) => (
          <StarIcon
            aria-hidden="true"
            className={cn(index < 4 && "is-filled")}
            key={index}
          />
        ))}
      </div>
    </article>
  )
}

function PaymentCard({ copy }: { copy: DeliveryCopy }) {
  return (
    <article className="delivery-card delivery-payment-card">
      <span className="delivery-payment-icon" aria-hidden="true">
        <CreditCardIcon />
      </span>
      <div>
        <strong>{copy.payment.title}</strong>
        <span>{copy.payment.detail}</span>
      </div>
      <Badge badgeStyle="light" color="green" type="dot">
        {copy.payment.paid}
      </Badge>
    </article>
  )
}

function PointsCard({ copy }: { copy: DeliveryCopy }) {
  return (
    <article className="delivery-card delivery-points-card">
      <span className="delivery-points-icon" aria-hidden="true">
        <GiftIcon />
      </span>
      <div>
        <strong>{copy.points.title}</strong>
        <span>{copy.points.detail}</span>
      </div>
    </article>
  )
}

function ShipmentItemsCard({ copy }: { copy: DeliveryCopy }) {
  return (
    <article className="delivery-card delivery-items-card">
      <header className="delivery-card-header">
        <h3>{copy.shipment.title}</h3>
        <span>{copy.shipment.count}</span>
      </header>
      <div className="delivery-items-list">
        {copy.items.map((item) => (
          <div className="delivery-item-row" key={item.title}>
            <img alt="" className="delivery-item-thumb" src={item.imageSrc} />
            <div>
              <strong>{item.title}</strong>
              <span>{item.subtitle}</span>
            </div>
            <b>{item.price}</b>
          </div>
        ))}
      </div>
    </article>
  )
}

function OrderTotalCard({ copy }: { copy: DeliveryCopy }) {
  return (
    <article className="delivery-card delivery-total-card">
      <header className="delivery-section-heading">
        <ReceiptTextIcon aria-hidden="true" />
        <h3>{copy.totals.title}</h3>
      </header>
      <div className="delivery-total-list">
        {copy.totals.rows.map((row) => (
          <div className={cn("delivery-total-row", row.strong && "is-strong")} key={row.label}>
            <span>{row.label}</span>
            <strong className={cn(row.tone === "success" && "is-success")}>
              {row.value}
            </strong>
          </div>
        ))}
      </div>
    </article>
  )
}

function AddressCard({ copy }: { copy: DeliveryCopy }) {
  return (
    <article className="delivery-card delivery-address-card">
      <InfoRow
        detail={copy.address.destination}
        icon={<MapPinIcon />}
        title={copy.address.destinationLabel}
      />
      <InfoRow
        detail={copy.address.instructions}
        icon={<ReceiptTextIcon />}
        title={copy.address.instructionsLabel}
      />
    </article>
  )
}

function CarbonCard({ copy }: { copy: DeliveryCopy }) {
  return (
    <article className="delivery-card delivery-carbon-card">
      <span className="delivery-carbon-icon" aria-hidden="true">
        <LeafIcon />
      </span>
      <div>
        <strong>{copy.carbon.title}</strong>
        <span>{copy.carbon.detail}</span>
      </div>
    </article>
  )
}

function HelpCard({ copy }: { copy: DeliveryCopy }) {
  return (
    <article className="delivery-card delivery-help-card">
      <header className="delivery-section-heading">
        <HeadphonesIcon aria-hidden="true" />
        <h3>{copy.help.title}</h3>
      </header>
      <p>{copy.help.body}</p>
      <Button className="delivery-manage-button" size="sm" type="button" variant="outline">
        {copy.help.action}
      </Button>
    </article>
  )
}

function UpdatesCard({ copy }: { copy: DeliveryCopy }) {
  return (
    <article className="delivery-card delivery-updates-card">
      <h3>{copy.updates.title}</h3>
      <div className="delivery-update-list">
        {copy.updates.items.map((item) => (
          <div className={cn("delivery-update-row", item.active && "is-active")} key={item.title}>
            <span aria-hidden="true" />
            <div>
              <strong>{item.title}</strong>
              <time>{item.detail}</time>
            </div>
          </div>
        ))}
      </div>
    </article>
  )
}

function NotificationsCard({ copy }: { copy: DeliveryCopy }) {
  return (
    <article
      className="delivery-card delivery-notifications-card delivery-gap"
      data-gap="component"
      data-gap-id="notification-toggle-stack"
      data-gap-severity="approximation"
    >
      <header className="delivery-section-heading">
        <BellIcon aria-hidden="true" />
        <h3>{copy.notifications.title}</h3>
      </header>
      <div className="delivery-notification-list">
        {copy.notifications.items.map((item) => (
          <div className="delivery-notification-row" key={item.title}>
            <div>
              <strong>{item.title}</strong>
              <span>{item.detail}</span>
            </div>
            <span
              aria-checked={item.checked}
              className="delivery-switch"
              role="switch"
            >
              <span />
            </span>
          </div>
        ))}
      </div>
    </article>
  )
}

function TimelineCard({ copy }: { copy: DeliveryCopy }) {
  return (
    <article
      className="delivery-card delivery-timeline-card delivery-gap"
      data-gap="component"
      data-gap-id="consumer-delivery-timeline"
    >
      <div className="delivery-timeline">
        {copy.timeline.steps.map((step, index) => (
          <TimelineStepRow index={index} key={step.title} step={step} />
        ))}
      </div>
    </article>
  )
}

function TimelineStepRow({ index, step }: { index: number; step: TimelineStep }) {
  const Icon =
    index === 0
      ? ShoppingBagIcon
      : index === 1 || index === 2
        ? PackageIcon
        : index === 3
          ? TruckIcon
          : CheckCheckIcon

  return (
    <div
      className={cn(
        "delivery-timeline-step",
        step.done && "is-done",
        step.current && "is-current",
        step.muted && "is-muted"
      )}
    >
      <span className="delivery-timeline-node" aria-hidden="true">
        <Icon />
      </span>
      <div className="delivery-timeline-body">
        <div className="delivery-timeline-title-row">
          <strong>{step.title}</strong>
          {step.status ? (
            <Badge badgeStyle="light" color="danger" type="dot">
              {step.status}
            </Badge>
          ) : null}
        </div>
        <p>{step.body}</p>
        {step.time ? <time>{step.time}</time> : null}
      </div>
    </div>
  )
}

function InfoRow({
  detail,
  icon,
  title,
}: {
  detail: string
  icon: React.ReactNode
  title: string
}) {
  return (
    <div className="delivery-info-row">
      <span aria-hidden="true">{icon}</span>
      <div>
        <strong>{title}</strong>
        <p>{detail}</p>
      </div>
    </div>
  )
}
