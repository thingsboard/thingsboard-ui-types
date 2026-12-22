import * as i0 from "@angular/core";
export declare class AiLoadLinesComponent {
    line: import("@angular/core").InputSignal<string>;
    lines: import("@angular/core").InputSignal<string[]>;
    current: import("@angular/core").WritableSignal<string>;
    previous: import("@angular/core").WritableSignal<string>;
    private timer;
    constructor();
    private show;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiLoadLinesComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AiLoadLinesComponent, "tb-ai-load-lines", never, { "line": { "alias": "line"; "required": false; "isSignal": true; }; "lines": { "alias": "lines"; "required": false; "isSignal": true; }; }, {}, never, never, false, never>;
}
