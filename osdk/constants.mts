export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8151" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-815-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.spinningcoordisco8151" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8151" as const;
export const ONTOLOGY_DISPLAY_NAME = "Fibre Preparing Spinning Winding Mill Scheduling Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 8151 fibre preparing, spinning and winding mill scheduling and logistics coordination, modelling crew, task, machine, shift and supply-chain records under a governor-gate" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/spinning-coord-isco-8151-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SpinningCrewMember": "entityId",
  "MillTaskRecord": "entityId",
  "WindingMachine": "entityId",
  "ShiftRoster": "entityId",
  "SupplyChainOrder": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-to-task": {
    "objectType": "MillTaskRecord",
    "primaryKey": "entityId"
  },
  "flag-machine-maintenance": {
    "objectType": "WindingMachine",
    "primaryKey": "entityId"
  },
  "close-shift-roster": {
    "objectType": "ShiftRoster",
    "primaryKey": "entityId"
  },
  "dispatch-supply-order": {
    "objectType": "SupplyChainOrder",
    "primaryKey": "entityId"
  },
  "update-task-progress": {
    "objectType": "MillTaskRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
