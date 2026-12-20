# Arabic in Banhaten and shadcn/ui

17 December 2026 · Banhaten 0.14.0 at `ead17dc6` · shadcn CLI 4.24.1, Radix Nova with RTL enabled

**Banhaten saves teams some of the work of building Arabic and English interfaces.** The clearest examples are carousel navigation, reusable Arabic control names, and punctuation in English labels on Arabic screens. Both systems support RTL layout. For an Arabic calendar, shadcn/ui was the stronger choice. For verification codes, Banhaten has a validation bug.

## What we can say publicly

> Banhaten pairs Arabic and Latin typography by default. It handles mixed-language button labels, adapts initials for Arabic names, and includes Arabic navigation labels and slide announcements for selected components.

The clearest demo is a three-city carousel. Start on الرياض in both systems and press **Left**. Banhaten moves to جدّة and writes `2 من 3` to a live region. The shadcn/ui carousel stays on الرياض. Press **Right** to advance it. Both carousels point their next button to the left. A screenshot of the initial layout would miss the difference.

## Seven browser comparisons

| Task | Banhaten | shadcn/ui with RTL enabled | What that means for a team |
| --- | --- | --- | --- |
| Navigate a horizontal carousel | [Carousel](../../registry/components/carousel.tsx) passes the resolved direction to Embla. Left advances in RTL. With `arabicCarouselMessages`, the next button is named الشريحة التالية and the live region reports the position. | With [both documented direction settings](https://ui.shadcn.com/docs/components/radix/carousel#rtl), Right advances. The generated controls still have English names and there is no built-in slide announcement in this component. | Banhaten supplies the keyboard behavior, names and live update together. A shadcn/ui team can change the handler, pass Arabic names and add a live region. |
| Choose 17 December 2026 | Even with a custom Arabic title and previous/next labels, [Calendar](../../registry/components/date-picker.tsx) exposes `Sunday` and `December 17`. The [date helpers](../../registry/components/date-picker-state.ts) specify English. | [Calendar](https://ui.shadcn.com/docs/components/radix/calendar#rtl) with `locale={arSA}` from React DayPicker exposes الأحد and an Arabic full date, including selection state. | shadcn/ui has a direct locale option. Both grids used Gregorian dates. An Arabic month title alone leaves important text untranslated. |
| Enter `١٢٣٤٥٦` | [InputOTP](../../registry/components/input-otp.tsx) preserves all six digits and fires `onComplete`. Every slot fails its default `[0-9]*` pattern and the form is invalid. The first slot name is English even with an Arabic group label. | The default [Input OTP](https://ui.shadcn.com/docs/components/radix/input-otp) preserves the digits, completes and passes native validation. Its single input takes the Arabic name supplied by the app. | Both pass for `123456`. The shadcn/ui default has no digits-only pattern. Neither converted the Arabic-Indic characters to ASCII. A digits-only filter or server can change the outcome. |
| Translate previous and next controls | Passing [`arabicPaginationMessages`](../../registry/components/pagination.tsx) gives the navigation and controls Arabic names, including الصفحة التالية. | Setting [the visible text](https://ui.shadcn.com/docs/components/radix/pagination#rtl) to التالي leaves the accessible name in English. Passing explicit Arabic `aria-label` values on the navigation and links produced the same names as Banhaten. | Banhaten reduces the chance of shipping visible translations with English accessible names. Direction alone leaves English defaults in both. |
| Navigate Arabic tabs | In [Tabs](../../registry/components/tabs.tsx), Left moves from الحساب to الفواتير. | In [Radix Tabs](https://ui.shadcn.com/docs/components/radix/tabs#rtl), Left makes the same move. | Both order tabs right to left and move focus as expected in this case. |
| Show a missing profile photo | [AvatarFallback](../../registry/components/avatar.tsx) takes full names. أحمد جلال becomes أ and Ahmed Galal becomes AG at the tested default size. | [AvatarFallback](https://ui.shadcn.com/docs/components/radix/avatar#usage) displays what the app passes. Supplying أ and AG gives the same result. | Banhaten provides a rule that avoids joining two Arabic initials. A product can choose a different convention with shadcn/ui. |
| Display `Open INV-2048!` in an Arabic screen | [Button](../../registry/components/button.tsx) wraps a plain string in `dir="auto"`. The exclamation mark appeared to the right of the number. | The [button](https://ui.shadcn.com/docs/components/radix/button) inherited RTL and the mark appeared to the left of “Open”. Setting `dir="auto"` matched Banhaten. | Banhaten saves a direction decision for ordinary text labels. This does not cover arbitrary nested markup or every mixed-script sentence. |

## What comes with the installation

- **Layout.** The [shadcn/ui RTL guide](https://ui.shadcn.com/docs/rtl) covers logical spacing, alignment, supported icons and directional animations for compatible styles. Banhaten authors logical styles directly. Components using its [direction hook](../../registry/hooks/use-direction.ts) resolve an explicit override, provider, nearest valid ancestor, then document direction. The [localization guide](../design-system/direction-and-localization.md) explains why a provider is useful during server rendering.
- **Fonts.** A clean [Banhaten initialization](../../src/cli/global-css.js) imports Inter and Noto Sans Arabic at weights 400–700. The [shadcn/ui Vite guide](https://ui.shadcn.com/docs/rtl/vite) documents Arabic font installation as a separate step. Both demos loaded Noto Sans Arabic. The difference is setup effort, and this study did not measure reader preference or legibility.
- **Translation coverage.** The [registry](../../registry/index.json) exports five named Arabic message sets across four stable entries. They are Alert, Carousel, Modal including ConfirmModal, and Pagination. SocialButton adds a deprecated set. This count describes exported message sets only. Many primitives display text supplied by the app.

## What to fix first

1. **Make completion agree with form validity.** Decide which numeral systems the product accepts and whether the server needs ASCII. Apply the same policy to typing, paste, completion, and submission. Localize each slot’s accessible name.
2. **Localize the entire calendar.** Make month titles, weekday headings, date names, navigation and formatting follow one locale. Keep calendar system and digit preferences explicit. Test a Gregorian Arabic calendar separately from any future Hijri support.
3. **Review the Arabic strings in context.** The [modal](../../registry/components/modal.tsx) uses التسمية (“the label”) for the opt-out checkbox. A suitable replacement is لا تعرض هذا مرة أخرى. Both generic actions currently say انقر هنا. The [pagination](../../registry/components/pagination.tsx) summary is a fixed example, so callers must supply changing totals. [Toast](../../registry/components/toast.tsx) selects its default close text from direction, which can give a non-Arabic RTL interface an Arabic label.

## How the comparison was run

Two isolated Vite projects used React 19.2.7, Tailwind CSS 4.3.0 and Embla 8.6.0. Banhaten was installed through the local CLI. The shadcn/ui project used `shadcn@4.24.1 init --template vite --base radix --preset nova --rtl` and generated the components with `add`. The tested shadcn/ui dependencies included React DayPicker 10.0.3 and input-otp 1.5.0. Registry contents can change independently of CLI versions.

Both documents used `lang="ar"`, `dir="rtl"` and their corresponding direction providers. The app supplied the same sample content, explicitly opted into Banhaten's Arabic messages where offered, and used the documented shadcn/ui configuration. Where matching behavior required additional app code, the table identifies it.

Playwright drove Chromium 159.0.8154.60. Checks included keyboard events, selected items, rendered punctuation positions, control names, live-region text, input callback values and native form validity. The findings cover this sample and the installed Radix Nova variant. Screen-reader speech, mobile keyboards, other browser engines, Base UI and React Aria were outside the browser comparison.
