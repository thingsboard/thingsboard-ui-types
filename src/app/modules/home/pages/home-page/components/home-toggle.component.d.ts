import * as i0 from "@angular/core";
export interface HomeToggleOption<T> {
    value: T;
    label: string;
}
export declare class HomeToggleComponent<T = string> {
    options: import("@angular/core").InputSignal<HomeToggleOption<T>[]>;
    value: import("@angular/core").InputSignal<T>;
    label: import("@angular/core").InputSignal<string>;
    valueChange: import("@angular/core").OutputEmitterRef<T>;
    static ɵfac: i0.ɵɵFactoryDeclaration<HomeToggleComponent<any>, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<HomeToggleComponent<any>, "tb-home-toggle", never, { "options": { "alias": "options"; "required": true; "isSignal": true; }; "value": { "alias": "value"; "required": true; "isSignal": true; }; "label": { "alias": "label"; "required": false; "isSignal": true; }; }, { "valueChange": "valueChange"; }, never, never, false, never>;
}
