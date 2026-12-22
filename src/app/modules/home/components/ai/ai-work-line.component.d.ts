import { OnInit } from '@angular/core';
import { AiSpinKind } from '@home/components/ai/ai-action.models';
import * as i0 from "@angular/core";
export declare class AiWorkLineComponent implements OnInit {
    words: import("@angular/core").InputSignal<string>;
    kind: import("@angular/core").InputSignal<AiSpinKind>;
    since: import("@angular/core").InputSignal<number>;
    held: import("@angular/core").InputSignal<boolean>;
    mid: import("@angular/core").InputSignal<string>;
    private now;
    private elapsed;
    private shown;
    private wordsSince;
    say: import("@angular/core").Signal<any>;
    tail: import("@angular/core").Signal<string>;
    private translate;
    private zone;
    private destroyRef;
    ngOnInit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiWorkLineComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AiWorkLineComponent, "tb-ai-work-line", never, { "words": { "alias": "words"; "required": true; "isSignal": true; }; "kind": { "alias": "kind"; "required": false; "isSignal": true; }; "since": { "alias": "since"; "required": false; "isSignal": true; }; "held": { "alias": "held"; "required": false; "isSignal": true; }; "mid": { "alias": "mid"; "required": false; "isSignal": true; }; }, {}, never, never, false, never>;
}
