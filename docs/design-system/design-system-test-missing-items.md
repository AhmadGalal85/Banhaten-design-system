# Design System Test Missing Items

Last updated: 2026-06-12

This inventory is generated from the current background design-system tests. It mirrors the playground Missing mode and includes both red true-missing marks and purple approximation marks.

Item source: `playground/src/app/backgrounds/registry.ts` (`backgroundTests[].gaps`).

Total background tests: 23
Total marked items: 130
True missing items: 58
Approximation marks: 72

## How To Read This

- **Date logged** is the date this documentation snapshot was generated.
- **Mark** is `Red` for a true missing reusable item and `Purple` for a close local composition, token, icon, or image approximation.
- **Reference source** is the uploaded/supplied reference image used for that background test.
- **Item source** is the gap list in `playground/src/app/backgrounds/registry.ts`.
- **Alternative / closest look** records the nearest Banhaten primitive, component, token, or placeholder available today.

## Accounting Workspace Setup Background

Reference source: `playground/public/references/accounting-workspace-setup-background.jpg`
Item source: `playground/src/app/backgrounds/registry.ts` (`backgroundTests[accounting-workspace-setup].gaps`)
Date logged: 2026-06-07

| Date logged | Mark | Type | Item | Alternative / closest look |
| --- | --- | --- | --- | --- |
| 2026-06-07 | Red | layout/composition pattern | onboarding workspace shell | Closest look: a local app shell using raised surfaces, border/radius/shadow tokens, and background gradients until an onboarding shell pattern exists. |
| 2026-06-07 | Purple | component | step progress indicator | Closest look: Steps or ButtonGroup-style primitives with tokenized pill bars. |
| 2026-06-07 | Purple | layout/composition pattern | setup form step card | Closest look: actual Banhaten Input, Select, Textarea, RadioCard, and Button primitives inside a local raised form layout. |
| 2026-06-07 | Purple | layout/composition pattern | inferred cropped continuation | Closest look: infer the cropped lower setup fields with Banhaten Select, RadioCard, and Button primitives. |

## Plan Review Cost Background

Reference source: `playground/public/references/plan-review-cost-background.jpg`
Item source: `playground/src/app/backgrounds/registry.ts` (`backgroundTests[plan-review-cost].gaps`)
Date logged: 2026-06-07

| Date logged | Mark | Type | Item | Alternative / closest look |
| --- | --- | --- | --- | --- |
| 2026-06-07 | Purple | layout/composition pattern | assistant plan notice | Closest look: Avatar fallback, local bubble shape, and Banhaten spacing/color tokens. |
| 2026-06-07 | Purple | component | plan analysis summary card | Closest look: raised surface, icon slots, typography, divider, and tokenized pricing row composed locally. |
| 2026-06-07 | Purple | component | plan review primary action | Closest look: Button primitive with local sizing to match the oversized reference CTA. |
| 2026-06-07 | Purple | component | included plan footer link | Closest look: text and link typography using Banhaten content/link colors and underline treatment. |

## Debt Payoff Background

Reference source: `playground/public/references/debt-payoff-background.svg`
Item source: `playground/src/app/backgrounds/registry.ts` (`backgroundTests[debt-payoff].gaps`)
Date logged: 2026-06-12

| Date logged | Mark | Type | Item | Alternative / closest look |
| --- | --- | --- | --- | --- |
| 2026-06-12 | Red | layout/composition pattern | finance workspace shell | Closest look: local planning workspace shell using Banhaten surfaces, border, radius, shadow, sidebar, toolbar, Table, Button, Input, Badge, and Progress primitives. |
| 2026-06-12 | Red | component | planning sidebar navigation | Closest look: grouped Menu-style rows with Input search, Badge counts, icon slots, selected state, and Button actions until an app-sidebar component exists. |
| 2026-06-12 | Purple | component | debt table and pagination | Closest look: Banhaten Table, Input, Badge, typography, spacing, border, and compact Pagination-like controls composed locally. |
| 2026-06-12 | Purple | component | strategy comparison controls | Closest look: RadioCard or ButtonGroup-style choice rows, Toggle, Button, Badge, and tokenized summary cards composed locally. |
| 2026-06-12 | Purple | icon asset | finance brand and navigation glyphs | Closest look: Lucide or CSS placeholders inside tokenized icon wrappers until exact finance/product assets are supplied. |

