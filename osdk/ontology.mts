import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-usa under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Operator Entity",
  pluralDisplayName: "Operator Entitys",
  description: "An already-incorporated commercial operator seeking entry into U.S. public-sector contracts via SAM.gov, FAR, EIN, Buy American, or SBA set-aside pathways.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    einNumber: str(),
    incorporationDate: ts(),
    samUei: str(),
    isSmallBusiness: bool(),
    naicsCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceFiling = defineObject({
  apiName: "ComplianceFiling",
  displayName: "Compliance Filing",
  pluralDisplayName: "Compliance Filings",
  description: "A discrete filing record submitted by an operator to a federal registry or compliance system (SAM.gov registration, UEI validation, FAR exclusion check, etc.).",
  primaryKeyPropertyApiName: "filingId",
  titlePropertyApiName: "filingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    filingId: str(),
    filingType: str(),
    submissionDate: ts(),
    status: str(),
    isAutoCommitted: bool(),
    reviewerNotes: str(),
    entityId: str(),
    directiveId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementPhase = defineObject({
  apiName: "ProcurementPhase",
  displayName: "Procurement Phase",
  pluralDisplayName: "Procurement Phases",
  description: "A named phase in the market-entry lifecycle (e.g., registration, qualification, bid-submission, award, performance) tracked by the compliance governor.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    phaseOrder: int(),
    isTerminal: bool(),
    entryCriteria: str(),
    exitCriteria: str(),
    filingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteProvision = defineObject({
  apiName: "StatuteProvision",
  displayName: "Statute Provision",
  pluralDisplayName: "Statute Provisions",
  description: "A specific legal provision from FAR, Buy American Act, SBA set-aside regulations, or other statutes relevant to U.S. public-sector procurement compliance.",
  primaryKeyPropertyApiName: "provisionId",
  titlePropertyApiName: "provisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provisionId: str(),
    citation: str(),
    statuteSource: str(),
    isMandatory: bool(),
    effectiveDate: ts(),
    summaryText: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureFact = defineObject({
  apiName: "CultureFact",
  displayName: "Culture Fact",
  pluralDisplayName: "Culture Facts",
  description: "A country-level regional-culture catalog entry for the United States, covering national dishes, protected products, beverages, crafts, festivals, and heritage sites.",
  primaryKeyPropertyApiName: "factId",
  titlePropertyApiName: "factId",
  implementsInterfaces: interfaceMapping,
  properties: {
    factId: str(),
    category: str(),
    name: str(),
    regionCode: str(),
    isProtected: bool(),
    description: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDirective = defineObject({
  apiName: "GovernorDirective",
  displayName: "Governor Directive",
  pluralDisplayName: "Governor Directives",
  description: "An instruction or policy directive issued by the market-entry-compliance-governor to control filing behavior, phase transitions, or compliance checks.",
  primaryKeyPropertyApiName: "directiveId",
  titlePropertyApiName: "directiveId",
  implementsInterfaces: interfaceMapping,
  properties: {
    directiveId: str(),
    directiveType: str(),
    issuedAt: ts(),
    isActive: bool(),
    scope: str(),
    rationale: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorFiling = defineLink({
  apiName: "operatorFiling",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "filings",
      displayName: "filings",
      pluralDisplayName: "filings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFiling,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFilingPhase = defineLink({
  apiName: "filingPhase",
  one: {
    object: objComplianceFiling,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementPhase,
    metadata: {
      apiName: "filing",
      displayName: "filing",
      pluralDisplayName: "filing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "filingId",
});

export const linkPhaseStatute = defineLink({
  apiName: "phaseStatute",
  one: {
    object: objProcurementPhase,
    metadata: {
      apiName: "applicableProvisions",
      displayName: "applicableProvisions",
      pluralDisplayName: "applicableProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteProvision,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkGovernorDirective = defineLink({
  apiName: "governorDirective",
  one: {
    object: objGovernorDirective,
    metadata: {
      apiName: "governedFilings",
      displayName: "governedFilings",
      pluralDisplayName: "governedFilings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFiling,
    metadata: {
      apiName: "directive",
      displayName: "directive",
      pluralDisplayName: "directive",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "directiveId",
});

export const linkOperatorCulture = defineLink({
  apiName: "operatorCulture",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "culturalFacts",
      displayName: "culturalFacts",
      pluralDisplayName: "culturalFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCultureFact,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitComplianceFiling = defineCreateObjectAction({
  objectType: objComplianceFiling,
  apiName: "submit-compliance-filing",
  displayName: "Submit Compliance Filing",
  description: "Creates a new compliance filing record for an operator. Per governance rules, this action must never auto-commit; it sets status to 'submitted' and awaits governor review.",
  status: "active",
  parameterConfiguration: {
    filingId: reqStr(),
    filingType: reqStr(),
    submissionDate: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifySamUei = defineCreateObjectAction({
  objectType: objOperatorEntity,
  apiName: "verify-sam-uei",
  displayName: "Verify SAM UEI",
  description: "Triggers a verification check against the SAM.gov registry for the operator's Unique Entity ID. Updates the samUei property and sets the associated filing to 'verified' or 'rejecte",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    einNumber: reqStr(),
    incorporationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceProcurementPhase = defineCreateObjectAction({
  objectType: objProcurementPhase,
  apiName: "advance-procurement-phase",
  displayName: "Advance Procurement Phase",
  description: "Transitions an operator's current procurement phase to the next phase in sequence. Blocked if the governor directive prohibits the transition or if exit criteria are not met.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    isTerminal: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterStatuteProvision = defineCreateObjectAction({
  objectType: objStatuteProvision,
  apiName: "register-statute-provision",
  displayName: "Register Statute Provision",
  description: "Adds a new statute provision to the compliance catalog with its citation, source, and mandatory flag. Used during catalog maintenance and regulatory updates.",
  status: "active",
  parameterConfiguration: {
    provisionId: reqStr(),
    citation: reqStr(),
    statuteSource: reqStr(),
    isMandatory: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernorDirective = defineCreateObjectAction({
  objectType: objGovernorDirective,
  apiName: "issue-governor-directive",
  displayName: "Issue Governor Directive",
  description: "Creates a new governor directive to control filing behavior or phase transitions. Directives can block auto-commits, require additional verification, or escalate for review.",
  status: "active",
  parameterConfiguration: {
    directiveId: reqStr(),
    directiveType: reqStr(),
    issuedAt: reqTs(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
