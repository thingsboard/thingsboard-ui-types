import { EventEmitter } from '@angular/core';
import { AiPlanProgress, AiPlanStep } from '@home/components/ai/ai-action.models';
import * as i0 from "@angular/core";
export type AiPlanRunMode = 'auto' | 'plan' | 'stepByStep';
export interface AiPlanRun {
    mode: AiPlanRunMode;
    skipped: number[];
}
export declare class AiPlanComponent {
    steps: import("@angular/core").InputSignal<AiPlanStep[]>;
    progress: import("@angular/core").InputSignal<AiPlanProgress>;
    gate: import("@angular/core").InputSignal<boolean>;
    autoApprove: import("@angular/core").InputSignal<boolean>;
    starting: import("@angular/core").InputSignal<boolean>;
    replacedAfter: import("@angular/core").InputSignal<number>;
    private fold;
    open: import("@angular/core").WritableSignal<boolean>;
    run: EventEmitter<AiPlanRun>;
    changeRequested: EventEmitter<void>;
    private cleared;
    private host;
    private translate;
    private chips;
    status: import("@angular/core").Signal<import("@home/components/ai/ai-action.models").AiPlanStatus>;
    marks: import("@angular/core").Signal<import("@home/components/ai/ai-action.models").AiPlanMark[]>;
    counted: import("@angular/core").Signal<number>;
    done: import("@angular/core").Signal<number>;
    finished: import("@angular/core").Signal<boolean>;
    folded: import("@angular/core").Signal<boolean>;
    foldText: import("@angular/core").Signal<any>;
    toggleFold(): void;
    parts(text: string): {
        text: string;
        code: boolean;
    }[];
    checked(index: number): boolean;
    toggle(index: number): void;
    start(mode: AiPlanRunMode): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiPlanComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AiPlanComponent, "tb-ai-plan", never, { "steps": { "alias": "steps"; "required": true; "isSignal": true; }; "progress": { "alias": "progress"; "required": false; "isSignal": true; }; "gate": { "alias": "gate"; "required": false; "isSignal": true; }; "autoApprove": { "alias": "autoApprove"; "required": false; "isSignal": true; }; "starting": { "alias": "starting"; "required": false; "isSignal": true; }; "replacedAfter": { "alias": "replacedAfter"; "required": false; "isSignal": true; }; }, { "run": "run"; "changeRequested": "changeRequested"; }, never, never, false, never>;
}