## Billing Preferences Background

Reference source: `playground/public/references/billing-preferences-background.jpg`
Item source: `playground/src/app/backgrounds/registry.ts` (`backgroundTests[billing-preferences].gaps`)
Date logged: 2026-06-07

| Date logged | Mark | Type | Item | Alternative / closest look |
| --- | --- | --- | --- | --- |
| 2026-06-07 | Red | layout/composition pattern | desktop preferences window shell | Closest look: local app-shell composition using Banhaten surfaces, border, radius, shadow, sidebar, toolbar, Input, Badge, and Button primitives. |
| 2026-06-07 | Red | component | workspace sidebar navigation | Closest look: grouped Menu-style rows with Input search, Badge counts, icon slots, and Button actions until an app-sidebar component exists. |
| 2026-06-07 | Purple | token | browser chrome density and elevation | Closest look: use border-subtle, raised/default backgrounds, largest radius tokens, and shadow-component-default with local chrome spacing. |
| 2026-06-07 | Purple | component | settings tabs composition | Closest look: Tabs-like row composed from typography, divider, brand underline, and spacing tokens. |
| 2026-06-07 | Purple | component | billing plan card | Closest look: raised card surface with heading/body typography, subtle border, radius, and spacing tokens. |
| 2026-06-07 | Purple | component | usage meter composition | Closest look: local progress track/value using brand background, full radius, and existing typography tokens. |
| 2026-06-07 | Purple | component | invoice history table | Closest look: Table/list markup with tokenized header, row dividers, sort glyph, and right-aligned amount cell. |
| 2026-06-07 | Purple | icon asset | Dovetail and integration glyphs | Closest look: Lucide or CSS placeholders inside neutral tokenized icon tiles until final brand assets are supplied. |

## AI Growth Marketing Background

Reference source: `playground/public/references/ai-growth-marketing-background.jpg`
Item source: `playground/src/app/backgrounds/registry.ts` (`backgroundTests[ai-growth-marketing].gaps`)
Date logged: 2026-06-07

| Date logged | Mark | Type | Item | Alternative / closest look |
| --- | --- | --- | --- | --- |
| 2026-06-07 | Purple | image asset | scenic meadow backdrop | Closest look: a tokenized CSS scenic approximation until a final raster background asset exists. |
| 2026-06-07 | Red | layout/composition pattern | floating report dashboard scene | Closest look: a local absolute-positioned app shell using Banhaten dark surfaces, borders, spacing, radius, and shadow tokens. |
| 2026-06-07 | Red | component | report sidebar navigation | Closest look: Menu, Badge, Avatar, Button, typography, and icon wrappers composed into a sidebar until an app-sidebar component exists. |
| 2026-06-07 | Red | component | AI report dashboard cards | Closest look: tokenized surfaces plus local chart/table compositions until dashboard cards and chart components are first-class. |
| 2026-06-07 | Purple | icon asset | AI provider and company marks | Closest look: Lucide or CSS placeholders inside tokenized icon wrappers until the exact brand/provider assets are added. |
| 2026-06-07 | Purple | token | near-black overlay and chart glow | Closest look: existing dark theme surfaces, subtle borders, brand/sky accents, and component shadow tokens. |

## Benefits Enrollment Background

Reference source: `playground/public/references/benefits-enrollment-background.jpg`
Item source: `playground/src/app/backgrounds/registry.ts` (`backgroundTests[benefits-enrollment].gaps`)
Date logged: 2026-06-07

| Date logged | Mark | Type | Item | Alternative / closest look |
| --- | --- | --- | --- | --- |
| 2026-06-07 | Red | layout/composition pattern | angled benefits screen shell | Closest look: local rotated stage using Banhaten background, border, radius, and shadow tokens. |
| 2026-06-07 | Red | component | enrollment progress header | Closest look: Steps-style composition with tokenized markers, connector lines, and label typography. |
| 2026-06-07 | Red | component | personal details review card | Closest look: raised surface, header row, Button action, and nested definition-list panel composed with Banhaten tokens. |
| 2026-06-12 | Purple | component | definition-list review rows | Closest look: Banhaten Attribute rows inside a tokenized review card surface. |

