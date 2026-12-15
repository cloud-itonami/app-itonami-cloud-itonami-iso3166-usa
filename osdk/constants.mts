export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-usa" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.iso3166usamarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Usa" as const;
export const ONTOLOGY_DISPLAY_NAME = "US Public-Sector Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for independent public-sector market-entry and procurement-compliance services governing operator registration, SAM.gov UEI verification, FAR/Buy-American compliance, and SBA set-aside eligib" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/iso3166-usa-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OperatorEntity": "entityId",
  "ComplianceFiling": "filingId",
  "ProcurementPhase": "phaseId",
  "StatuteProvision": "provisionId",
  "CultureFact": "factId",
  "GovernorDirective": "directiveId"
} as const;
export const ACTION_BINDINGS = {
  "submit-compliance-filing": {
    "objectType": "ComplianceFiling",
    "primaryKey": "filingId"
  },
  "verify-sam-uei": {
    "objectType": "OperatorEntity",
    "primaryKey": "entityId"
  },
  "advance-procurement-phase": {
    "objectType": "ProcurementPhase",
    "primaryKey": "phaseId"
  },
  "register-statute-provision": {
    "objectType": "StatuteProvision",
    "primaryKey": "provisionId"
  },
  "issue-governor-directive": {
    "objectType": "GovernorDirective",
    "primaryKey": "directiveId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
