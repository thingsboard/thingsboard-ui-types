import { WritableSignal } from '@angular/core';
import { EntityType } from '@shared/models/entity-type.models';
import { FeaturesInfo } from '@shared/models/settings.models';
import * as i0 from "@angular/core";
interface InstallCount {
    label: string;
    entityType: EntityType;
    link?: string;
    count: WritableSignal<number | null>;
}
export declare class InstallItemsHomeComponent {
    withFeatures: import("@angular/core").InputSignal<boolean>;
    readonly card: import("@home/pages/home-page/home-cards.models").HomeCardDefinition;
    readonly counts: InstallCount[];
    private readonly featuresInfo;
    readonly features: import("@angular/core").Signal<{
        on: boolean;
        label: string;
        key: keyof FeaturesInfo;
        link: string;
    }[]>;
    readonly loaded: import("@angular/core").Signal<boolean>;
    readonly configured: import("@angular/core").Signal<number>;
    readonly ready: import("@angular/core").Signal<boolean>;
    private readonly adminService;
    private readonly homeCounts;
    private readonly destroyRef;
    constructor();
    retry(): void;
    private watchCounts;
    static ɵfac: i0.ɵɵFactoryDeclaration<InstallItemsHomeComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<InstallItemsHomeComponent, "tb-install-items-home", never, { "withFeatures": { "alias": "withFeatures"; "required": false; "isSignal": true; }; }, {}, never, never, false, never>;
}
export {};