## Membership Goals Background

Reference source: `playground/public/references/membership-goals-background.svg`
Item source: `playground/src/app/backgrounds/registry.ts` (`backgroundTests[membership-goals].gaps`)
Date logged: 2026-06-07

| Date logged | Mark | Type | Item | Alternative / closest look |
| --- | --- | --- | --- | --- |
| 2026-06-07 | Purple | layout/composition pattern | profile membership side rail | Closest look: Avatar, Badge, Button, definition-list rows, and tokenized layout surfaces composed into a side rail. |
| 2026-06-07 | Purple | component | quick action grid | Closest look: Button primitives in a stable tokenized grid. |
| 2026-06-07 | Purple | component | segmented section tabs | Closest look: Tabs or ButtonGroup-like segmented navigation using selected-state surface and shadow tokens. |
| 2026-06-07 | Purple | component | metric token multiselect | Closest look: Tag/Badge-style chips inside a tokenized input shell with an icon accessory. |
| 2026-06-07 | Purple | component | metric target card | Closest look: raised/subtle card surface with Button icon actions, metric chip, local range area, and paired Input-like fields. |
| 2026-06-09 | Purple | component | dual-handle target range | Resolved with reusable Banhaten Slider range mode using tokenized neutral track, thumbs, and focus state. |

## Nutrition Scheduling Background

Reference source: `playground/public/references/nutrition-scheduling-background.jpg`
Item source: `playground/src/app/backgrounds/registry.ts` (`backgroundTests[nutrition-scheduling].gaps`)
Date logged: 2026-06-07

| Date logged | Mark | Type | Item | Alternative / closest look |
| --- | --- | --- | --- | --- |
| 2026-06-07 | Red | layout/composition pattern | appointment booking flow | Closest look: staged app surface composed from Calendar-like buttons, Avatar, Badge, Button, and payment-field primitives. |
| 2026-06-12 | Purple | component | date-picker calendar | Closest look: Banhaten Date Picker or Calendar with local booking-flow context. |
| 2026-06-07 | Red | component | secure payment field | Closest look: Input-style grouped fields plus Badge/text brand placeholders until a secure payment input component exists. |
| 2026-06-07 | Purple | component | nutritionist profile and slot picker | Closest look: Avatar, Badge, Button, icon chips, and slot buttons composed locally with Banhaten spacing and typography. |
| 2026-06-07 | Purple | layout/composition pattern | appointment hold and summary cards | Closest look: raised/subtle surfaces with Badge, Button, Calendar/Clock icons, and compact metadata rows. |

## CRM Intelligence Background

Reference source: `playground/public/references/crm-intelligence-background.jpg`
Item source: `playground/src/app/backgrounds/registry.ts` (`backgroundTests[crm-intelligence].gaps`)
Date logged: 2026-06-07

| Date logged | Mark | Type | Item | Alternative / closest look |
| --- | --- | --- | --- | --- |
| 2026-06-07 | Red | layout/composition pattern | background shell | Closest look: layout primitives with background, border, radius, and shadow tokens; no reusable background shell yet. |
| 2026-06-07 | Red | layout/composition pattern | deal card | Closest look: card-like surface composed from Avatar, Badge, Button, typography, and spacing tokens. |
| 2026-06-07 | Red | component | icon tile | Closest look: icon-only Button or a small Badge/Icon wrapper using radius, border, and background tokens. |
| 2026-06-07 | Purple | icon asset | brand logo mark | Closest look: Lucide/CSS placeholder in a tokenized icon tile until the brand asset exists. |
| 2026-06-07 | Red | component | media upload | Closest look: FileUpload expanded component, or Input/Button composition with dashed border tokens. |
| 2026-06-07 | Red | component | segmented control | Closest look: Tabs segment variant or ButtonGroup with selected state. |
| 2026-06-12 | Purple | component | switch | Closest look: Banhaten Toggle or ToggleField with local sizing around the reference layout. |
| 2026-06-07 | Purple | image asset | meeting thumbnails | Closest look: Avatar/Image placeholders plus Badge or Tag for service/status marks. |
| 2026-06-07 | Red | layout/composition pattern | checklist panel | Closest look: Checkbox or CheckboxCard rows inside a tokenized surface. |

