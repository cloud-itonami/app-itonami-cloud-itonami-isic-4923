import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeDelivery {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveredAt: {
      displayName: 'DeliveredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveryId: {
      displayName: 'DeliveryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    driverId: {
      displayName: 'DriverId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    exceptionCode: {
      displayName: 'ExceptionCode';
      multiplicity: false;
      nullable: true;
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
    loadId: {
      displayName: 'LoadId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proofOfDeliveryUrl: {
      displayName: 'ProofOfDeliveryUrl';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Mark a delivery record as completed with timestamp, proof-of-delivery reference, and any exception codes.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryId: ActionParam.PrimitiveType<'string'>;

    readonly driverId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly exceptionCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly loadId: ActionParam.PrimitiveType<'string'>;

    readonly proofOfDeliveryUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a delivery record as completed with timestamp, proof-of-delivery reference, and any exception codes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeDelivery.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeDelivery.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a delivery record as completed with timestamp, proof-of-delivery reference, and any exception codes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} deliveredAt
 * @param {ActionParam.PrimitiveType<"string">} deliveryId
 * @param {ActionParam.PrimitiveType<"string">} driverId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [exceptionCode]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} loadId
 * @param {ActionParam.PrimitiveType<"string">} [proofOfDeliveryUrl]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeDelivery extends ActionDefinition<completeDelivery.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeDelivery';
    description: 'Mark a delivery record as completed with timestamp, proof-of-delivery reference, and any exception codes.';
    displayName: 'Complete Delivery';
    modifiedEntities: {
      DeliveryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: completeDelivery.ParamsDefinition;
    rid: 'ri.action.complete-delivery';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-delivery';

    signatures: completeDelivery.Signatures;
  };
  apiName: 'completeDelivery';
  type: 'action';
  unsanitizedApiName: 'complete-delivery';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeDelivery: completeDelivery = {
  apiName: 'completeDelivery',
  type: 'action',
  unsanitizedApiName: 'complete-delivery',
  osdkMetadata: $osdkMetadata,
};
