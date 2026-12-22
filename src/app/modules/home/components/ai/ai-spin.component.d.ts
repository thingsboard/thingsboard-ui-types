import { OnDestroy, OnInit } from '@angular/core';
import { AiSpinKind } from '@home/components/ai/ai-action.models';
import * as i0 from "@angular/core";
export declare class AiSpinComponent implements OnInit, OnDestroy {
    private kindValue;
    set kind(kind: AiSpinKind);
    get kind(): AiSpinKind;
    private host;
    private zone;
    ngOnInit(): void;
    ngOnDestroy(): void;
    draw(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiSpinComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AiSpinComponent, "tb-ai-spin", never, { "kind": { "alias": "kind"; "required": false; }; }, {}, never, never, false, never>;
}
