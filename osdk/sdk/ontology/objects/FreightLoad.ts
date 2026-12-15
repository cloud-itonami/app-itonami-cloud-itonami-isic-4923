import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TruckUnit } from './TruckUnit.js';
import type { DeliveryRecord } from './DeliveryRecord.js';
import type { DriverAssignment } from './DriverAssignment.js';
import type { SafetyConcern } from './SafetyConcern.js';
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

export namespace FreightLoad {
  export type PropertyKeys =
    | 'assignmentId'
    | 'createdAt'
    | 'destinationFacility'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hazmatFlag'
    | 'loadId'
    | 'manifestNumber'
    | 'originFacility'
    | 'totalWeightKg'
    | 'truckId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignmentRecord: $SingleLinkAccessor<DriverAssignment>;
    readonly carryingTruck: $SingleLinkAccessor<TruckUnit>;
    readonly deliveryRecords: DeliveryRecord.ObjectSet;
    readonly safetyConcerns: SafetyConcern.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssignmentId'
     */
    readonly assignmentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationFacility'
     */
    readonly destinationFacility: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HazmatFlag'
     */
    readonly hazmatFlag: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LoadId'
     */
    readonly loadId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ManifestNumber'
     */
    readonly manifestNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OriginFacility'
     */
    readonly originFacility: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalWeightKg'
     */
    readonly totalWeightKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TruckId'
     */
    readonly truckId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FreightLoad, FreightLoad.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FreightLoad.Props = keyof FreightLoad.Props,
  > = $Osdk.Instance<FreightLoad, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FreightLoad.Props = keyof FreightLoad.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FreightLoad extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FreightLoad';
  primaryKeyApiName: 'loadId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FreightLoad.ObjectSet;
    props: FreightLoad.Props;
    linksType: FreightLoad.Links;
    strictProps: FreightLoad.StrictProps;
    requiredProps: 'loadId';
    apiName: 'FreightLoad';
    description: 'A cargo shipment assigned to a truck for road transport, containing manifest details, origin/destination, and weight specifications.';
    displayName: 'Freight Load';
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
      assignmentRecord: $ObjectMetadata.Link<DriverAssignment, false>;
      carryingTruck: $ObjectMetadata.Link<TruckUnit, false>;
      deliveryRecords: $ObjectMetadata.Link<DeliveryRecord, true>;
      safetyConcerns: $ObjectMetadata.Link<SafetyConcern, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'loadId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssignmentId'
       */
      assignmentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationFacility'
       */
      destinationFacility: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HazmatFlag'
       */
      hazmatFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LoadId'
       */
      loadId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManifestNumber'
       */
      manifestNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OriginFacility'
       */
      originFacility: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalWeightKg'
       */
      totalWeightKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TruckId'
       */
      truckId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.FreightLoad';
    status: 'ACTIVE';
    titleProperty: 'loadId';
    type: 'object';
    visibility: undefined;
  };
}

export const FreightLoad = {
  type: 'object',
  apiName: 'FreightLoad',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'loadId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FreightLoad',
  },
} satisfies FreightLoad & { internalDoNotUseMetadata: { rid: string } } as FreightLoad;
