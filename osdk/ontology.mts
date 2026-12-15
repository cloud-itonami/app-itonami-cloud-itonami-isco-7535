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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7535 under ADR-2608130100 and ADR-0093.",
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

export const objCrewMember = defineObject({
  apiName: "CrewMember",
  displayName: "Crew Member",
  pluralDisplayName: "Crew Members",
  description: "An individual worker in the tannery scheduling and logistics coordination practice, identified under ISCO-08 7535.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    givenName: str(),
    familyName: str(),
    iscoCode: str(),
    hireDate: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPeltBatch = defineObject({
  apiName: "PeltBatch",
  displayName: "Pelt Batch",
  pluralDisplayName: "Pelt Batchs",
  description: "A batch of raw or processed pelts moving through the tannery scheduling pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    originSupplier: str(),
    peltCount: int(),
    receivedAt: ts(),
    qualityGrade: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessingTask = defineObject({
  apiName: "ProcessingTask",
  displayName: "Processing Task",
  pluralDisplayName: "Processing Tasks",
  description: "A discrete scheduling task assigned to a crew member for pelt dressing, tanning, or fellmongering.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskType: str(),
    estimatedHours: dbl(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    completedFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "An order placed with an upstream supplier for raw pelts or auxiliary chemicals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    supplierName: str(),
    totalCost: dbl(),
    orderedAt: ts(),
    fulfilledFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A decision record produced by the TanneryCoordGovernor during the governor-gated actor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionCode: str(),
    rationale: str(),
    decidedAt: ts(),
    hardHold: bool(),
    escalatedFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing state transitions in the tannery coordination actor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineStage: str(),
    actorId: str(),
    recordedAt: ts(),
    okFlag: bool(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssignedProcessingTask = defineLink({
  apiName: "assignedProcessingTask",
  one: {
    object: objCrewMember,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessingTask,
    metadata: {
      apiName: "assignedCrewMembers",
      displayName: "assignedCrewMembers",
      pluralDisplayName: "assignedCrewMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContainsPeltBatch = defineLink({
  apiName: "containsPeltBatch",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "peltBatches",
      displayName: "peltBatches",
      pluralDisplayName: "peltBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPeltBatch,
    metadata: {
      apiName: "sourceSupplyOrder",
      displayName: "sourceSupplyOrder",
      pluralDisplayName: "sourceSupplyOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedDecision = defineLink({
  apiName: "governedDecision",
  one: {
    object: objProcessingTask,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governedTask",
      displayName: "governedTask",
      pluralDisplayName: "governedTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLoggedAuditEntry = defineLink({
  apiName: "loggedAuditEntry",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "loggedDecision",
      displayName: "loggedDecision",
      pluralDisplayName: "loggedDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSuppliedPeltBatch = defineLink({
  apiName: "suppliedPeltBatch",
  one: {
    object: objPeltBatch,
    metadata: {
      apiName: "processingTasks",
      displayName: "processingTasks",
      pluralDisplayName: "processingTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessingTask,
    metadata: {
      apiName: "sourcePeltBatch",
      displayName: "sourcePeltBatch",
      pluralDisplayName: "sourcePeltBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCrewMember = defineCreateObjectAction({
  objectType: objCrewMember,
  apiName: "register-crew-member",
  displayName: "Register Crew Member",
  description: "Create a new crew member record with ISCO-08 7535 occupation coding and set initial active status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    givenName: reqStr(),
    familyName: reqStr(),
    iscoCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleProcessingTask = defineCreateObjectAction({
  objectType: objProcessingTask,
  apiName: "schedule-processing-task",
  displayName: "Schedule Processing Task",
  description: "Assign a processing task to a crew member with estimated hours and scheduled start/end times.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskType: reqStr(),
    estimatedHours: reqDbl(),
    scheduledStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "place-supply-order",
  displayName: "Place Supply Order",
  description: "Create a new supply order with supplier details, cost, and fulfillment tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    supplierName: reqStr(),
    totalCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Log a governor decision (approve, escalate, hold, or reject) with rationale and hard-hold flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionCode: reqStr(),
    rationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Append an immutable audit ledger entry capturing a pipeline stage transition with payload hash.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineStage: reqStr(),
    actorId: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
