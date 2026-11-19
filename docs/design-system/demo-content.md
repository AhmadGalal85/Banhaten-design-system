# Demo Content

How to write the copy inside examples, demos, templates, docs code samples and the Figma demo cards. The goal: anyone can read a demo in a glance and recognise the situation from their own day.

## The mix

- **About two thirds everyday and universal.** Work, shopping, bills, appointments, deliveries, messages, travel, home. Things people do in any city.
- **About one third Banha flavor.** A Banha place, a local shop, an EGP price, an Egyptian holiday, or one of the cast below. A light touch, not a theme on every line.
- One local detail per demo is plenty. Never stack a street, a business and a holiday in the same sentence.

## Writing

- **Titles are 2–5 words.** Sentence case, no full stop: "Payment failed", "Studio closed on Sunday", "New message".
- **Detail goes in the description.** One or two short sentences, about 15 words each at most.
- **Plain words.** Write what a person would say out loud. No jargon, acronyms or internal terms in non-technical demos.
- **No long names in titles.** Street names, full business names and full people's names belong in descriptions, table cells or address fields.
- **Simple numbers.** Round EGP amounts (EGP 250, EGP 1,200), short dates (1 December, Mon 8 Mar), times like 9:00 AM.
- **Keep component defaults.** Library default text (Pagination "Showing 1 to 10 of 20 results", Modal "Action") stays as it is.

## People

The cast in `playground/src/lib/portraits.ts` stays: Ahmed Galal, Menna, Malek, Laila, Wesam, Salma, Naguib, Zeina, Seif and Farida. Each name always shows its own portrait (`castPortrait(name)`). Code samples never call that helper, because it only exists in the playground. They use the shipped path instead, `/avatars/avatar-01.jpg` to `avatar-10.jpg` in cast order (Ahmed is 01, Menna 02). Code built from data can get it from `castPortraitPath(name)`.

- Use names only where a person belongs: avatars, assignees, authors, chat, mentions.
- One or two names per demo. A first name is often enough.
- Don't use a name to add colour to a sentence that doesn't need a person.

## Places and businesses

- Short and familiar first: Banha, Cairo, Alexandria, Tanta, Giza.
- Banha details, used sparingly: Farid Nada Street, Banha station, Banha University, the Nile corniche, Atrib.
- The company is Atrib Labs (أتريب لابز). Use it where a company name is needed, such as a workspace switcher or a billing account, not in every sentence.
- Generic names are fine and often better: "Website redesign", "Corner pharmacy", "City Bookshop".

## Arabic

- Every RTL demo says the same thing as its English twin. Translate the meaning, not word for word.
- The same length rules apply: short titles, short sentences.
- Use clear Modern Standard Arabic that Egyptian readers find natural.
- In Figma, new Arabic text must sit under the Noto Sans Arabic font mode.

## Before and after

| Where | Before | After |
|---|---|---|
| Alert | Title: "The Farid Nada Street studio is closed for maintenance on Sunday, so please plan to work from home" | Title: "Studio closed on Sunday". Description: "Please work from home that day." |
| Accordion | "How do I get to Banha from Cairo?" / "Take the train from Ramses station. Express trains reach Banha in about 45 minutes…" | "How do I reset my password?" / "Open Settings, then Security. We'll email you a link." |
| Alert | Title: "Payment method required". Description: "The Atrib Labs plan renews on 1 December and needs a valid payment method." | Title: "Add a payment method". Description: "Your plan renews on 1 December." |
| Table | Projects: "Moshtohor Farms launch", "Atrib Clinics booking", "Al-Fellal Bookshop site", "Farid Nada Pharmacy chat" | Projects: "Website redesign", "Clinic booking app", "Banha bookshop site", "Support chat" |
| Tags | "Banha", "Qalyub", "Toukh", "Kafr Shukr", "Shibin El Qanater" | "Design", "Research", "Marketing", "Sales", "Support" |

## Checklist

- [ ] Could someone outside Egypt understand this demo in five seconds?
- [ ] Is the title 2–5 words?
- [ ] Is there at most one local detail?
- [ ] Does the Arabic match the English?
