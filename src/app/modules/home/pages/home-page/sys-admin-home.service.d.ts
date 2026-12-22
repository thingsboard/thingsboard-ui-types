import { Observable } from 'rxjs';
import { FeaturesInfo, UpdateMessage } from '@shared/models/settings.models';
import * as i0 from "@angular/core";
export declare class SysAdminHomeService {
    private adminService;
    readonly featuresInfo$: Observable<FeaturesInfo | null>;
    private load;
    private lastUpdate;
    readonly update$: Observable<UpdateMessage | null>;
    readonly hiddenRelease: import("@angular/core").WritableSignal<string>;
    private keptUpdate;
    setHiddenRelease(version: string | null): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<SysAdminHomeService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<SysAdminHomeService>;
}
