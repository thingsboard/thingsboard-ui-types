import * as i0 from "@angular/core";
export interface AiCardAction {
    id: string;
    label: string;
    icon?: string;
    quiet?: boolean;
    compose?: string;
    pressed?: boolean;
    tip?: string;
}
export declare class AiCardActionsComponent {
    actions: import("@angular/core").InputSignal<AiCardAction[]>;
    act: import("@angular/core").OutputEmitterRef<string>;
    compose: import("@angular/core").OutputEmitterRef<string>;
    press(action: AiCardAction): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiCardActionsComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AiCardActionsComponent, "tb-ai-card-actions", never, { "actions": { "alias": "actions"; "required": true; "isSignal": true; }; }, { "act": "act"; "compose": "compose"; }, never, never, false, never>;
}
