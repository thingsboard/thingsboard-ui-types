import { EntityType } from '@shared/models/entity-type.models';
import { HomeCardId } from '@shared/models/user-settings.models';
import * as i0 from "@angular/core";
export declare class HomePermissionsService {
    private userPermissions;
    private store;
    get tenantAdmin(): boolean;
    canReadEntities(entityType: EntityType): boolean;
    canReadAllEntities(entityType: EntityType): boolean;
    canCreateEntities(entityType: EntityType): boolean;
    entitiesLink(entityType: EntityType): string | null;
    entityDetailsLink(entityType: EntityType, id: string): string | null;
    canReadAlarms(): boolean;
    canWriteAlarms(): boolean;
    canReadAlarmRules(): boolean;
    canAddAlarmRules(): boolean;
    canUseIotHub(): boolean;
    canReadApiUsage(): boolean;
    canReadUsageInfo(): boolean;
    canReadMobileAppSettings(): boolean;
    canGetStarted(): boolean;
    cardAvailable(id: HomeCardId): boolean;
    static ɵfac: i0.ɵɵFactoryDeclaration<HomePermissionsService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<HomePermissionsService>;
}
