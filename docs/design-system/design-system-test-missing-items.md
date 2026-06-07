# Design System Test Missing Items

Last updated: 2026-06-07

This inventory is generated from the current background design-system tests. Each row is a red-marked fallback in the playground inspection UI.

Item source: `playground/src/app/backgrounds.tsx` (`backgroundTests[].gaps`).

Total background tests: 13
Total missing items: 84

## How To Read This

- **Date logged** is the date this documentation snapshot was generated.
- **Reference source** is the uploaded/supplied reference image used for that background test.
- **Item source** is the gap list in `playground/src/app/backgrounds.tsx`.
- **Alternative / closest look** records the nearest Banhaten primitive, component, token, or placeholder available today.

## AI Growth Marketing Background

Reference source: `playground/public/references/ai-growth-marketing-background.jpg`
Item source: `playground/src/app/backgrounds.tsx` (`backgroundTests[ai-growth-marketing].gaps`)
Date logged: 2026-06-07

| Date logged | Type | Missing item | Alternative / closest look |
| --- | --- | --- | --- |
| 2026-06-07 | image asset | scenic meadow backdrop | Closest look: a tokenized CSS scenic approximation until a final raster background asset exists. |
| 2026-06-07 | layout/composition pattern | floating report dashboard scene | Closest look: a local absolute-positioned app shell using Banhaten dark surfaces, borders, spacing, radius, and shadow tokens. |
| 2026-06-07 | component | report sidebar navigation | Closest look: Menu, Badge, Avatar, Button, typography, and icon wrappers composed into a sidebar until an app-sidebar component exists. |
| 2026-06-07 | component | AI report dashboard cards | Closest look: tokenized surfaces plus local chart/table compositions until dashboard cards and chart components are first-class. |
| 2026-06-07 | icon asset | AI provider and company marks | Closest look: Lucide or CSS placeholders inside tokenized icon wrappers until the exact brand/provider assets are added. |
| 2026-06-07 | token | near-black overlay and chart glow | Closest look: existing dark theme surfaces, subtle borders, brand/sky accents, and component shadow tokens. |

## CRM Intelligence Background

Reference source: `playground/public/references/crm-intelligence-background.jpg`
Item source: `playground/src/app/backgrounds.tsx` (`backgroundTests[crm-intelligence].gaps`)
Date logged: 2026-06-07

| Date logged | Type | Missing item | Alternative / closest look |
| --- | --- | --- | --- |
| 2026-06-07 | layout/composition pattern | background shell | Closest look: layout primitives with background, border, radius, and shadow tokens; no reusable background shell yet. |
| 2026-06-07 | layout/composition pattern | deal card | Closest look: card-like surface composed from Avatar, Badge, Button, typography, and spacing tokens. |
| 2026-06-07 | component | icon tile | Closest look: icon-only Button or a small Badge/Icon wrapper using radius, border, and background tokens. |
| 2026-06-07 | icon asset | brand logo mark | Closest look: Lucide/CSS placeholder in a tokenized icon tile until the brand asset exists. |
| 2026-06-07 | component | media upload | Closest look: FileUpload expanded component, or Input/Button composition with dashed border tokens. |
| 2026-06-07 | component | segmented control | Closest look: Tabs segment variant or ButtonGroup with selected state. |
| 2026-06-07 | component | switch | Closest look: Checkbox for binary state, or a two-state ButtonGroup until Switch exists. |
| 2026-06-07 | image asset | meeting thumbnails | Closest look: Avatar/Image placeholders plus Badge or Tag for service/status marks. |
| 2026-06-07 | layout/composition pattern | checklist panel | Closest look: Checkbox or CheckboxCard rows inside a tokenized surface. |

## Model Overview Background

Reference source: `playground/public/references/model-overview-background.jpg`
Item source: `playground/src/app/backgrounds.tsx` (`backgroundTests[model-overview].gaps`)
Date logged: 2026-06-07

