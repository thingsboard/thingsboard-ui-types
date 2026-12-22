import { AiQuestion } from '@shared/models/solution-creator.models';
import * as i0 from "@angular/core";
export declare class AiSecretFieldComponent {
    question: import("@angular/core").InputSignal<AiQuestion>;
    value: import("@angular/core").ModelSignal<string>;
    enter: import("@angular/core").OutputEmitterRef<Event>;
    readonly shown: import("@angular/core").WritableSignal<boolean>;
    readonly ready: import("@angular/core").Signal<boolean>;
    toggle(field: HTMLInputElement): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiSecretFieldComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AiSecretFieldComponent, "tb-ai-secret-field", never, { "question": { "alias": "question"; "required": true; "isSignal": true; }; "value": { "alias": "value"; "required": false; "isSignal": true; }; }, { "value": "valueChange"; "enter": "enter"; }, never, never, false, never>;
}
