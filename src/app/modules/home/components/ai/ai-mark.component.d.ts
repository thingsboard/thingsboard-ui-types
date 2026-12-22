import * as i0 from "@angular/core";
export type AiMarkCue = 'needs' | 'error';
export declare class AiMarkComponent {
    readonly button: boolean;
    readonly phase: string;
    size: import("@angular/core").InputSignalWithTransform<number, unknown>;
    icon: import("@angular/core").InputSignal<string>;
    working: import("@angular/core").InputSignalWithTransform<boolean, unknown>;
    glow: import("@angular/core").InputSignalWithTransform<boolean, unknown>;
    cue: import("@angular/core").InputSignal<AiMarkCue>;
    large(): boolean;
    sizePx(): string | null;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiMarkComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AiMarkComponent, "tb-ai-mark, button[tb-ai-mark]", never, { "size": { "alias": "size"; "required": false; "isSignal": true; }; "icon": { "alias": "icon"; "required": false; "isSignal": true; }; "working": { "alias": "working"; "required": false; "isSignal": true; }; "glow": { "alias": "glow"; "required": false; "isSignal": true; }; "cue": { "alias": "cue"; "required": false; "isSignal": true; }; }, {}, never, never, false, never>;
}
