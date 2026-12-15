import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace resolveSafetyConcern {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    concernId: {
      displayName: 'ConcernId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    concernType: {
      displayName: 'ConcernType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flaggedAt: {
      displayName: 'FlaggedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
      nullable: true;
      type: 'string';
    };
    relatedLoadId: {
      displayName: 'RelatedLoadId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    relatedTruckId: {
      displayName: 'RelatedTruckId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    resolved: {
      displayName: 'Resolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    severity: {
      displayName: 'Severity';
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
  };

  /**
   * Mark a previously flagged safety concern as resolved after corrective action has been taken.
   */
  export interface Params {
    readonly concernId: ActionParam.PrimitiveType<'string'>;

    readonly concernType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flaggedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly loadId?: ActionParam.PrimitiveType<'string'> | null;

    readonly relatedLoadId: ActionParam.PrimitiveType<'string'>;

    readonly relatedTruckId?: ActionParam.PrimitiveType<'string'> | null;

    readonly resolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly severity: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a previously flagged safety concern as resolved after corrective action has been taken.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: resolveSafetyConcern.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<resolveSafetyConcern.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a previously flagged safety concern as resolved after corrective action has been taken.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} concernId
 * @param {ActionParam.PrimitiveType<"string">} concernType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [flaggedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [loadId]
 * @param {ActionParam.PrimitiveType<"string">} relatedLoadId
 * @param {ActionParam.PrimitiveType<"string">} [relatedTruckId]
 * @param {ActionParam.PrimitiveType<"boolean">} [resolved]
 * @param {ActionParam.PrimitiveType<"string">} severity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface resolveSafetyConcern extends ActionDefinition<resolveSafetyConcern.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'resolveSafetyConcern';
    description: 'Mark a previously flagged safety concern as resolved after corrective action has been taken.';
    displayName: 'Resolve Safety Concern';
    modifiedEntities: {
      SafetyConcern: {
        created: true;
        modified: false;
      };
    };
    parameters: resolveSafetyConcern.ParamsDefinition;
    rid: 'ri.action.resolve-safety-concern';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'resolve-safety-concern';

    signatures: resolveSafetyConcern.Signatures;
  };
  apiName: 'resolveSafetyConcern';
  type: 'action';
  unsanitizedApiName: 'resolve-safety-concern';
  osdkMetadata: typeof $osdkMetadata;
}

export const resolveSafetyConcern: resolveSafetyConcern = {
  apiName: 'resolveSafetyConcern',
  type: 'action',
  unsanitizedApiName: 'resolve-safety-concern',
  osdkMetadata: $osdkMetadata,
};
