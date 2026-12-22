import { HomeCardId } from '@shared/models/user-settings.models';
import * as i0 from "@angular/core";
export declare class TenantAdminHomeComponent {
    readonly HomeCardId: typeof HomeCardId;
    private readonly store;
    private readonly permissions;
    private readonly mobileQrEnabled;
    private readonly mainCardIds;
    private readonly sideCardIds;
    readonly cards: import("@angular/core").Signal<HomeCardId[]>;
    readonly aiAvailable: boolean;
    private settings;
    private readonly shownMainCards;
    private readonly shownSideCards;
    readonly mainCards: import("@angular/core").Signal<HomeCardId[]>;
    readonly sideCards: import("@angular/core").Signal<HomeCardId[]>;
    static ɵfac: i0.ɵɵFactoryDeclaration<TenantAdminHomeComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<TenantAdminHomeComponent, "tb-tenant-admin-home", never, {}, {}, never, never, false, never>;
}
