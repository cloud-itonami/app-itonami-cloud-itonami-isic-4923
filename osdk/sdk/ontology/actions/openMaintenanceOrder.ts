import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openMaintenanceOrder {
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
    estimatedCostYen: {
      displayName: 'EstimatedCostYen';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    issueDescription: {
      displayName: 'IssueDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    openedAt: {
      displayName: 'OpenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    truckId: {
      displayName: 'TruckId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    vendorId: {
      displayName: 'VendorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create a new maintenance work order for a truck, specifying vendor, issue description, and estimated cost.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedCostYen?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issueDescription: ActionParam.PrimitiveType<'string'>;

    readonly openedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly orderId: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly truckId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vendorId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new maintenance work order for a truck, specifying vendor, issue description, and estimated cost.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openMaintenanceOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openMaintenanceOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new maintenance work order for a truck, specifying vendor, issue description, and estimated cost.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} [estimatedCostYen]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} issueDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [openedAt]
 * @param {ActionParam.PrimitiveType<"string">} orderId
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"string">} truckId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vendorId
 */
export interface openMaintenanceOrder extends ActionDefinition<openMaintenanceOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openMaintenanceOrder';
    description: 'Create a new maintenance work order for a truck, specifying vendor, issue description, and estimated cost.';
    displayName: 'Open Maintenance Order';
    modifiedEntities: {
      MaintenanceOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: openMaintenanceOrder.ParamsDefinition;
    rid: 'ri.action.open-maintenance-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-maintenance-order';

    signatures: openMaintenanceOrder.Signatures;
  };
  apiName: 'openMaintenanceOrder';
  type: 'action';
  unsanitizedApiName: 'open-maintenance-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const openMaintenanceOrder: openMaintenanceOrder = {
  apiName: 'openMaintenanceOrder',
  type: 'action',
  unsanitizedApiName: 'open-maintenance-order',
  osdkMetadata: $osdkMetadata,
};
