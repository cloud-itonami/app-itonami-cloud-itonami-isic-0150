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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0150 under ADR-2608130100 and ADR-0093.",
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

export const objFarmOperation = defineObject({
  apiName: "FarmOperation",
  displayName: "Farm Operation",
  pluralDisplayName: "Farm Operations",
  description: "A single mixed-farming operation combining crop growing and animal raising, governed by the MixedFarmingOperationsGovernor under the itonami actor pattern (advise -> govern -> phas",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isicCode: str(),
    standardGrossMargin: dbl(),
    governorStatus: str(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCropFieldRecord = defineObject({
  apiName: "CropFieldRecord",
  displayName: "Crop Field Record",
  pluralDisplayName: "Crop Field Records",
  description: "A record tracking a specific crop field within a mixed-farming operation, including planting schedules, yield estimates, and field-operation assignments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fieldName: str(),
    cropType: str(),
    plantedAreaHectares: dbl(),
    expectedYield: dbl(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHerdRecord = defineObject({
  apiName: "HerdRecord",
  displayName: "Herd Record",
  pluralDisplayName: "Herd Records",
  description: "A record tracking a livestock herd within a mixed-farming operation, including animal counts, health status, and grazing assignments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    herdName: str(),
    animalType: str(),
    animalCount: int(),
    healthStatus: str(),
    lastInspection: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldOperationSchedule = defineObject({
  apiName: "FieldOperationSchedule",
  displayName: "Field Operation Schedule",
  pluralDisplayName: "Field Operation Schedules",
  description: "A scheduled field operation (ploughing, sowing, harvesting, etc.) assigned to a crop field within a mixed-farming operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    scheduledDate: ts(),
    estimatedDurationHours: int(),
    completed: bool(),
    assignedRobot: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVeterinaryVisit = defineObject({
  apiName: "VeterinaryVisit",
  displayName: "Veterinary Visit",
  pluralDisplayName: "Veterinary Visits",
  description: "A scheduled or completed veterinary visit to a herd, tracking health assessments, treatments, and follow-up requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    visitType: str(),
    scheduledDate: ts(),
    treatmentNotes: str(),
    followUpRequired: bool(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyProcurement = defineObject({
  apiName: "SupplyProcurement",
  displayName: "Supply Procurement",
  pluralDisplayName: "Supply Procurements",
  description: "A procurement record for supplies needed by the mixed-farming operation, covering feed, seeds, veterinary medicines, and equipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplyCategory: str(),
    quantity: int(),
    unitCost: dbl(),
    procured: bool(),
    orderDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFarmOperationHasCropField = defineLink({
  apiName: "farmOperationHasCropField",
  one: {
    object: objFarmOperation,
    metadata: {
      apiName: "cropFields",
      displayName: "cropFields",
      pluralDisplayName: "cropFields",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCropFieldRecord,
    metadata: {
      apiName: "farmOperation",
      displayName: "farmOperation",
      pluralDisplayName: "farmOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFarmOperationHasHerd = defineLink({
  apiName: "farmOperationHasHerd",
  one: {
    object: objFarmOperation,
    metadata: {
      apiName: "herds",
      displayName: "herds",
      pluralDisplayName: "herds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHerdRecord,
    metadata: {
      apiName: "farmOperation",
      displayName: "farmOperation",
      pluralDisplayName: "farmOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCropFieldHasScheduledOperation = defineLink({
  apiName: "cropFieldHasScheduledOperation",
  one: {
    object: objCropFieldRecord,
    metadata: {
      apiName: "scheduledOperations",
      displayName: "scheduledOperations",
      pluralDisplayName: "scheduledOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldOperationSchedule,
    metadata: {
      apiName: "cropField",
      displayName: "cropField",
      pluralDisplayName: "cropField",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHerdHasVeterinaryVisit = defineLink({
  apiName: "herdHasVeterinaryVisit",
  one: {
    object: objHerdRecord,
    metadata: {
      apiName: "veterinaryVisits",
      displayName: "veterinaryVisits",
      pluralDisplayName: "veterinaryVisits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVeterinaryVisit,
    metadata: {
      apiName: "herd",
      displayName: "herd",
      pluralDisplayName: "herd",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFarmOperationRequiresSupply = defineLink({
  apiName: "farmOperationRequiresSupply",
  one: {
    object: objFarmOperation,
    metadata: {
      apiName: "supplyProcurements",
      displayName: "supplyProcurements",
      pluralDisplayName: "supplyProcurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyProcurement,
    metadata: {
      apiName: "farmOperation",
      displayName: "farmOperation",
      pluralDisplayName: "farmOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterMixedFarmingOperation = defineCreateObjectAction({
  objectType: objFarmOperation,
  apiName: "register-mixed-farming-operation",
  displayName: "Register Mixed Farming Operation",
  description: "Registers a new mixed-farming operation under ISIC 0150, validating that neither crop nor livestock activity dominates the standard gross margin, and initiates the governor-gated a",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    isicCode: reqStr(),
    standardGrossMargin: reqDbl(),
    governorStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleFieldOperation = defineCreateObjectAction({
  objectType: objFieldOperationSchedule,
  apiName: "schedule-field-operation",
  displayName: "Schedule Field Operation",
  description: "Creates a new field operation schedule entry for a crop field, assigning the farm-management robot and validating timing against existing operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    scheduledDate: reqTs(),
    estimatedDurationHours: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogVeterinaryVisit = defineCreateObjectAction({
  objectType: objVeterinaryVisit,
  apiName: "log-veterinary-visit",
  displayName: "Log Veterinary Visit",
  description: "Records a veterinary visit outcome for a herd, updating health status and triggering follow-up scheduling if required.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    visitType: reqStr(),
    scheduledDate: reqTs(),
    treatmentNotes: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveSupplyProcurement = defineCreateObjectAction({
  objectType: objSupplyProcurement,
  apiName: "approve-supply-procurement",
  displayName: "Approve Supply Procurement",
  description: "Approves a pending supply procurement order, verifying cost thresholds and closed-operation allowlist constraints via the registry module.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplyCategory: reqStr(),
    quantity: reqInt(),
    unitCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorDecision = defineCreateObjectAction({
  objectType: objFarmOperation,
  apiName: "escalate-governor-decision",
  displayName: "Escalate Governor Decision",
  description: "Escalates a farm operation from the governor phase-gate to human review when the MixedFarmingOperationsGovernor cannot autonomously commit a decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    isicCode: reqStr(),
    standardGrossMargin: reqDbl(),
    governorStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
