import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagMachineMaintenance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastCalibrationAt: {
      displayName: 'LastCalibrationAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    machineLabel: {
      displayName: 'MachineLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    maintenanceDue: {
      displayName: 'MaintenanceDue';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    operatingStatus: {
      displayName: 'OperatingStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    throughputRatePerHour: {
      displayName: 'ThroughputRatePerHour';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Sets the maintenanceDue flag on a winding machine and records the calibration timestamp, gating new task assignments until resolved.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastCalibrationAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly machineLabel: ActionParam.PrimitiveType<'string'>;

    readonly maintenanceDue: ActionParam.PrimitiveType<'boolean'>;

    readonly operatingStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly throughputRatePerHour: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets the maintenanceDue flag on a winding machine and records the calibration timestamp, gating new task assignments until resolved.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagMachineMaintenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagMachineMaintenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets the maintenanceDue flag on a winding machine and records the calibration timestamp, gating new task assignments until resolved.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCalibrationAt]
 * @param {ActionParam.PrimitiveType<"string">} machineLabel
 * @param {ActionParam.PrimitiveType<"boolean">} maintenanceDue
 * @param {ActionParam.PrimitiveType<"string">} [operatingStatus]
 * @param {ActionParam.PrimitiveType<"double">} throughputRatePerHour
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagMachineMaintenance extends ActionDefinition<flagMachineMaintenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagMachineMaintenance';
    description: 'Sets the maintenanceDue flag on a winding machine and records the calibration timestamp, gating new task assignments until resolved.';
    displayName: 'Flag Machine Maintenance';
    modifiedEntities: {
      WindingMachine: {
        created: true;
        modified: false;
      };
    };
    parameters: flagMachineMaintenance.ParamsDefinition;
    rid: 'ri.action.flag-machine-maintenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-machine-maintenance';

    signatures: flagMachineMaintenance.Signatures;
  };
  apiName: 'flagMachineMaintenance';
  type: 'action';
  unsanitizedApiName: 'flag-machine-maintenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagMachineMaintenance: flagMachineMaintenance = {
  apiName: 'flagMachineMaintenance',
  type: 'action',
  unsanitizedApiName: 'flag-machine-maintenance',
  osdkMetadata: $osdkMetadata,
};