## Model Overview Background

Reference source: `playground/public/references/model-overview-background.jpg`
Item source: `playground/src/app/backgrounds/registry.ts` (`backgroundTests[model-overview].gaps`)
Date logged: 2026-06-07

| Date logged | Mark | Type | Item | Alternative / closest look |
| --- | --- | --- | --- | --- |
| 2026-06-07 | Red | layout/composition pattern | modal-over-background scene | Closest look: centered raised surface with local overlay/backdrop CSS, radius, and shadow tokens. |
| 2026-06-07 | Red | component | model overview detail panel | Closest look: PageHeader, Badge, Button, Table/list rows, and tokenized surface. |
| 2026-06-07 | Purple | icon asset | Mistral logo | Closest look: token-colored icon tile or CSS mark until the exact provider asset is added. |
| 2026-06-07 | Purple | image asset | blurred hero and provider list | Closest look: background image slot or Avatar/icon placeholders inside a muted surface. |
| 2026-06-07 | Purple | token | backdrop blur and modal elevation | Closest look: shadow-component-default plus local backdrop blur; needs a named elevation token. |

## MCP Settings Background

Reference source: `playground/public/references/mcp-settings-background.svg`
Item source: `playground/src/app/backgrounds/registry.ts` (`backgroundTests[mcp-settings].gaps`)
Date logged: 2026-06-07

| Date logged | Mark | Type | Item | Alternative / closest look |
| --- | --- | --- | --- | --- |
| 2026-06-07 | Red | layout/composition pattern | settings-page shell | Closest look: app shell composed from Menu, Input, Button, Avatar, and surface tokens. |
| 2026-06-07 | Red | component | connect-tool picker | Closest look: RadioCard or CheckboxCard variant with icon, label, and selected state. |
| 2026-06-07 | Red | component | numbered setup steps | Closest look: Steps component plus code/card surface composition. |
| 2026-06-07 | Purple | icon asset | tool and navigation icons | Closest look: Lucide icons inside tokenized icon wrappers. |
| 2026-06-07 | Purple | image asset | account avatar badge | Closest look: Avatar with nested Badge or icon overlay. |
| 2026-06-07 | Purple | token | reference shell border softness | Closest look: border-subtle, large radius, and component shadow. |

## Inference Providers Background

Reference source: `playground/public/references/inference-providers-background.jpg`
Item source: `playground/src/app/backgrounds/registry.ts` (`backgroundTests[inference-providers].gaps`)
Date logged: 2026-06-07

| Date logged | Mark | Type | Item | Alternative / closest look |
| --- | --- | --- | --- | --- |
| 2026-06-07 | Red | layout/composition pattern | inference settings workspace shell | Closest look: app-shell composition using raised surfaces, subtle borders, large radius, side rail, tabs, and typography tokens. |
| 2026-06-07 | Red | component | expandable provider configuration table | Closest look: local table grid with Badge, Input, status-dot, and typography primitives until expanded rows are supported by Table. |
| 2026-06-12 | Purple | component | switch control | Closest look: Banhaten Toggle or ToggleField inside the provider table rows. |
| 2026-06-07 | Purple | layout/composition pattern | top navigation and side rail | Closest look: composed breadcrumb, tabs, avatar, icon buttons, and side rail using current Banhaten primitives. |
| 2026-06-07 | Purple | icon asset | provider brand marks | Closest look: Lucide or CSS placeholders inside tokenized icon slots until exact provider marks are supplied. |
| 2026-06-07 | Purple | component | status dots and settings fields | Closest look: Badge, Input, small dot indicators, and text rows composed with existing spacing and color tokens. |

## Profile Menu Background

Reference source: `playground/public/references/profile-menu-background.jpg`
Item source: `playground/src/app/backgrounds/registry.ts` (`backgroundTests[profile-menu].gaps`)
Date logged: 2026-06-07

