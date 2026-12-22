import { AiQuestion } from '@shared/models/solution-creator.models';
import { aiColorOf } from '@home/components/ai/ai-question.models';
import * as i0 from "@angular/core";
export declare function aiColorReady(question: AiQuestion, value: string): boolean;
export declare function aiColorAnswer(question: AiQuestion, value: string): string;
export declare class AiColorFieldComponent {
    question: import("@angular/core").InputSignal<AiQuestion>;
    value: import("@angular/core").ModelSignal<string>;
    enter: import("@angular/core").OutputEmitterRef<Event>;
    private elementRef;
    readonly colorOf: typeof aiColorOf;
    readonly wrong: import("@angular/core").WritableSignal<boolean>;
    readonly other: import("@angular/core").Signal<boolean>;
    readonly hex: import("@angular/core").Signal<string>;
    readonly digits: import("@angular/core").Signal<string>;
    readonly ready: import("@angular/core").Signal<boolean>;
    pick(label: string): void;
    openHex(): void;
    typeHex(field: HTMLInputElement): void;
    checkHex(field: HTMLInputElement): void;
    hexEnter(event: Event, field: HTMLInputElement): void;
    openPicker(picker: HTMLInputElement, field: HTMLInputElement): void;
    pickColor(picker: HTMLInputElement, field: HTMLInputElement): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiColorFieldComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AiColorFieldComponent, "tb-ai-color-field", never, { "question": { "alias": "question"; "required": true; "isSignal": true; }; "value": { "alias": "value"; "required": false; "isSignal": true; }; }, { "value": "valueChange"; "enter": "enter"; }, never, never, false, never>;
}
