export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0150" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-015-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mixedfarmingoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0150" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mixed-Farming Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev. 4 0150 mixed-farming operations, governing crop-field records, herd records, field operations, veterinary visits, supply procurement, and governor-gated decision phases under th" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mixed-farming-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FarmOperation": "entityId",
  "CropFieldRecord": "entityId",
  "HerdRecord": "entityId",
  "FieldOperationSchedule": "entityId",
  "VeterinaryVisit": "entityId",
  "SupplyProcurement": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-mixed-farming-operation": {
    "objectType": "FarmOperation",
    "primaryKey": "entityId"
  },
  "schedule-field-operation": {
    "objectType": "FieldOperationSchedule",
    "primaryKey": "entityId"
  },
  "log-veterinary-visit": {
    "objectType": "VeterinaryVisit",
    "primaryKey": "entityId"
  },
  "approve-supply-procurement": {
    "objectType": "SupplyProcurement",
    "primaryKey": "entityId"
  },
  "escalate-governor-decision": {
    "objectType": "FarmOperation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
