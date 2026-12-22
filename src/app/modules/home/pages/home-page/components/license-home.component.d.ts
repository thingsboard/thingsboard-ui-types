import { AddonType, SubscriptionInfo, UsageItemType } from '@shared/models/subscription.models';
import * as i0 from "@angular/core";
type LimitTone = 'critical' | 'near' | null;
type LimitAction = 'add' | 'upgrade' | null;
interface LicenseLimit {
    itemType: UsageItemType;
    label: string;
    used: number;
    max: number;
    percent: number;
    width: number;
    tone: LimitTone;
    action: LimitAction;
    addLabel: string;
}
interface LicenseLimitGroup {
    id: string;
    label: string;
    icon: string;
    rows: LicenseLimit[];
}
type AddonState = 'included' | 'not-included' | 'add' | 'upgrade' | 'not-in-license';
interface LicenseAddon {
    type: AddonType;
    label: string;
    state: AddonState;
}
interface LicenseOffer {
    icon: string;
    title: string;
    text: string;
}
export declare class LicenseHomeComponent {
    private adminService;
    private dateAgoPipe;
    private licenseActions;
    private aiEnabled;
    readonly pePackOffers: LicenseOffer[];
    readonly productionOffers: LicenseOffer[];
    readonly info: import("@angular/core").WritableSignal<SubscriptionInfo>;
    readonly refreshing: import("@angular/core").WritableSignal<boolean>;
    private readonly now;
    readonly card: import("@home/pages/home-page/home-cards.models").HomeCardDefinition;
    private readonly load;
    readonly state: import("@home/pages/home-page/home-load.service").HomeRead<SubscriptionInfo>;
    readonly kind: import("@angular/core").Signal<"grant" | "subscription" | "development" | "perpetual">;
    readonly markHue: import("@angular/core").Signal<boolean>;
    readonly managed: import("@angular/core").Signal<boolean>;
    readonly updatedAgo: import("@angular/core").Signal<string>;
    readonly limitGroups: import("@angular/core").Signal<LicenseLimitGroup[]>;
    readonly offer: import("@angular/core").Signal<"pe-pack" | "production">;
    readonly addons: import("@angular/core").Signal<LicenseAddon[]>;
    constructor();
    refresh(): void;
    manageLicense(): void;
    limitAction(row: LicenseLimit): void;
    addonAction(addon: LicenseAddon): void;
    addProfessionalPack(): void;
    seePlans(): void;
    private limit;
    private addon;
    static ɵfac: i0.ɵɵFactoryDeclaration<LicenseHomeComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<LicenseHomeComponent, "tb-license-home", never, {}, {}, never, never, false, never>;
}
export {};
