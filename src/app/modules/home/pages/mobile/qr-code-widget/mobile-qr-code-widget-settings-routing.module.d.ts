import { ResolveFn, Routes } from '@angular/router';
import { QrCodeSettings } from '@shared/models/mobile-app.models';
import { LoginWhiteLabelingParams } from '@shared/models/white-labeling.models';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
export declare const qrCodeWidgetSettingsResolver: ResolveFn<{
    mobileAppSettings: QrCodeSettings;
    loginWhiteLabelParams: LoginWhiteLabelingParams;
}>;
export declare const qrCodeWidgetRoutes: Routes;
export declare class MobileQrCodeWidgetSettingsRoutingModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MobileQrCodeWidgetSettingsRoutingModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MobileQrCodeWidgetSettingsRoutingModule, never, [typeof i1.RouterModule], [typeof i1.RouterModule]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MobileQrCodeWidgetSettingsRoutingModule>;
}
