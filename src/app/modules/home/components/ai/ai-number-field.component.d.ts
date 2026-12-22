import { AiQuestion } from '@shared/models/solution-creator.models';
import * as i0 from "@angular/core";
export declare class AiNumberFieldComponent {
    question: import("@angular/core").InputSignal<AiQuestion>;
    value: import("@angular/core").ModelSignal<string>;
    enter: import("@angular/core").OutputEmitterRef<Event>;
    private translate;
    private touched;
    readonly ready: import("@angular/core").Signal<boolean>;
    readonly wrong: import("@angular/core").Signal<boolean>;
    readonly size: import("@angular/core").Signal<"m" | "l" | "s">;
    readonly step: import("@angular/core").Signal<number>;
    typed(field: HTMLInputElement): void;
    stepBy(field: HTMLInputElement, direction: number): void;
    settle(): void;
    onEnter(event: Event): void;
    private locale;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiNumberFieldComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AiNumberFieldComponent, "tb-ai-number-field", never, { "question": { "alias": "question"; "required": true; "isSignal": true; }; "value": { "alias": "value"; "required": false; "isSignal": true; }; }, { "value": "valueChange"; "enter": "enter"; }, never, never, false, never>;
}