| Date logged | Mark | Type | Item | Alternative / closest look |
| --- | --- | --- | --- | --- |
| 2026-06-07 | Red | layout/composition pattern | oversized profile menu scene | Closest look: Menu inside a raised surface, with duplicated shells kept local to the background. |
| 2026-06-07 | Purple | token | large radius and reflection elevation | Closest look: largest radius tokens plus shadow-component-default; needs a larger elevation token. |
| 2026-06-07 | Red | component | account header row | Closest look: Avatar, typography, and Badge inside a MenuLabel/header surface. |
| 2026-06-07 | Red | component | jumbo menu item with accessories | Closest look: MenuItem with Avatar, Badge, and action slots; needs an oversized variant. |
| 2026-06-07 | Purple | icon asset | reference icon family | Closest look: Lucide icons in MenuItemIcon slots. |
| 2026-06-07 | Purple | image asset | avatar and hand cursor | Closest look: Avatar fallback plus Pointer icon placeholder. |

## Investor Profile Background

Reference source: `playground/public/references/investor-profile-background.jpg`
Item source: `playground/src/app/backgrounds/registry.ts` (`backgroundTests[investor-profile].gaps`)
Date logged: 2026-06-07

| Date logged | Mark | Type | Item | Alternative / closest look |
| --- | --- | --- | --- | --- |
| 2026-06-07 | Red | layout/composition pattern | investor profile scene | Closest look: raised card-like surface using Avatar, Button, Badge, and typography tokens. |
| 2026-06-07 | Purple | token | large card radius and soft elevation | Closest look: largest radius tokens and shadow-component-default. |
| 2026-06-07 | Red | component | profile summary card | Closest look: definition list inside a raised/subtle surface with Badge or icon wrappers. |
| 2026-06-07 | Purple | image asset | avatar artwork | Closest look: Avatar fallback with token colors. |
| 2026-06-07 | Purple | icon asset | verification and brand marks | Closest look: Badge/Icon wrappers or Lucide placeholders. |

## Compose Email Background

Reference source: `playground/public/references/compose-email-background.jpg`
Item source: `playground/src/app/backgrounds/registry.ts` (`backgroundTests[email-compose].gaps`)
Date logged: 2026-06-07

| Date logged | Mark | Type | Item | Alternative / closest look |
| --- | --- | --- | --- | --- |
| 2026-06-07 | Red | layout/composition pattern | compose modal shell | Closest look: raised modal surface with Input, Textarea, and Button primitives. |
| 2026-06-07 | Red | component | person chip | Closest look: Tag or Badge composed with Avatar and status icon. |
| 2026-06-07 | Purple | image asset | contact avatars | Closest look: Avatar fallback until final images are provided. |
| 2026-06-07 | Purple | icon asset | verified badge and model mark | Closest look: Badge/Icon wrapper with Lucide or CSS mark. |
| 2026-06-07 | Red | component | inline template variable | Closest look: Tag or Badge styled as an inline chip. |
| 2026-06-07 | Purple | token | large composer radius/elevation | Closest look: radius-3xl/6xl and shadow-component-default. |
| 2026-06-07 | Red | component | split send button | Closest look: ButtonGroup or adjacent Button plus icon Button. |

## Investment Savings Background

Reference source: `playground/public/references/investment-savings-background.png`
Item source: `playground/src/app/backgrounds/registry.ts` (`backgroundTests[investment-savings].gaps`)
Date logged: 2026-06-07

| Date logged | Mark | Type | Item | Alternative / closest look |
| --- | --- | --- | --- | --- |
| 2026-06-07 | Purple | layout/composition pattern | purple investment calculator card | Closest look: a local surface composition using Badge, typography, divider, spacing, radius, and active brand tokens. |
| 2026-06-09 | Purple | component | purple amount range selector | Resolved with reusable Banhaten Slider pill variant using the brand tone, grip thumb, and tick marks. |

## Transaction Details Background

Reference source: `playground/public/references/transaction-details-background.jpg`
Item source: `playground/src/app/backgrounds/registry.ts` (`backgroundTests[transaction-details].gaps`)
Date logged: 2026-06-07

