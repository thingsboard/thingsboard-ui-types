import { HomeCardId } from '@shared/models/user-settings.models';
import * as i0 from "@angular/core";
export declare class CustomerUserHomeComponent {
    readonly HomeCardId: typeof HomeCardId;
    private readonly permissions;
    private readonly mainCardIds;
    private readonly sideCardIds;
    readonly cards: HomeCardId[];
    private settings;
    private readonly shownMainCards;
    private readonly shownSideCards;
    readonly mainCards: import("@angular/core").Signal<HomeCardId[]>;
    readonly sideCards: import("@angular/core").Signal<HomeCardId[]>;
    static ɵfac: i0.ɵɵFactoryDeclaration<CustomerUserHomeComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<CustomerUserHomeComponent, "tb-customer-user-home", never, {}, {}, never, never, false, never>;
}
