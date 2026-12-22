import { FeaturesInfo } from '@shared/models/settings.models';
import * as i0 from "@angular/core";
type SysAdminStepKey = 'tenant' | 'email' | 'sms' | 'wl' | '2fa' | 'oauth' | 'slack';
export interface SysAdminStep {
    key: SysAdminStepKey;
    needed: boolean;
    link: string;
    queryParams?: Record<string, string>;
    guide: string;
    feature?: keyof FeaturesInfo;
}
export type StepState = 'done' | 'skipped' | 'todo';
export declare class GetStartedSysAdminHomeComponent {
    readonly card: import("@home/pages/home-page/home-cards.models").HomeCardDefinition;
    readonly total: number;
    readonly groups: {
        label: string;
        steps: SysAdminStep[];
    }[];
    private store;
    private translate;
    private userSettingsService;
    private readonly docs;
    private readonly tenants;
    private readonly features;
    private readonly skipped;
    private readonly selected;
    readonly loaded: import("@angular/core").Signal<boolean>;
    private readonly load;
    private readonly fresh;
    readonly reading: import("@angular/core").Signal<boolean>;
    readonly failed: import("@angular/core").WritableSignal<boolean>;
    readonly canSkip: import("@angular/core").Signal<boolean>;
    readonly readAt: import("@angular/core").WritableSignal<number>;
    private readonly adminService;
    private readonly homeCounts;
    readonly states: import("@angular/core").Signal<Record<SysAdminStepKey, StepState>>;
    readonly doneCount: import("@angular/core").Signal<number>;
    readonly progress: import("@angular/core").Signal<any>;
    readonly finished: import("@angular/core").Signal<boolean>;
    readonly open: import("@angular/core").Signal<SysAdminStep>;
    readonly tenantCount: import("@angular/core").Signal<number>;
    constructor();
    read(): void;
    state(step: SysAdminStep): StepState;
    number(step: SysAdminStep): number;
    docUrl(step: SysAdminStep): string;
    toggle(step: SysAdminStep): void;
    skip(step: SysAdminStep): void;
    private readSkipped;
    private setFeatures;
    private markFresh;
    close(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<GetStartedSysAdminHomeComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<GetStartedSysAdminHomeComponent, "tb-get-started-sys-admin-home", never, {}, {}, never, never, false, never>;
}
export {};
