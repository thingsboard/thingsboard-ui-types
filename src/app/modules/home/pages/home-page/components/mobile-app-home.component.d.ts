import { QrCodeSettings } from '@shared/models/mobile-app.models';
import * as i0 from "@angular/core";
export declare class MobileAppHomeComponent {
    readonly card: import("@home/pages/home-page/home-cards.models").HomeCardDefinition;
    private mobileAppService;
    private utils;
    readonly settings: import("@angular/core").WritableSignal<QrCodeSettings>;
    readonly qrCode: import("@angular/core").WritableSignal<string>;
    readonly qrFailed: import("@angular/core").WritableSignal<boolean>;
    readonly state: import("@home/pages/home-page/home-load.service").HomeRead<QrCodeSettings>;
    readonly badges: import("@angular/core").Signal<boolean>;
    readonly badgesLeft: import("@angular/core").Signal<boolean>;
    readonly label: import("@angular/core").Signal<string>;
    private deepLink;
    private deepLinkTimer;
    private destroyed;
    constructor();
    read(): void;
    retryQr(): void;
    openDeepLink(): void;
    private loadDeepLink;
    static ɵfac: i0.ɵɵFactoryDeclaration<MobileAppHomeComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MobileAppHomeComponent, "tb-mobile-app-home", never, {}, {}, never, never, false, never>;
}