| Date logged | Type | Missing item | Alternative / closest look |
| --- | --- | --- | --- |
| 2026-06-07 | layout/composition pattern | modal-over-background scene | Closest look: centered raised surface with local overlay/backdrop CSS, radius, and shadow tokens. |
| 2026-06-07 | component | model overview detail panel | Closest look: PageHeader, Badge, Button, Table/list rows, and tokenized surface. |
| 2026-06-07 | icon asset | Mistral logo | Closest look: token-colored icon tile or CSS mark until the exact provider asset is added. |
| 2026-06-07 | image asset | blurred hero and provider list | Closest look: background image slot or Avatar/icon placeholders inside a muted surface. |
| 2026-06-07 | token | backdrop blur and modal elevation | Closest look: shadow-component-default plus local backdrop blur; needs a named elevation token. |

## MCP Settings Background

Reference source: `playground/public/references/mcp-settings-background.svg`
Item source: `playground/src/app/backgrounds.tsx` (`backgroundTests[mcp-settings].gaps`)
Date logged: 2026-06-07

| Date logged | Type | Missing item | Alternative / closest look |
| --- | --- | --- | --- |
| 2026-06-07 | layout/composition pattern | settings-page shell | Closest look: app shell composed from Menu, Input, Button, Avatar, and surface tokens. |
| 2026-06-07 | component | connect-tool picker | Closest look: RadioCard or CheckboxCard variant with icon, label, and selected state. |
| 2026-06-07 | component | numbered setup steps | Closest look: Steps component plus code/card surface composition. |
| 2026-06-07 | icon asset | tool and navigation icons | Closest look: Lucide icons inside tokenized icon wrappers. |
| 2026-06-07 | image asset | account avatar badge | Closest look: Avatar with nested Badge or icon overlay. |
| 2026-06-07 | token | reference shell border softness | Closest look: border-subtle, large radius, and component shadow. |

## Profile Menu Background

Reference source: `playground/public/references/profile-menu-background.jpg`
Item source: `playground/src/app/backgrounds.tsx` (`backgroundTests[profile-menu].gaps`)
Date logged: 2026-06-07

| Date logged | Type | Missing item | Alternative / closest look |
| --- | --- | --- | --- |
| 2026-06-07 | layout/composition pattern | oversized profile menu scene | Closest look: Menu inside a raised surface, with duplicated shells kept local to the background. |
| 2026-06-07 | token | large radius and reflection elevation | Closest look: largest radius tokens plus shadow-component-default; needs a larger elevation token. |
| 2026-06-07 | component | account header row | Closest look: Avatar, typography, and Badge inside a MenuLabel/header surface. |
| 2026-06-07 | component | jumbo menu item with accessories | Closest look: MenuItem with Avatar, Badge, and action slots; needs an oversized variant. |
| 2026-06-07 | icon asset | reference icon family | Closest look: Lucide icons in MenuItemIcon slots. |
| 2026-06-07 | image asset | avatar and hand cursor | Closest look: Avatar fallback plus Pointer icon placeholder. |

## Investor Profile Background

Reference source: `playground/public/references/investor-profile-background.jpg`
Item source: `playground/src/app/backgrounds.tsx` (`backgroundTests[investor-profile].gaps`)
Date logged: 2026-06-07

| Date logged | Type | Missing item | Alternative / closest look |
| --- | --- | --- | --- |
| 2026-06-07 | layout/composition pattern | investor profile scene | Closest look: raised card-like surface using Avatar, Button, Badge, and typography tokens. |
| 2026-06-07 | token | large card radius and soft elevation | Closest look: largest radius tokens and shadow-component-default. |
| 2026-06-07 | component | profile summary card | Closest look: definition list inside a raised/subtle surface with Badge or icon wrappers. |
| 2026-06-07 | image asset | avatar artwork | Closest look: Avatar fallback with token colors. |
| 2026-06-07 | icon asset | verification and brand marks | Closest look: Badge/Icon wrappers or Lucide placeholders. |

## Compose Email Background

Reference source: `playground/public/references/compose-email-background.jpg`
Item source: `playground/src/app/backgrounds.tsx` (`backgroundTests[email-compose].gaps`)
Date logged: 2026-06-07

