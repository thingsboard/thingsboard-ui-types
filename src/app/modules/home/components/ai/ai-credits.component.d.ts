import { OnDestroy } from '@angular/core';
import * as i0 from "@angular/core";
export declare class AiCreditsComponent implements OnDestroy {
    active: import("@angular/core").InputSignal<boolean>;
    aiCreditsCount: import("@angular/core").WritableSignal<number>;
    aiCreditsLimit: import("@angular/core").WritableSignal<number>;
    aiApiState: import("@angular/core").WritableSignal<string>;
    hasData: import("@angular/core").Signal<boolean>;
    usagePercent: import("@angular/core").Signal<number>;
    status: import("@angular/core").Signal<string>;
    over: import("@angular/core").Signal<boolean>;
    near: import("@angular/core").Signal<boolean>;
    arcDash: import("@angular/core").Signal<string>;
    private shortNumber;
    usedLabel: import("@angular/core").Signal<string>;
    maxLabel: import("@angular/core").Signal<string>;
    left: import("@angular/core").Signal<number>;
    leftLabel: import("@angular/core").Signal<string>;
    resetDate: import("@angular/core").Signal<Date>;
    private telemetryWsService;
    private zone;
    private telemetrySubscriber;
    private activeEffect;
    ngOnDestroy(): void;
    private unsubscribeFromCredits;
    private subscribeToCredits;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiCreditsComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AiCreditsComponent, "tb-ai-credits", never, { "active": { "alias": "active"; "required": false; "isSignal": true; }; }, {}, never, never, false, never>;
}
