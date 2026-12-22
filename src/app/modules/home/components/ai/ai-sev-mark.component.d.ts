import * as i0 from "@angular/core";
export declare function aiSevMarkElement(severity: string): HTMLElement;
export declare class AiSevMarkComponent {
    severity: import("@angular/core").InputSignal<string>;
    readonly triangle = "M6 1.3c.33 0 .64.18.8.47l4.75 8.4c.33.58-.09 1.3-.76 1.3H1.21c-.67 0-1.09-.72-.76-1.3l4.75-8.4c.16-.29.47-.47.8-.47z";
    static ɵfac: i0.ɵɵFactoryDeclaration<AiSevMarkComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AiSevMarkComponent, "tb-ai-sev-mark", never, { "severity": { "alias": "severity"; "required": false; "isSignal": true; }; }, {}, never, never, false, never>;
}
