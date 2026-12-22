import { AiAlarmState, AiHubMeta, AiRecordState } from '@home/components/ai/ai-record.models';
import * as i0 from "@angular/core";
export { AiRecordState } from '@home/components/ai/ai-record.models';
export declare class AiRecordComponent {
    entityType: import("@angular/core").InputSignal<string>;
    alarmRule: import("@angular/core").InputSignal<boolean>;
    groupType: import("@angular/core").InputSignal<string>;
    name: import("@angular/core").InputSignal<string>;
    meta: import("@angular/core").InputSignal<string>;
    badge: import("@angular/core").InputSignal<string>;
    url: import("@angular/core").InputSignal<string>;
    state: import("@angular/core").InputSignal<AiRecordState>;
    alarm: import("@angular/core").InputSignal<AiAlarmState>;
    hub: import("@angular/core").InputSignal<AiHubMeta>;
    kind: import("@angular/core").Signal<import("@home/components/ai/ai-action.models").AiEntityKind>;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiRecordComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AiRecordComponent, "tb-ai-record", never, { "entityType": { "alias": "entityType"; "required": true; "isSignal": true; }; "alarmRule": { "alias": "alarmRule"; "required": false; "isSignal": true; }; "groupType": { "alias": "groupType"; "required": false; "isSignal": true; }; "name": { "alias": "name"; "required": true; "isSignal": true; }; "meta": { "alias": "meta"; "required": false; "isSignal": true; }; "badge": { "alias": "badge"; "required": false; "isSignal": true; }; "url": { "alias": "url"; "required": false; "isSignal": true; }; "state": { "alias": "state"; "required": false; "isSignal": true; }; "alarm": { "alias": "alarm"; "required": false; "isSignal": true; }; "hub": { "alias": "hub"; "required": false; "isSignal": true; }; }, {}, never, never, false, never>;
}