| Date logged | Type | Missing item | Alternative / closest look |
| --- | --- | --- | --- |
| 2026-06-07 | layout/composition pattern | compose modal shell | Closest look: raised modal surface with Input, Textarea, and Button primitives. |
| 2026-06-07 | component | person chip | Closest look: Tag or Badge composed with Avatar and status icon. |
| 2026-06-07 | image asset | contact avatars | Closest look: Avatar fallback until final images are provided. |
| 2026-06-07 | icon asset | verified badge and model mark | Closest look: Badge/Icon wrapper with Lucide or CSS mark. |
| 2026-06-07 | component | inline template variable | Closest look: Tag or Badge styled as an inline chip. |
| 2026-06-07 | token | large composer radius/elevation | Closest look: radius-3xl/6xl and shadow-component-default. |
| 2026-06-07 | component | split send button | Closest look: ButtonGroup or adjacent Button plus icon Button. |

## Refund Simulation Background

Reference source: `playground/public/references/refund-simulation-background.jpg`
Item source: `playground/src/app/backgrounds.tsx` (`backgroundTests[refund-simulation].gaps`)
Date logged: 2026-06-07

| Date logged | Type | Missing item | Alternative / closest look |
| --- | --- | --- | --- |
| 2026-06-07 | token | warm canvas and large elevation | Closest look: grouped background, large radius, and shadow-component-default. |
| 2026-06-07 | layout/composition pattern | simulation conversation shell | Closest look: raised surface with Avatar rows, typography, and spacing tokens. |
| 2026-06-07 | component | refund progress timeline | Closest look: Timeline or Steps with success icons and connector rail. |
| 2026-06-07 | component | customer and agent message rows | Closest look: Avatar and text stack rows inside a conversation surface. |
| 2026-06-07 | icon asset | customer identity glyph | Closest look: Avatar fallback with User icon. |
| 2026-06-07 | image asset | agent blue mosaic avatar | Closest look: Avatar fallback with tokenized CSS pattern. |

## Dashboard Filter Background

Reference source: `playground/public/references/dashboard-filter-background.jpg`
Item source: `playground/src/app/backgrounds.tsx` (`backgroundTests[dashboard-filter].gaps`)
Date logged: 2026-06-07

| Date logged | Type | Missing item | Alternative / closest look |
| --- | --- | --- | --- |
| 2026-06-07 | layout/composition pattern | desktop window shell | Closest look: tokenized app shell using sidebar, toolbar, table, Button, Input, and Menu. |
| 2026-06-07 | token | macOS chrome treatment | Closest look: tokenized top bar with neutral badges/dots. |
| 2026-06-07 | image asset | workspace logo and user photo | Closest look: Avatar and logo placeholders in icon wrappers. |
| 2026-06-07 | icon asset | sidebar and filter glyphs | Closest look: Lucide icons in MenuItemIcon or Button slots. |
| 2026-06-07 | component | app sidebar navigation | Closest look: Menu, Input, and Badge composition; needs an app-sidebar primitive. |
| 2026-06-07 | component | anchored filter popover | Closest look: Menu or Slideout surface with Button and Badge footer actions. |

## School Assignments Background

Reference source: `playground/public/references/school-assignments-background.jpg`
Item source: `playground/src/app/backgrounds.tsx` (`backgroundTests[school-assignments].gaps`)
Date logged: 2026-06-07

| Date logged | Type | Missing item | Alternative / closest look |
| --- | --- | --- | --- |
| 2026-06-07 | layout/composition pattern | school app workspace shell | Closest look: dark app shell using Menu, Input, Button, Avatar, and Table. |
| 2026-06-07 | token | warm dark backdrop and oversized shadow | Closest look: dark theme background tokens plus component shadow. |
| 2026-06-07 | component | class switcher and student roster | Closest look: Select/Menu, Input, and Avatar list composition. |
| 2026-06-07 | component | assignments table | Closest look: Table component with Badge and Button/Icon cells. |
| 2026-06-07 | icon asset | school, subject, and assignment glyphs | Closest look: Lucide icons in Badge, Menu, or icon wrappers. |
| 2026-06-07 | image asset | teacher avatar | Closest look: Avatar fallback until the portrait asset exists. |

