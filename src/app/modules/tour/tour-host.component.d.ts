import { Renderer2, ViewContainerRef } from '@angular/core';
import * as i0 from "@angular/core";
export interface TourSpot {
    left: number;
    top: number;
    width: number;
    height: number;
    radius: number;
    through: boolean;
}
export declare class TourHostComponent {
    readonly viewContainerRef: ViewContainerRef;
    readonly renderer: Renderer2;
    readonly spot: import("@angular/core").WritableSignal<TourSpot>;
    diagonal(spot: TourSpot): number;
    static ɵfac: i0.ɵɵFactoryDeclaration<TourHostComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<TourHostComponent, "tb-tour-host", never, {}, {}, never, never, false, never>;
}
