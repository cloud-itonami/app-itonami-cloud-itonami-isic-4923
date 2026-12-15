export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4923" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-492-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.roadfreightdispatch" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4923" as const;
export const ONTOLOGY_DISPLAY_NAME = "Road Freight Dispatch Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for trucking dispatch, fleet maintenance, load safety, and delivery coordination in ISIC Rev.5 4923 road freight transport operations." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/road-freight-dispatch-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FreightLoad": "loadId",
  "TruckUnit": "truckId",
  "DeliveryRecord": "deliveryId",
  "DriverAssignment": "assignmentId",
  "MaintenanceOrder": "orderId",
  "SafetyConcern": "concernId"
} as const;
export const ACTION_BINDINGS = {
  "dispatch-load-to-truck": {
    "objectType": "FreightLoad",
    "primaryKey": "loadId"
  },
  "complete-delivery": {
    "objectType": "DeliveryRecord",
    "primaryKey": "deliveryId"
  },
  "open-maintenance-order": {
    "objectType": "MaintenanceOrder",
    "primaryKey": "orderId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
