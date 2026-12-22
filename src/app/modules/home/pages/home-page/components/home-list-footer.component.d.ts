import { Params } from '@angular/router';
import * as i0 from "@angular/core";
export declare class HomeListFooterComponent {
    total: import("@angular/core").InputSignal<number>;
    expanded: import("@angular/core").InputSignal<boolean>;
    link: import("@angular/core").InputSignal<string>;
    params: import("@angular/core").InputSignal<Params>;
    preview: import("@angular/core").InputSignal<number>;
    slack: import("@angular/core").InputSignal<number>;
    limit: import("@angular/core").InputSignal<number>;
    scroll: import("@angular/core").InputSignal<boolean>;
    expandedChange: import("@angular/core").OutputEmitterRef<boolean>;
    readonly few: import("@angular/core").Signal<boolean>;
    readonly shown: import("@angular/core").Signal<number>;
    readonly toggleLabel: import("@angular/core").Signal<"home.list.show-less" | "home.list.show-all" | "home.list.show-more">;
    static ɵfac: i0.ɵɵFactoryDeclaration<HomeListFooterComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<HomeListFooterComponent, "tb-home-list-footer", never, { "total": { "alias": "total"; "required": false; "isSignal": true; }; "expanded": { "alias": "expanded"; "required": false; "isSignal": true; }; "link": { "alias": "link"; "required": false; "isSignal": true; }; "params": { "alias": "params"; "required": false; "isSignal": true; }; "preview": { "alias": "preview"; "required": false; "isSignal": true; }; "slack": { "alias": "slack"; "required": false; "isSignal": true; }; "limit": { "alias": "limit"; "required": false; "isSignal": true; }; "scroll": { "alias": "scroll"; "required": false; "isSignal": true; }; }, { "expandedChange": "expandedChange"; }, never, never, false, never>;
}
