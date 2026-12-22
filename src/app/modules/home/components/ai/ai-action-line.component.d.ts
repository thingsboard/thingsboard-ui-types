import { AiRecordView } from '@home/components/ai/ai-record.models';
import { AiDetailFact, AiDetailNames } from '@home/components/ai/ai-action-detail.models';
import { AiAction } from '@home/components/ai/ai-action.models';
import * as i0 from "@angular/core";
export declare class AiActionLineComponent {
    action: import("@angular/core").InputSignal<AiAction>;
    private translate;
    private loader;
    hubVersionId: import("@angular/core").Signal<string>;
    private groupId;
    private groupView;
    listing: import("@angular/core").Signal<AiRecordView>;
    words: import("@angular/core").Signal<import("@home/components/ai/ai-action.models").AiActionWords>;
    more: import("@angular/core").InputSignal<number>;
    group: import("@angular/core").InputSignal<AiAction[]>;
    grouped: import("@angular/core").Signal<boolean>;
    groupViews: import("@angular/core").Signal<{
        id: string;
        words: string;
        view: import("@home/components/ai/ai-action-detail.models").AiStepView;
    }[]>;
    outcomeText: import("@angular/core").InputSignal<string>;
    autoApproved: import("@angular/core").InputSignal<boolean>;
    linkEntity: import("@angular/core").InputSignal<boolean>;
    outcomeChip: import("@angular/core").Signal<{
        before: any;
        name: string;
        after: any;
        icon: string;
        palette: import("@home/components/ai/ai-action.models").AiEntityPalette;
        link: string;
    }>;
    private isAlarmRule;
    readonly runWords: import("@angular/core").Signal<string>;
    readonly midWords: import("@angular/core").Signal<string>;
    readonly stoppedWords: import("@angular/core").Signal<any>;
    running: import("@angular/core").Signal<any>;
    outcome: import("@angular/core").Signal<any>;
    arrival: import("@angular/core").Signal<{
        text: any;
        readings: import("@home/components/ai/ai-action.models").AiReading[];
    }>;
    private outcomeWords;
    names: import("@angular/core").InputSignal<AiDetailNames>;
    facts: import("@angular/core").InputSignal<AiDetailFact[]>;
    detail: import("@angular/core").Signal<{
        blocks: import("@home/components/ai/ai-action-detail.models").AiDetailBlock[];
        askedFor?: import("@home/components/ai/ai-action-detail.models").AiDetailText;
        under: import("@home/components/ai/ai-action-detail.models").AiDetailBlock[];
    }>;
    failure: import("@angular/core").Signal<any>;
    took: import("@angular/core").Signal<any>;
    hasDetails: import("@angular/core").Signal<boolean>;
    private host;
    panelId: string;
    private key;
    private fold;
    open: import("@angular/core").WritableSignal<boolean>;
    mark: import("@angular/core").Signal<"auto" | "fail" | "check" | "web">;
    lineParts: import("@angular/core").Signal<{
        head: any;
        chip: any;
        middle: string;
        tail: string;
        chipLast: {
            before: any;
            name: string;
            after: any;
            icon: string;
            palette: import("@home/components/ai/ai-action.models").AiEntityPalette;
            link: string;
        };
    } | {
        head: any;
        chip: {
            before: any;
            name: string;
            after: any;
            icon: string;
            palette: import("@home/components/ai/ai-action.models").AiEntityPalette;
            link: string;
        };
        middle: string;
        tail: string;
        chipLast: any;
    }>;
    toggle(event?: Event): void;
    lineClicked(event: MouseEvent): void;
    private reason;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiActionLineComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AiActionLineComponent, "tb-ai-action-line", never, { "action": { "alias": "action"; "required": true; "isSignal": true; }; "more": { "alias": "more"; "required": false; "isSignal": true; }; "group": { "alias": "group"; "required": false; "isSignal": true; }; "outcomeText": { "alias": "outcomeText"; "required": false; "isSignal": true; }; "autoApproved": { "alias": "autoApproved"; "required": false; "isSignal": true; }; "linkEntity": { "alias": "linkEntity"; "required": false; "isSignal": true; }; "names": { "alias": "names"; "required": false; "isSignal": true; }; "facts": { "alias": "facts"; "required": false; "isSignal": true; }; }, {}, never, [".k-fix"], false, never>;
}