| Date logged | Mark | Type | Item | Alternative / closest look |
| --- | --- | --- | --- | --- |
| 2026-06-07 | Red | component | transaction detail sheet | Closest look: a raised surface composed from Button, Badge, Avatar, typography, spacing, radius, and shadow tokens until a reusable transaction-detail component exists. |
| 2026-06-07 | Purple | layout/composition pattern | purple composed detail pieces | Closest look: existing primitives and local tokenized wrappers. Purple marks identify pieces that are acceptable compositions, not red missing components. |

## Refund Simulation Background

Reference source: `playground/public/references/refund-simulation-background.jpg`
Item source: `playground/src/app/backgrounds/registry.ts` (`backgroundTests[refund-simulation].gaps`)
Date logged: 2026-06-07

| Date logged | Mark | Type | Item | Alternative / closest look |
| --- | --- | --- | --- | --- |
| 2026-06-07 | Purple | token | warm canvas and large elevation | Closest look: grouped background, large radius, and shadow-component-default. |
| 2026-06-07 | Red | layout/composition pattern | simulation conversation shell | Closest look: raised surface with Avatar rows, typography, and spacing tokens. |
| 2026-06-07 | Red | component | refund progress timeline | Closest look: Timeline or Steps with success icons and connector rail. |
| 2026-06-07 | Red | component | customer and agent message rows | Closest look: Avatar and text stack rows inside a conversation surface. |
| 2026-06-07 | Purple | icon asset | customer identity glyph | Closest look: Avatar fallback with User icon. |
| 2026-06-07 | Purple | image asset | agent blue mosaic avatar | Closest look: Avatar fallback with tokenized CSS pattern. |

## Dashboard Filter Background

Reference source: `playground/public/references/dashboard-filter-background.jpg`
Item source: `playground/src/app/backgrounds/registry.ts` (`backgroundTests[dashboard-filter].gaps`)
Date logged: 2026-06-07

| Date logged | Mark | Type | Item | Alternative / closest look |
| --- | --- | --- | --- | --- |
| 2026-06-07 | Red | layout/composition pattern | desktop window shell | Closest look: tokenized app shell using sidebar, toolbar, table, Button, Input, and Menu. |
| 2026-06-07 | Purple | token | macOS chrome treatment | Closest look: tokenized top bar with neutral badges/dots. |
| 2026-06-07 | Purple | image asset | workspace logo and user photo | Closest look: Avatar and logo placeholders in icon wrappers. |
| 2026-06-07 | Purple | icon asset | sidebar and filter glyphs | Closest look: Lucide icons in MenuItemIcon or Button slots. |
| 2026-06-07 | Red | component | app sidebar navigation | Closest look: Menu, Input, and Badge composition; needs an app-sidebar primitive. |
| 2026-06-07 | Red | component | anchored filter popover | Closest look: Menu or Slideout surface with Button and Badge footer actions. |

## School Assignments Background

Reference source: `playground/public/references/school-assignments-background.jpg`
Item source: `playground/src/app/backgrounds/registry.ts` (`backgroundTests[school-assignments].gaps`)
Date logged: 2026-06-07

| Date logged | Mark | Type | Item | Alternative / closest look |
| --- | --- | --- | --- | --- |
| 2026-06-07 | Red | layout/composition pattern | school app workspace shell | Closest look: dark app shell using Menu, Input, Button, Avatar, and Table. |
| 2026-06-07 | Purple | token | warm dark backdrop and oversized shadow | Closest look: dark theme background tokens plus component shadow. |
| 2026-06-07 | Red | component | class switcher and student roster | Closest look: Select/Menu, Input, and Avatar list composition. |
| 2026-06-07 | Red | component | assignments table | Closest look: Table component with Badge and Button/Icon cells. |
| 2026-06-07 | Purple | icon asset | school, subject, and assignment glyphs | Closest look: Lucide icons in Badge, Menu, or icon wrappers. |
| 2026-06-07 | Purple | image asset | teacher avatar | Closest look: Avatar fallback until the portrait asset exists. |

