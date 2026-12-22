import { AfterViewInit, ElementRef } from '@angular/core';
import * as i0 from "@angular/core";
export declare class HomeHscrollComponent implements AfterViewInit {
    label: import("@angular/core").InputSignal<string>;
    trackRef: ElementRef<HTMLElement>;
    barRef: ElementRef<HTMLElement>;
    readonly atStart: import("@angular/core").WritableSignal<boolean>;
    readonly atEnd: import("@angular/core").WritableSignal<boolean>;
    readonly fits: import("@angular/core").WritableSignal<boolean>;
    readonly dragging: import("@angular/core").WritableSignal<boolean>;
    readonly thumbWidth: import("@angular/core").WritableSignal<number>;
    readonly thumbX: import("@angular/core").WritableSignal<number>;
    readonly arrowY: import("@angular/core").WritableSignal<number>;
    private destroyRef;
    ngAfterViewInit(): void;
    sync(): void;
    step(dir: number): void;
    press(event: PointerEvent): void;
    private layout;
    static ɵfac: i0.ɵɵFactoryDeclaration<HomeHscrollComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<HomeHscrollComponent, "tb-home-hscroll", never, { "label": { "alias": "label"; "required": false; "isSignal": true; }; }, {}, never, ["*"], false, never>;
}
