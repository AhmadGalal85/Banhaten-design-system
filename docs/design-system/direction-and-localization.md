# Direction and Localization

Banhaten is Arabic and English-first, but text direction and language are separate contracts. Components resolve direction from an explicit `dir`, `DirectionProvider`, the nearest valid `[dir]` ancestor, or the document root—in that order. Direction changes layout, icon mirroring, and keyboard geometry; it never selects translated UI or accessibility copy.

Use a request-known direction provider for server rendering so the server markup, hydration snapshot, and first paint agree:

```tsx
import { DirectionProvider } from "@/hooks/use-direction"
import {
  arabicPaginationMessages,
  Pagination,
} from "@/components/ui/pagination"

<DirectionProvider dir="rtl">
  <Pagination page={2} pageSize={10} totalItems={97} messages={arabicPaginationMessages} />
</DirectionProvider>
```

`DirectionProvider dir="rtl"` works equally well with English, Arabic, Hebrew, Persian, or Urdu. Choose a component's `messages` catalog from the product locale, or pass its direct label props. The exported Arabic catalogs are conveniences, not RTL defaults.

Without an explicit prop or provider, server output uses a stable LTR snapshot. After hydration, one shared subscription per document synchronizes consumers with the nearest nested boundary or document root. This avoids hydration mismatches and per-component document observers. For an RTL first paint, provide the request-known direction during SSR.

Use logical CSS properties (`start`, `end`, `margin-inline`, `padding-inline`) and `dir="auto"` for user-authored copy. Test mixed-language content, punctuation, numbers, icon mirroring, arrow-key behavior, focus order, portal content, and screen-reader names in every supported direction and locale combination.

## Arabic controls

Set `lang="ar"` on the Arabic document or section. Import each message set from the same module as its component and pass it through `messages`. Supply product copy such as field labels, button text and toast content in the app.

| Component | Arabic messages |
| --- | --- |
| Alert | `arabicAlertMessages` |
| Autocomplete | `arabicAutocompleteMessages` |
| Carousel | `arabicCarouselMessages` |
| InputOTP | `arabicInputOTPMessages` |
| Modal and ConfirmModal | `arabicModalMessages` and `arabicConfirmModalMessages` |
| Pagination | `arabicPaginationMessages` |
| Toaster | `arabicToastMessages` |

For [date pickers and calendars](components/date-picker.md), set `locale="ar-EG"` for Arabic dates or `locale="ar-EG-u-nu-latn"` for Arabic dates with Western digits. The grid uses the Gregorian calendar and starts on Sunday.

[InputOTP](components/input-otp.md) preserves digits as typed or pasted. If your verification service needs ASCII, convert `١٢٣` and `۱۲۳` to `123` before sending the code.
