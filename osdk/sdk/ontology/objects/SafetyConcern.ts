import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FreightLoad } from './FreightLoad.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SafetyConcern {
  export type PropertyKeys =
    | 'concernId'
    | 'concernType'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'flaggedAt'
    | 'governanceStatus'
    | 'loadId'
    | 'relatedLoadId'
    | 'relatedTruckId'
    | 'resolved'
    | 'severity'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly concernedLoad: $SingleLinkAccessor<FreightLoad>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConcernId'
     */
    readonly concernId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ConcernType'
     */
    readonly concernType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FlaggedAt'
     */
    readonly flaggedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LoadId'
     */
    readonly loadId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RelatedLoadId'
     */
    readonly relatedLoadId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RelatedTruckId'
     */
    readonly relatedTruckId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Resolved'
     */
    readonly resolved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Severity'
     */
    readonly severity: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SafetyConcern, SafetyConcern.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SafetyConcern.Props = keyof SafetyConcern.Props,
  > = $Osdk.Instance<SafetyConcern, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SafetyConcern.Props = keyof SafetyConcern.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SafetyConcern extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SafetyConcern';
  primaryKeyApiName: 'concernId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SafetyConcern.ObjectSet;
    props: SafetyConcern.Props;
    linksType: SafetyConcern.Links;
    strictProps: SafetyConcern.StrictProps;
    requiredProps: 'concernId';
    apiName: 'SafetyConcern';
    description: 'A flagged safety or compliance concern related to a load, driver, or truck, including hazmat and hours-of-service violations.';
    displayName: 'Safety Concern';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      concernedLoad: $ObjectMetadata.Link<FreightLoad, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'concernId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConcernId'
       */
      concernId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConcernType'
       */
      concernType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FlaggedAt'
       */
      flaggedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LoadId'
       */
      loadId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RelatedLoadId'
       */
      relatedLoadId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RelatedTruckId'
       */
      relatedTruckId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Resolved'
       */
      resolved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Severity'
       */
      severity: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SafetyConcern';
    status: 'ACTIVE';
    titleProperty: 'concernId';
    type: 'object';
    visibility: undefined;
  };
}

export const SafetyConcern = {
  type: 'object',
  apiName: 'SafetyConcern',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'concernId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SafetyConcern',
  },
} satisfies SafetyConcern & { internalDoNotUseMetadata: { rid: string } } as SafetyConcern;
