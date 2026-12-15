import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchLoadToTruck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignmentId: {
      displayName: 'AssignmentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationFacility: {
      displayName: 'DestinationFacility';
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
    hazmatFlag: {
      displayName: 'HazmatFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    loadId: {
      displayName: 'LoadId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    manifestNumber: {
      displayName: 'ManifestNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    originFacility: {
      displayName: 'OriginFacility';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalWeightKg: {
      displayName: 'TotalWeightKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    truckId: {
      displayName: 'TruckId';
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
   * Assign a freight load to an available truck and create a driver assignment for the dispatch run.
   */
  export interface Params {
    readonly assignmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationFacility: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazmatFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly loadId: ActionParam.PrimitiveType<'string'>;

    readonly manifestNumber: ActionParam.PrimitiveType<'string'>;

    readonly originFacility: ActionParam.PrimitiveType<'string'>;

    readonly totalWeightKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly truckId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assign a freight load to an available truck and create a driver assignment for the dispatch run.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchLoadToTruck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchLoadToTruck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assign a freight load to an available truck and create a driver assignment for the dispatch run.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assignmentId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationFacility
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hazmatFlag]
 * @param {ActionParam.PrimitiveType<"string">} loadId
 * @param {ActionParam.PrimitiveType<"string">} manifestNumber
 * @param {ActionParam.PrimitiveType<"string">} originFacility
 * @param {ActionParam.PrimitiveType<"double">} [totalWeightKg]
 * @param {ActionParam.PrimitiveType<"string">} [truckId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchLoadToTruck extends ActionDefinition<dispatchLoadToTruck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchLoadToTruck';
    description: 'Assign a freight load to an available truck and create a driver assignment for the dispatch run.';
    displayName: 'Dispatch Load to Truck';
    modifiedEntities: {
      FreightLoad: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchLoadToTruck.ParamsDefinition;
    rid: 'ri.action.dispatch-load-to-truck';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-load-to-truck';

    signatures: dispatchLoadToTruck.Signatures;
  };
  apiName: 'dispatchLoadToTruck';
  type: 'action';
  unsanitizedApiName: 'dispatch-load-to-truck';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchLoadToTruck: dispatchLoadToTruck = {
  apiName: 'dispatchLoadToTruck',
  type: 'action',
  unsanitizedApiName: 'dispatch-load-to-truck',
  osdkMetadata: $osdkMetadata,
};
