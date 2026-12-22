import { Authority } from '@shared/models/authority.enum';
import { HomeDashboard } from '@shared/models/dashboard.models';
import * as i0 from "@angular/core";
export declare class HomePageComponent {
    readonly Authority: typeof Authority;
    readonly authenticated: import("@angular/core").Signal<boolean>;
    readonly homeDashboard: HomeDashboard;
    readonly authority: Authority;
    readonly aiSky: boolean;
    readonly tenantBrand: boolean;
    static ɵfac: i0.ɵɵFactoryDeclaration<HomePageComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<HomePageComponent, "tb-home-page", never, {}, {}, never, never, false, never>;
}
