import { EntityId } from '@shared/models/id/entity-id';
import { AiRecordView } from '@home/components/ai/ai-record.models';
import * as i0 from "@angular/core";
export declare class AiRunSummaryComponent {
    entities: import("@angular/core").InputSignal<EntityId[]>;
    leadMeta: import("@angular/core").InputSignal<string>;
    rows: import("@angular/core").WritableSignal<AiRecordView[]>;
    lead: import("@angular/core").Signal<AiRecordView>;
    rest: import("@angular/core").Signal<AiRecordView[]>;
    readonly LIST_SHOWN = 8;
    private listToggled;
    allShown: import("@angular/core").WritableSignal<boolean>;
    listOpen: import("@angular/core").Signal<boolean>;
    shownRows: import("@angular/core").Signal<AiRecordView[]>;
    listKind: import("@angular/core").Signal<import("@home/components/ai/ai-action.models").AiEntityKind>;
    listLabel: import("@angular/core").Signal<any>;
    toggleList(): void;
    private key;
    private loader;
    private translate;
    private destroyRef;
    private loading;
    constructor();
    static ɵfac: i0.ɵɵFactoryDeclaration<AiRunSummaryComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AiRunSummaryComponent, "tb-ai-run-summary", never, { "entities": { "alias": "entities"; "required": true; "isSignal": true; }; "leadMeta": { "alias": "leadMeta"; "required": false; "isSignal": true; }; }, {}, never, never, false, never>;
}
