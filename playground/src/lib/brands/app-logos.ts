import { accountLogos } from "./account-logos"

export const appLogos = {
  slack: new URL("./slack.svg", import.meta.url).href,
  gmail: new URL("./gmail.svg", import.meta.url).href,
  "google-calendar": new URL("./google-calendar.svg", import.meta.url).href,
  zoom: new URL("./zoom.svg", import.meta.url).href,
  linear: accountLogos.linear,
  "google-drive": new URL("./google-drive.svg", import.meta.url).href,
  "google-meet": new URL("./google-meet.svg", import.meta.url).href,
  "microsoft-teams": new URL("./microsoft-teams.svg", import.meta.url).href,
  intercom: new URL("./intercom.svg", import.meta.url).href,
  calendly: new URL("./calendly.svg", import.meta.url).href,
  loom: new URL("./loom.svg", import.meta.url).href,
  hubspot: new URL("./hubspot.svg", import.meta.url).href,
  salesforce: new URL("./salesforce.svg", import.meta.url).href,
  stripe: new URL("./stripe.svg", import.meta.url).href,
  linkedin: new URL("./linkedin.svg", import.meta.url).href,
  notion: accountLogos.notion,
  zapier: new URL("./zapier.svg", import.meta.url).href,
}
