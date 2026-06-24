import { React, type BackgroundImplementationComponent, type BackgroundTest } from "./shared"
import { backgroundTestManifest, type BackgroundTestId } from "./manifest"

export {
  backgroundPageAliases,
  backgroundPageItems,
  backgroundTestingNavItems,
  backgroundTestingPageIds,
  getBackgroundIdFromPageId,
  getBackgroundPageId,
  isBackgroundPageId,
} from "./manifest"
export type {
  BackgroundPageId,
  BackgroundPageNavItem,
  BackgroundTestingNavItem,
  BackgroundTestingPageId,
  BackgroundTestId,
} from "./manifest"

type BackgroundImplementationEntry = {
  Implementation: BackgroundImplementationComponent
  RtlImplementation?: BackgroundImplementationComponent
}

function lazyBackground(
  loader: () => Promise<{ default: React.ComponentType<any> }>
): BackgroundImplementationComponent {
  return React.lazy(loader)
}

const backgroundImplementations = {
  "acme-finance-advisor": {
    Implementation: lazyBackground(() =>
      import("./acme-finance-advisor").then((module) => ({ default: module.AcmeFinanceAdvisorBackground }))
    ),
    RtlImplementation: lazyBackground(() =>
      import("./acme-finance-advisor").then((module) => ({ default: module.AcmeFinanceAdvisorRtlBackground }))
    ),
  },
  "accounting-workspace-setup": {
    Implementation: lazyBackground(() =>
      import("./accounting-workspace-setup").then((module) => ({ default: module.AccountingWorkspaceSetupBackground }))
    ),
    RtlImplementation: lazyBackground(() =>
      import("./accounting-workspace-setup").then((module) => ({ default: module.AccountingWorkspaceSetupBackgroundRtl }))
    ),
  },
  "bauhow-room-planning": {
    Implementation: lazyBackground(() =>
      import("./bauhow-room-planning").then((module) => ({ default: module.BauhowRoomPlanningBackground }))
    ),
    RtlImplementation: lazyBackground(() =>
      import("./bauhow-room-planning").then((module) => ({ default: module.BauhowRoomPlanningRtlBackground }))
    ),
  },
  "debt-payoff": {
    Implementation: lazyBackground(() =>
      import("./debt-payoff").then((module) => ({ default: module.DebtPayoffBackground }))
    ),
    RtlImplementation: lazyBackground(() =>
      import("./debt-payoff").then((module) => ({ default: module.DebtPayoffRtlBackground }))
    ),
  },
  "ai-growth-marketing": {
    Implementation: lazyBackground(() =>
      import("./ai-growth-marketing").then((module) => ({ default: module.AiGrowthMarketingBackground }))
    ),
  },
  "share-of-voice": {
    Implementation: lazyBackground(() =>
      import("./share-of-voice").then((module) => ({ default: module.ShareOfVoiceBackground }))
    ),
    RtlImplementation: lazyBackground(() =>
      import("./share-of-voice").then((module) => ({ default: module.ShareOfVoiceRtlBackground }))
    ),
  },
  "benefits-enrollment": {
    Implementation: lazyBackground(() =>
      import("./benefits-enrollment").then((module) => ({ default: module.BenefitsEnrollmentBackground }))
    ),
    RtlImplementation: lazyBackground(() =>
      import("./benefits-enrollment").then((module) => ({ default: module.BenefitsEnrollmentRtlBackground }))
    ),
  },
  "crm-intelligence": {
    Implementation: lazyBackground(() =>
      import("./crm-intelligence").then((module) => ({ default: module.CrmIntelligenceBackground }))
    ),
  },
  "model-overview": {
    Implementation: lazyBackground(() =>
      import("./model-overview").then((module) => ({ default: module.ModelOverviewBackground }))
    ),
  },
  "remove-model": {
    Implementation: lazyBackground(() =>
      import("./remove-model").then((module) => ({ default: module.RemoveModelBackground }))
    ),
    RtlImplementation: lazyBackground(() =>
      import("./remove-model").then((module) => ({ default: module.RemoveModelRtlBackground }))
    ),
  },
  "mcp-settings": {
    Implementation: lazyBackground(() =>
      import("./mcp-settings").then((module) => ({ default: module.McpSettingsBackground }))
    ),
  },
  "mora-attio-integration": {
    Implementation: lazyBackground(() =>
      import("./mora-attio-integration").then((module) => ({ default: module.MoraAttioIntegrationBackground }))
    ),
    RtlImplementation: lazyBackground(() =>
      import("./mora-attio-integration").then((module) => ({ default: module.MoraAttioIntegrationRtlBackground }))
    ),
  },
  "inference-providers": {
    Implementation: lazyBackground(() =>
      import("./inference-providers").then((module) => ({ default: module.InferenceProvidersBackground }))
    ),
    RtlImplementation: lazyBackground(() =>
      import("./inference-providers").then((module) => ({ default: module.InferenceProvidersRtlBackground }))
    ),
  },
  "ai-node-detail": {
    Implementation: lazyBackground(() =>
      import("./ai-node-detail").then((module) => ({ default: module.AiNodeDetailBackground }))
    ),
    RtlImplementation: lazyBackground(() =>
      import("./ai-node-detail").then((module) => ({ default: module.AiNodeDetailRtlBackground }))
    ),
  },
  "profile-menu": {
    Implementation: lazyBackground(() =>
      import("./profile-menu").then((module) => ({ default: module.ProfileMenuBackground }))
    ),
  },
  "investor-profile": {
    Implementation: lazyBackground(() =>
      import("./investor-profile").then((module) => ({ default: module.InvestorProfileBackground }))
    ),
  },
  "email-compose": {
    Implementation: lazyBackground(() =>
      import("./email-compose").then((module) => ({ default: module.ComposeEmailBackground }))
    ),
  },
  "investment-savings": {
    Implementation: lazyBackground(() =>
      import("./investment-savings").then((module) => ({ default: module.InvestmentSavingsBackground }))
    ),
  },
  "transaction-details": {
    Implementation: lazyBackground(() =>
      import("./transaction-details").then((module) => ({ default: module.TransactionDetailsBackground }))
    ),
  },
  "refund-simulation": {
    Implementation: lazyBackground(() =>
      import("./refund-simulation").then((module) => ({ default: module.RefundSimulationBackground }))
    ),
  },
  "stripe-demo-account": {
    Implementation: lazyBackground(() =>
      import("./stripe-demo-account").then((module) => ({ default: module.StripeDemoAccountBackground }))
    ),
    RtlImplementation: lazyBackground(() =>
      import("./stripe-demo-account").then((module) => ({ default: module.StripeDemoAccountRtlBackground }))
    ),
  },
  "recent-orders": {
    Implementation: lazyBackground(() =>
      import("./recent-orders").then((module) => ({ default: module.RecentOrdersBackground }))
    ),
    RtlImplementation: lazyBackground(() =>
      import("./recent-orders").then((module) => ({ default: module.RecentOrdersRtlBackground }))
    ),
  },
  "shipment-list": {
    Implementation: lazyBackground(() =>
      import("./shipment-list").then((module) => ({ default: module.ShipmentListBackground }))
    ),
    RtlImplementation: lazyBackground(() =>
      import("./shipment-list").then((module) => ({ default: module.ShipmentListRtlBackground }))
    ),
  },
  "sku-management": {
    Implementation: lazyBackground(() =>
      import("./sku-management").then((module) => ({ default: module.SkuManagementBackground }))
    ),
    RtlImplementation: lazyBackground(() =>
      import("./sku-management").then((module) => ({ default: module.SkuManagementRtlBackground }))
    ),
  },
  "delivery-tracking": {
    Implementation: lazyBackground(() =>
      import("./delivery-tracking").then((module) => ({ default: module.DeliveryTrackingBackground }))
    ),
    RtlImplementation: lazyBackground(() =>
      import("./delivery-tracking").then((module) => ({ default: module.DeliveryTrackingRtlBackground }))
    ),
  },
  "school-assignments": {
    Implementation: lazyBackground(() =>
      import("./school-assignments").then((module) => ({ default: module.SchoolAssignmentsBackground }))
    ),
  },
  "audit-log": {
    Implementation: lazyBackground(() =>
      import("./audit-log").then((module) => ({ default: module.AuditLogBackground }))
    ),
  },
  "order-shipment-timeline": {
    Implementation: lazyBackground(() =>
      import("./order-shipment-timeline").then((module) => ({ default: module.OrderShipmentTimelineBackgroundDetailed }))
    ),
  },
  "data-source-browser": {
    Implementation: lazyBackground(() =>
      import("./data-source-browser").then((module) => ({ default: module.DataSourceBrowserBackground }))
    ),
  },
  "marcohr-people": {
    Implementation: lazyBackground(() =>
      import("./marcohr-people").then((module) => ({ default: module.MarcoHrPeopleBackground }))
    ),
    RtlImplementation: lazyBackground(() =>
      import("./marcohr-people").then((module) => ({ default: module.MarcoHrPeopleRtlBackground }))
    ),
  },
  "people-add-member": {
    Implementation: lazyBackground(() =>
      import("./people-add-member").then((module) => ({ default: module.PeopleAddMemberBackground }))
    ),
    RtlImplementation: lazyBackground(() =>
      import("./people-add-member").then((module) => ({ default: module.PeopleAddMemberRtlBackground }))
    ),
  },
  "meridian-labs-owners": {
    Implementation: lazyBackground(() =>
      import("./meridian-labs-owners").then((module) => ({ default: module.MeridianLabsOwnersBackground }))
    ),
    RtlImplementation: lazyBackground(() =>
      import("./meridian-labs-owners").then((module) => ({ default: module.MeridianLabsOwnersRtlBackground }))
    ),
  },
  "publish-project": {
    Implementation: lazyBackground(() =>
      import("./publish-project").then((module) => ({ default: module.PublishProjectBackground }))
    ),
    RtlImplementation: lazyBackground(() =>
      import("./publish-project").then((module) => ({ default: module.PublishProjectRtlBackground }))
    ),
  },
  "hooch-storefront-dashboard": {
    Implementation: lazyBackground(() =>
      import("./hooch-storefront-dashboard").then((module) => ({ default: module.HoochStorefrontDashboardBackground }))
    ),
    RtlImplementation: lazyBackground(() =>
      import("./hooch-storefront-dashboard").then((module) => ({ default: module.HoochStorefrontDashboardRtlBackground }))
    ),
  },
  "login-card": {
    Implementation: lazyBackground(() =>
      import("./login-card").then((module) => ({ default: module.LoginCardBackground }))
    ),
    RtlImplementation: lazyBackground(() =>
      import("./login-card").then((module) => ({ default: module.LoginCardRtlBackground }))
    ),
  },
} satisfies Record<BackgroundTestId, BackgroundImplementationEntry>

export const backgroundTests: BackgroundTest[] = backgroundTestManifest.map((test) => ({
  ...test,
  ...backgroundImplementations[test.id],
}))
