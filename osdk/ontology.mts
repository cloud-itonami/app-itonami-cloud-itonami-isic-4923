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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4923 under ADR-2608130100 and ADR-0093.",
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

export const objFreightLoad = defineObject({
  apiName: "FreightLoad",
  displayName: "Freight Load",
  pluralDisplayName: "Freight Loads",
  description: "A cargo shipment assigned to a truck for road transport, containing manifest details, origin/destination, and weight specifications.",
  primaryKeyPropertyApiName: "loadId",
  titlePropertyApiName: "loadId",
  implementsInterfaces: interfaceMapping,
  properties: {
    loadId: str(),
    manifestNumber: str(),
    originFacility: str(),
    destinationFacility: str(),
    totalWeightKg: dbl(),
    hazmatFlag: bool(),
    truckId: str(),
    assignmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTruckUnit = defineObject({
  apiName: "TruckUnit",
  displayName: "Truck Unit",
  pluralDisplayName: "Truck Units",
  description: "A registered truck in the fleet with maintenance status, capacity limits, and operational readiness tracking.",
  primaryKeyPropertyApiName: "truckId",
  titlePropertyApiName: "truckId",
  implementsInterfaces: interfaceMapping,
  properties: {
    truckId: str(),
    licensePlate: str(),
    maxPayloadKg: dbl(),
    maintenanceDueDate: ts(),
    operationalStatus: str(),
    odometerKm: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryRecord = defineObject({
  apiName: "DeliveryRecord",
  displayName: "Delivery Record",
  pluralDisplayName: "Delivery Records",
  description: "A logged delivery event confirming cargo arrival, including proof-of-delivery details and time-stamped completion.",
  primaryKeyPropertyApiName: "deliveryId",
  titlePropertyApiName: "deliveryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    deliveryId: str(),
    loadId: str(),
    driverId: str(),
    deliveredAt: ts(),
    proofOfDeliveryUrl: str(),
    exceptionCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDriverAssignment = defineObject({
  apiName: "DriverAssignment",
  displayName: "Driver Assignment",
  pluralDisplayName: "Driver Assignments",
  description: "An assignment linking a driver to a specific truck and load for a dispatch run, tracking hours-of-service compliance.",
  primaryKeyPropertyApiName: "assignmentId",
  titlePropertyApiName: "assignmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assignmentId: str(),
    driverId: str(),
    truckId: str(),
    loadId: str(),
    hoursOfServiceUsed: dbl(),
    hoursOfServiceRemaining: dbl(),
    assignedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceOrder = defineObject({
  apiName: "MaintenanceOrder",
  displayName: "Maintenance Order",
  pluralDisplayName: "Maintenance Orders",
  description: "A fleet maintenance work order for a truck, coordinating with registered vendors and tracking repair progress.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    truckId: str(),
    vendorId: str(),
    issueDescription: str(),
    estimatedCostYen: dbl(),
    status: str(),
    openedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "A flagged safety or compliance concern related to a load, driver, or truck, including hazmat and hours-of-service violations.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    concernType: str(),
    severity: str(),
    relatedLoadId: str(),
    relatedTruckId: str(),
    flaggedAt: ts(),
    resolved: bool(),
    loadId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTruckCarriesLoad = defineLink({
  apiName: "truckCarriesLoad",
  one: {
    object: objTruckUnit,
    metadata: {
      apiName: "carriedLoads",
      displayName: "carriedLoads",
      pluralDisplayName: "carriedLoads",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFreightLoad,
    metadata: {
      apiName: "carryingTruck",
      displayName: "carryingTruck",
      pluralDisplayName: "carryingTruck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "truckId",
});

export const linkLoadHasDelivery = defineLink({
  apiName: "loadHasDelivery",
  one: {
    object: objFreightLoad,
    metadata: {
      apiName: "deliveryRecords",
      displayName: "deliveryRecords",
      pluralDisplayName: "deliveryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryRecord,
    metadata: {
      apiName: "parentLoad",
      displayName: "parentLoad",
      pluralDisplayName: "parentLoad",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "loadId",
});

export const linkDriverAssignedToLoad = defineLink({
  apiName: "driverAssignedToLoad",
  one: {
    object: objDriverAssignment,
    metadata: {
      apiName: "assignedLoads",
      displayName: "assignedLoads",
      pluralDisplayName: "assignedLoads",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFreightLoad,
    metadata: {
      apiName: "assignmentRecord",
      displayName: "assignmentRecord",
      pluralDisplayName: "assignmentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assignmentId",
});

export const linkTruckHasMaintenance = defineLink({
  apiName: "truckHasMaintenance",
  one: {
    object: objTruckUnit,
    metadata: {
      apiName: "maintenanceOrders",
      displayName: "maintenanceOrders",
      pluralDisplayName: "maintenanceOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceOrder,
    metadata: {
      apiName: "servicedTruck",
      displayName: "servicedTruck",
      pluralDisplayName: "servicedTruck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "truckId",
});

export const linkLoadHasSafetyConcern = defineLink({
  apiName: "loadHasSafetyConcern",
  one: {
    object: objFreightLoad,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcern,
    metadata: {
      apiName: "concernedLoad",
      displayName: "concernedLoad",
      pluralDisplayName: "concernedLoad",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "loadId",
});

export const actionDispatchLoadToTruck = defineCreateObjectAction({
  objectType: objFreightLoad,
  apiName: "dispatch-load-to-truck",
  displayName: "Dispatch Load to Truck",
  description: "Assign a freight load to an available truck and create a driver assignment for the dispatch run.",
  status: "active",
  parameterConfiguration: {
    loadId: reqStr(),
    manifestNumber: reqStr(),
    originFacility: reqStr(),
    destinationFacility: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteDelivery = defineCreateObjectAction({
  objectType: objDeliveryRecord,
  apiName: "complete-delivery",
  displayName: "Complete Delivery",
  description: "Mark a delivery record as completed with timestamp, proof-of-delivery reference, and any exception codes.",
  status: "active",
  parameterConfiguration: {
    deliveryId: reqStr(),
    loadId: reqStr(),
    driverId: reqStr(),
    deliveredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenMaintenanceOrder = defineCreateObjectAction({
  objectType: objMaintenanceOrder,
  apiName: "open-maintenance-order",
  displayName: "Open Maintenance Order",
  description: "Create a new maintenance work order for a truck, specifying vendor, issue description, and estimated cost.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    truckId: reqStr(),
    vendorId: reqStr(),
    issueDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Raise a safety or compliance concern against a load, truck, or driver with severity classification.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    concernType: reqStr(),
    severity: reqStr(),
    relatedLoadId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "resolve-safety-concern",
  displayName: "Resolve Safety Concern",
  description: "Mark a previously flagged safety concern as resolved after corrective action has been taken.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    concernType: reqStr(),
    severity: reqStr(),
    relatedLoadId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
