import { UpdateMessage } from '@shared/models/settings.models';
import * as i0 from "@angular/core";
export declare class ProductReleaseHomeComponent {
    private translate;
    private toast;
    private sysAdminHome;
    readonly update: import("@angular/core").WritableSignal<UpdateMessage>;
    readonly shown: import("@angular/core").Signal<boolean>;
    constructor();
    hide(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ProductReleaseHomeComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ProductReleaseHomeComponent, "tb-product-release-home", never, {}, {}, never, never, false, never>;
}
