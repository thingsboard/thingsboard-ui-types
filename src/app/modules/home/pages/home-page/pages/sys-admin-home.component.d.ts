import { HomeCardId } from '@shared/models/user-settings.models';
import * as i0 from "@angular/core";
export declare class SysAdminHomeComponent {
    readonly HomeCardId: typeof HomeCardId;
    private readonly store;
    private readonly settings;
    private readonly mobileQrEnabled;
    private readonly getStartedPlace;
    readonly getStartedShown: import("@angular/core").Signal<boolean>;
    readonly cards: import("@angular/core").Signal<HomeCardId[]>;
    readonly mainCards: import("@angular/core").Signal<HomeCardId[]>;
    readonly sideCards: import("@angular/core").Signal<HomeCardId[]>;
    constructor();
    private available;
    private shown;
    static ɵfac: i0.ɵɵFactoryDeclaration<SysAdminHomeComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SysAdminHomeComponent, "tb-sys-admin-home", never, {}, {}, never, never, false, never>;
}
