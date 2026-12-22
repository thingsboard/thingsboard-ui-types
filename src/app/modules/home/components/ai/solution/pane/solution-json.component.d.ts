import { EventEmitter } from '@angular/core';
import { AiFile } from '@home/components/ai/ai-file.models';
import { AiFileBodyComponent, AiFileSaver } from '@home/components/ai/ai-file-body.component';
import * as i0 from "@angular/core";
export declare class SolutionJsonComponent {
    value: import("@angular/core").InputSignal<unknown>;
    fileName: import("@angular/core").InputSignal<string>;
    wrap: import("@angular/core").InputSignal<boolean>;
    whitespace: import("@angular/core").InputSignal<boolean>;
    applied: EventEmitter<unknown>;
    discarded: EventEmitter<void>;
    body: import("@angular/core").Signal<AiFileBodyComponent>;
    file: import("@angular/core").Signal<AiFile>;
    error: import("@angular/core").Signal<string>;
    readonly saver: AiFileSaver;
    text(): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<SolutionJsonComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SolutionJsonComponent, "tb-solution-json", never, { "value": { "alias": "value"; "required": false; "isSignal": true; }; "fileName": { "alias": "fileName"; "required": false; "isSignal": true; }; "wrap": { "alias": "wrap"; "required": false; "isSignal": true; }; "whitespace": { "alias": "whitespace"; "required": false; "isSignal": true; }; }, { "applied": "applied"; "discarded": "discarded"; }, never, never, false, never>;
}
