import { WritableSignal } from '@angular/core';
import * as i0 from "@angular/core";
export declare function aiDisclosureRemembered(key: string): boolean;
export declare function aiDisclosureRemember(key: string, open: boolean): void;
export interface AiFold {
    readonly open: WritableSignal<boolean>;
    toggle(): boolean;
}
export declare function aiFold(key?: () => string): AiFold;
export declare function aiRevealOpened(element: HTMLElement): void;
export declare class AiDisclosureComponent {
    summary: import("@angular/core").InputSignal<string>;
    variant: import("@angular/core").InputSignal<"section" | "divided">;
    private host;
    private fold;
    open: WritableSignal<boolean>;
    classes: import("@angular/core").Signal<string>;
    toggled(open: boolean): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiDisclosureComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AiDisclosureComponent, "tb-ai-disclosure", never, { "summary": { "alias": "summary"; "required": true; "isSignal": true; }; "variant": { "alias": "variant"; "required": false; "isSignal": true; }; }, {}, never, ["*"], false, never>;
}
export declare function decorateSections(root: HTMLElement, scope: string): void;
