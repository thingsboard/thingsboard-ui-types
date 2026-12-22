import { BaseData } from '@shared/models/base-data';
import { EntityType } from '@shared/models/entity-type.models';
export interface WidgetInstalledItemDescriptor {
    type: 'WIDGET';
    widgetTypeId: {
        id: string;
    };
}
export interface CalculatedFieldInstalledItemDescriptor {
    type: 'CALCULATED_FIELD';
    calculatedFieldId: {
        id: string;
    };
    entityId: {
        entityType: string;
        id: string;
    };
}
export interface AlarmRuleInstalledItemDescriptor {
    type: 'ALARM_RULE';
    calculatedFieldId: {
        id: string;
    };
    entityId: {
        entityType: string;
        id: string;
    };
}
export interface RuleChainInstalledItemDescriptor {
    type: 'RULE_CHAIN';
    ruleChainId: {
        id: string;
    };
}
export interface DeviceInstalledItemDescriptor {
    type: 'DEVICE';
    createdEntityIds?: {
        entityType: string;
        id: string;
    }[];
    usedExistingEntityIds?: {
        entityType: string;
        id: string;
    }[];
    dashboardId?: {
        id: string;
    };
    selectedInstallMethod?: string;
    installState?: Record<string, any>;
}
/** An entity of an installed device package as the server finds it before an update. */
export interface DevicePackageEntityState {
    stepName: string;
    entityId: {
        entityType: string;
        id: string;
    };
    exists: boolean;
    version?: number;
    modified?: boolean | null;
    shared: boolean;
}
/** A step of a device package install or update, with its entity resolved from the template of the version being installed. */
export interface DevicePackageStep {
    name: string;
    type: string;
    action: 'KEEP' | 'OVERWRITE' | 'CREATE';
    entityId?: string;
    expectedVersion?: number;
    confirmed?: boolean;
    entity?: any;
    credentials?: any;
    serverAttributes?: any;
    sharedAttributes?: any;
    resolution?: string;
    id?: string;
    metadata?: Record<string, string | null>;
    defaultConverter?: boolean;
}
export interface DevicePackageRequest {
    versionId: string;
    fromVersionId?: string;
    selectedInstallMethod?: string;
    installState: Record<string, any>;
    steps: DevicePackageStep[];
    customerId?: string;
    entityGroupId?: string;
}
/** All of the request was applied, or none of it: failedStep is the install state key of the step that failed, if one did. */
export interface DevicePackageResult {
    success: boolean;
    errorMessage?: string;
    failedStep?: string;
    descriptor?: DeviceInstalledItemDescriptor;
    outputs?: Record<string, any>;
}
export interface SolutionTemplateInstalledItemDescriptor {
    type: 'SOLUTION_TEMPLATE';
    createdEntityIds: {
        entityType: string;
        id: string;
    }[];
    dashboardGroupId: {
        id: string;
    };
    dashboardId: {
        id: string;
    };
    publicId: {
        id: string;
    };
    mainDashboardPublic: boolean;
    details: string;
}
export type IotHubInstalledItemDescriptor = WidgetInstalledItemDescriptor | CalculatedFieldInstalledItemDescriptor | AlarmRuleInstalledItemDescriptor | RuleChainInstalledItemDescriptor | DeviceInstalledItemDescriptor | SolutionTemplateInstalledItemDescriptor;
export interface InstallItemVersionResult {
    success: boolean;
    errorMessage: string;
    descriptor: IotHubInstalledItemDescriptor;
}
export declare enum InstallPlanEntryStatus {
    WILL_INSTALL = "WILL_INSTALL",
    ALREADY_INSTALLED = "ALREADY_INSTALLED",
    MISSING = "MISSING"
}
export interface InstallPlanEntry {
    itemId: string;
    versionId: string;
    name: string;
    type: string;
    version: string;
    status: InstallPlanEntryStatus;
    root: boolean;
    errorMessage?: string;
}
export interface InstallPlan {
    rootVersionId: string;
    entries: InstallPlanEntry[];
}
export interface InstallPlanResult {
    success: boolean;
    rolledBack: boolean;
    errorMessage?: string;
    rootDescriptor?: IotHubInstalledItemDescriptor;
    entries: InstallPlanEntry[];
    missingItemIds: string[];
}
export interface UpdateItemVersionResult {
    success: boolean;
    entityModified: boolean;
    errorMessage: string;
    descriptor: IotHubInstalledItemDescriptor;
}
export interface ItemPublishedVersionInfo {
    itemId: string;
    publishedVersionId: string;
    publishedVersion: string;
}
/** An entity that deleting an installed item keeps. */
export interface IotHubKeptEntity {
    entityId: {
        id: string;
        entityType: string;
    };
    name: string;
}
export interface IotHubInstalledItemKeptEntities {
    entities: IotHubKeptEntity[];
    usedByItemsCount: number;
    usedExistingCount: number;
    referencedEntities?: IotHubKeptEntity[];
}
export interface IotHubInstalledItem extends BaseData<{
    id: string;
}> {
    itemId: string;
    itemVersionId: string;
    itemName: string;
    itemType: string;
    version: string;
    descriptor: IotHubInstalledItemDescriptor;
}
/** The entity the Open action of an installed item opens, and its URL. */
export declare const getInstalledItemTarget: (descriptor?: IotHubInstalledItemDescriptor) => {
    url: string;
    entityType: EntityType;
} | null;
export declare const getInstalledItemUrl: (descriptor?: IotHubInstalledItemDescriptor) => string | null;
