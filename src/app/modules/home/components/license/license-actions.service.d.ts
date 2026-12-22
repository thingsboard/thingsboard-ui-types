import { AddonType, SubscriptionInfo, UsageItemType } from '@shared/models/subscription.models';
import * as i0 from "@angular/core";
export declare const licenseLimitWarn: (count: number, max: number) => boolean;
export declare const licenseLimitCritical: (count: number, max: number) => boolean;
export declare const licenseMeterWidth: (count: number, max: number) => number;
export declare class LicenseActionsService {
    private store;
    private dialog;
    manageLicense(info: SubscriptionInfo): void;
    addItems(info: SubscriptionInfo, itemType: UsageItemType): void;
    addAddOn(info: SubscriptionInfo, addonType: AddonType): void;
    upgradePlanForItems(info: SubscriptionInfo, itemType: UsageItemType): void;
    upgradePlanForAddon(info: SubscriptionInfo, addonType: AddonType): void;
    private upgradePlan;
    private openPortal;
    static ɵfac: i0.ɵɵFactoryDeclaration<LicenseActionsService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<LicenseActionsService>;
}
