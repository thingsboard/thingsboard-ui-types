import { HomeCardId } from '@shared/models/user-settings.models';
import * as i0 from "@angular/core";
export declare class HomeCardsFooterComponent {
    cards: import("@angular/core").InputSignal<HomeCardId[]>;
    private store;
    private dialog;
    private settings;
    readonly hidden: import("@angular/core").Signal<import("@home/pages/home-page/home-cards.models").HomeCardDefinition[]>;
    show(id: HomeCardId): void;
    customize(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<HomeCardsFooterComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<HomeCardsFooterComponent, "tb-home-cards-footer", never, { "cards": { "alias": "cards"; "required": true; "isSignal": true; }; }, {}, never, never, false, never>;
}
