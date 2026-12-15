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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8151 under ADR-2608130100 and ADR-0093.",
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

export const objSpinningCrewMember = defineObject({
  apiName: "SpinningCrewMember",
  displayName: "Spinning Crew Member",
  pluralDisplayName: "Spinning Crew Members",
  description: "An individual operator assigned to a fibre preparing, spinning or winding production line, tracked under ISCO-08 8151 occupational scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    iscoCode: str(),
    certificationLevel: int(),
    activeStatus: bool(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMillTaskRecord = defineObject({
  apiName: "MillTaskRecord",
  displayName: "Mill Task Record",
  pluralDisplayName: "Mill Task Records",
  description: "A discrete scheduling task assigned to a spinning or winding machine, including fibre preparation, winding or doffing operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskDescription: str(),
    priorityTier: int(),
    estimatedDurationMinutes: int(),
    completionRatio: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWindingMachine = defineObject({
  apiName: "WindingMachine",
  displayName: "Winding Machine",
  pluralDisplayName: "Winding Machines",
  description: "A physical fibre preparing, spinning or winding machine asset tracked for maintenance, throughput and scheduling.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    machineLabel: str(),
    throughputRatePerHour: dbl(),
    maintenanceDue: bool(),
    lastCalibrationAt: ts(),
    operatingStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShiftRoster = defineObject({
  apiName: "ShiftRoster",
  displayName: "Shift Roster",
  pluralDisplayName: "Shift Rosters",
  description: "A time-bounded shift assignment linking crew members to machines and tasks for a production window.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shiftLabel: str(),
    startTimestamp: ts(),
    endTimestamp: ts(),
    crewCount: int(),
    fullyStaffed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyChainOrder = defineObject({
  apiName: "SupplyChainOrder",
  displayName: "Supply Chain Order",
  pluralDisplayName: "Supply Chain Orders",
  description: "A logistics coordination order for raw fibre input or finished yarn output, tracked through the mill scheduling pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderReference: str(),
    materialType: str(),
    quantityUnits: int(),
    unitPrice: dbl(),
    dispatchedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCrewAssignedToTask = defineLink({
  apiName: "crewAssignedToTask",
  one: {
    object: objSpinningCrewMember,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMillTaskRecord,
    metadata: {
      apiName: "assignedCrewMembers",
      displayName: "assignedCrewMembers",
      pluralDisplayName: "assignedCrewMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskRunsOnMachine = defineLink({
  apiName: "taskRunsOnMachine",
  one: {
    object: objMillTaskRecord,
    metadata: {
      apiName: "machineTasks",
      displayName: "machineTasks",
      pluralDisplayName: "machineTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWindingMachine,
    metadata: {
      apiName: "tasksOnMachine",
      displayName: "tasksOnMachine",
      pluralDisplayName: "tasksOnMachine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShiftCoversCrew = defineLink({
  apiName: "shiftCoversCrew",
  one: {
    object: objShiftRoster,
    metadata: {
      apiName: "rosterCrewMembers",
      displayName: "rosterCrewMembers",
      pluralDisplayName: "rosterCrewMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpinningCrewMember,
    metadata: {
      apiName: "shiftRosters",
      displayName: "shiftRosters",
      pluralDisplayName: "shiftRosters",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShiftSchedulesMachine = defineLink({
  apiName: "shiftSchedulesMachine",
  one: {
    object: objShiftRoster,
    metadata: {
      apiName: "rosterMachines",
      displayName: "rosterMachines",
      pluralDisplayName: "rosterMachines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWindingMachine,
    metadata: {
      apiName: "shiftRosters",
      displayName: "shiftRosters",
      pluralDisplayName: "shiftRosters",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderFeedsTask = defineLink({
  apiName: "orderFeedsTask",
  one: {
    object: objSupplyChainOrder,
    metadata: {
      apiName: "orderTasks",
      displayName: "orderTasks",
      pluralDisplayName: "orderTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMillTaskRecord,
    metadata: {
      apiName: "feedingOrders",
      displayName: "feedingOrders",
      pluralDisplayName: "feedingOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAssignCrewToTask = defineCreateObjectAction({
  objectType: objMillTaskRecord,
  apiName: "assign-crew-to-task",
  displayName: "Assign Crew to Task",
  description: "Assigns a qualified spinning crew member to a mill task record, validating certification level and shift coverage before commit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    priorityTier: reqInt(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagMachineMaintenance = defineCreateObjectAction({
  objectType: objWindingMachine,
  apiName: "flag-machine-maintenance",
  displayName: "Flag Machine Maintenance",
  description: "Sets the maintenanceDue flag on a winding machine and records the calibration timestamp, gating new task assignments until resolved.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    machineLabel: reqStr(),
    throughputRatePerHour: reqDbl(),
    maintenanceDue: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseShiftRoster = defineCreateObjectAction({
  objectType: objShiftRoster,
  apiName: "close-shift-roster",
  displayName: "Close Shift Roster",
  description: "Finalises a shift roster by recording the end timestamp, computing crew count and marking fullyStaffed status for audit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shiftLabel: reqStr(),
    startTimestamp: reqTs(),
    endTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyChainOrder,
  apiName: "dispatch-supply-order",
  displayName: "Dispatch Supply Order",
  description: "Marks a supply chain order as dispatched, recording the dispatch timestamp and triggering downstream task creation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderReference: reqStr(),
    materialType: reqStr(),
    quantityUnits: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateTaskProgress = defineCreateObjectAction({
  objectType: objMillTaskRecord,
  apiName: "update-task-progress",
  displayName: "Update Task Progress",
  description: "Updates the completionRatio on a mill task record, advancing the scheduling pipeline through the governor-gated decide step.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    priorityTier: reqInt(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