## Audit Log Background

Reference source: `playground/public/references/audit-log-background.jpg`
Item source: `playground/src/app/backgrounds.tsx` (`backgroundTests[audit-log].gaps`)
Date logged: 2026-06-07

| Date logged | Type | Missing item | Alternative / closest look |
| --- | --- | --- | --- |
| 2026-06-07 | layout/composition pattern | audit browser workspace shell | Closest look: app shell composed from tokenized chrome, sidebar, table area, backdrop, and modal surfaces. |
| 2026-06-07 | component | audit sidebar navigation | Closest look: Menu-style rows grouped with section labels, icon slots, and selected state. |
| 2026-06-07 | component | audit activity table | Closest look: Table/list rows composed with Checkbox, Badge, Avatar, Input, Button, and Pagination-like controls. |
| 2026-06-07 | component | log details modal | Closest look: raised surface using Button, Badge, Avatar, typography, dividers, and local definition-table rows. |
| 2026-06-07 | icon asset | audit chrome and sidebar glyphs | Closest look: Lucide icons and CSS browser marks in tokenized icon wrappers. |
| 2026-06-07 | image asset | audit author avatars | Closest look: Avatar fallback until production portrait assets are supplied. |
| 2026-06-07 | token | audit blur and elevation | Closest look: background, border, radius, opacity, and component-shadow tokens plus local backdrop blur. |

## Order Shipment Timeline Background

Reference source: `playground/public/references/order-shipment-timeline-background.jpg`
Item source: `playground/src/app/backgrounds.tsx` (`backgroundTests[order-shipment-timeline].gaps`)
Date logged: 2026-06-07

| Date logged | Type | Missing item | Alternative / closest look |
| --- | --- | --- | --- |
| 2026-06-07 | layout/composition pattern | cropped order workspace shell | Closest look: app shell composed from Table, Badge, Button, Textarea, and Timeline. |
| 2026-06-07 | component | collapsible order panels | Closest look: Accordion with Table and Badge content. |
| 2026-06-07 | component | shipment selector cards | Closest look: RadioCard or ButtonGroup selected cards. |
| 2026-06-07 | component | note composer | Closest look: Textarea plus icon Button composition. |
| 2026-06-07 | layout/composition pattern | vertical shipment timeline | Closest look: Timeline component with custom order-fulfillment rows. |
| 2026-06-07 | icon asset | carrier mark | Closest look: icon/logo placeholder in Badge or icon wrapper. |
| 2026-06-07 | image asset | document preview | Closest look: FileUpload or attachment tile placeholder. |
| 2026-06-07 | token | soft viewport fade | Closest look: local gradient overlay using background tokens. |

## Data Source Browser Background

Reference source: `playground/public/references/data-source-browser-background.jpg`
Item source: `playground/src/app/backgrounds.tsx` (`backgroundTests[data-source-browser].gaps`)
Date logged: 2026-06-07

| Date logged | Type | Missing item | Alternative / closest look |
| --- | --- | --- | --- |
| 2026-06-07 | layout/composition pattern | desktop browser and app-shell scene | Closest look: app shell with toolbar/sidebar surfaces and background tokens. |
| 2026-06-07 | component | sidebar navigation with pinned list | Closest look: Menu, Input, and Badge rows; needs sidebar navigation. |
| 2026-06-07 | component | tab strip and recent menu | Closest look: Tabs plus Menu composition. |
| 2026-06-07 | icon asset | Programa and vendor glyphs | Closest look: Lucide/CSS icons in tokenized wrappers. |
| 2026-06-07 | image asset | Snowflake logo | Closest look: icon tile placeholder until the vendor logo asset exists. |
| 2026-06-07 | token | browser chrome radius and elevation | Closest look: large radius plus shadow-component-default. |
| 2026-06-07 | component | dataset list panel | Closest look: Checkbox rows inside a Table/list surface. |
