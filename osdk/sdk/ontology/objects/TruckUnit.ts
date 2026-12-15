import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FreightLoad } from './FreightLoad.js';
import type { MaintenanceOrder } from './MaintenanceOrder.js';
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

export namespace TruckUnit {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'licensePlate'
    | 'maintenanceDueDate'
    | 'maxPayloadKg'
    | 'odometerKm'
    | 'operationalStatus'
    | 'truckId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly carriedLoads: FreightLoad.ObjectSet;
    readonly maintenanceOrders: MaintenanceOrder.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LicensePlate'
     */
    readonly licensePlate: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaintenanceDueDate'
     */
    readonly maintenanceDueDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxPayloadKg'
     */
    readonly maxPayloadKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OdometerKm'
     */
    readonly odometerKm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationalStatus'
     */
    readonly operationalStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TruckId'
     */
    readonly truckId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<TruckUnit, TruckUnit.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TruckUnit.Props = keyof TruckUnit.Props,
  > = $Osdk.Instance<TruckUnit, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TruckUnit.Props = keyof TruckUnit.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TruckUnit extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TruckUnit';
  primaryKeyApiName: 'truckId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TruckUnit.ObjectSet;
    props: TruckUnit.Props;
    linksType: TruckUnit.Links;
    strictProps: TruckUnit.StrictProps;
    requiredProps: 'truckId';
    apiName: 'TruckUnit';
    description: 'A registered truck in the fleet with maintenance status, capacity limits, and operational readiness tracking.';
    displayName: 'Truck Unit';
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
      carriedLoads: $ObjectMetadata.Link<FreightLoad, true>;
      maintenanceOrders: $ObjectMetadata.Link<MaintenanceOrder, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'truckId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LicensePlate'
       */
      licensePlate: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaintenanceDueDate'
       */
      maintenanceDueDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxPayloadKg'
       */
      maxPayloadKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OdometerKm'
       */
      odometerKm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationalStatus'
       */
      operationalStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TruckId'
       */
      truckId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.TruckUnit';
    status: 'ACTIVE';
    titleProperty: 'truckId';
    type: 'object';
    visibility: undefined;
  };
}

export const TruckUnit = {
  type: 'object',
  apiName: 'TruckUnit',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'truckId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TruckUnit',
  },
} satisfies TruckUnit & { internalDoNotUseMetadata: { rid: string } } as TruckUnit;