## Audit Log Background

Reference source: `playground/public/references/audit-log-background.jpg`
Item source: `playground/src/app/backgrounds/registry.ts` (`backgroundTests[audit-log].gaps`)
Date logged: 2026-06-07

| Date logged | Mark | Type | Item | Alternative / closest look |
| --- | --- | --- | --- | --- |
| 2026-06-07 | Red | layout/composition pattern | audit browser workspace shell | Closest look: app shell composed from tokenized chrome, sidebar, table area, backdrop, and modal surfaces. |
| 2026-06-07 | Red | component | audit sidebar navigation | Closest look: Menu-style rows grouped with section labels, icon slots, and selected state. |
| 2026-06-07 | Red | component | audit activity table | Closest look: Table/list rows composed with Checkbox, Badge, Avatar, Input, Button, and Pagination-like controls. |
| 2026-06-07 | Red | component | log details modal | Closest look: raised surface using Button, Badge, Avatar, typography, dividers, and local definition-table rows. |
| 2026-06-07 | Purple | icon asset | audit chrome and sidebar glyphs | Closest look: Lucide icons and CSS browser marks in tokenized icon wrappers. |
| 2026-06-07 | Purple | image asset | audit author avatars | Closest look: Avatar fallback until production portrait assets are supplied. |
| 2026-06-07 | Purple | token | audit blur and elevation | Closest look: background, border, radius, opacity, and component-shadow tokens plus local backdrop blur. |

## Order Shipment Timeline Background

Reference source: `playground/public/references/order-shipment-timeline-background.jpg`
Item source: `playground/src/app/backgrounds/registry.ts` (`backgroundTests[order-shipment-timeline].gaps`)
Date logged: 2026-06-07

| Date logged | Mark | Type | Item | Alternative / closest look |
| --- | --- | --- | --- | --- |
| 2026-06-07 | Red | layout/composition pattern | cropped order workspace shell | Closest look: app shell composed from Table, Badge, Button, Textarea, and Timeline. |
| 2026-06-07 | Red | component | collapsible order panels | Closest look: Accordion with Table and Badge content. |
| 2026-06-07 | Red | component | shipment selector cards | Closest look: RadioCard or ButtonGroup selected cards. |
| 2026-06-07 | Red | component | note composer | Closest look: Textarea plus icon Button composition. |
| 2026-06-07 | Red | layout/composition pattern | vertical shipment timeline | Closest look: Timeline component with custom order-fulfillment rows. |
| 2026-06-07 | Purple | icon asset | carrier mark | Closest look: icon/logo placeholder in Badge or icon wrapper. |
| 2026-06-07 | Purple | image asset | document preview | Closest look: FileUpload or attachment tile placeholder. |
| 2026-06-07 | Purple | token | soft viewport fade | Closest look: local gradient overlay using background tokens. |

## Data Source Browser Background

Reference source: `playground/public/references/data-source-browser-background.jpg`
Item source: `playground/src/app/backgrounds/registry.ts` (`backgroundTests[data-source-browser].gaps`)
Date logged: 2026-06-07

| Date logged | Mark | Type | Item | Alternative / closest look |
| --- | --- | --- | --- | --- |
| 2026-06-07 | Red | layout/composition pattern | desktop browser and app-shell scene | Closest look: app shell with toolbar/sidebar surfaces and background tokens. |
| 2026-06-07 | Red | component | sidebar navigation with pinned list | Closest look: Menu, Input, and Badge rows; needs sidebar navigation. |
| 2026-06-07 | Red | component | tab strip and recent menu | Closest look: Tabs plus Menu composition. |
| 2026-06-07 | Purple | icon asset | Programa and vendor glyphs | Closest look: Lucide/CSS icons in tokenized wrappers. |
| 2026-06-07 | Purple | image asset | Snowflake logo | Closest look: icon tile placeholder until the vendor logo asset exists. |
| 2026-06-07 | Purple | token | browser chrome radius and elevation | Closest look: large radius plus shadow-component-default. |
| 2026-06-07 | Red | component | dataset list panel | Closest look: Checkbox rows inside a Table/list surface. |
