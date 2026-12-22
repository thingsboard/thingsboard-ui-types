import { EventEmitter } from '@angular/core';
import { SolutionCreatorInfo, SolutionProgressItem } from '@shared/models/solution-creator.models';
import { EntityType } from '@shared/models/entity-type.models';
import { AlarmSeverity } from '@shared/models/alarm.models';
import { AggregatedEntityResult } from '@home/components/ai/solution/solution-info/issues-aggregation';
import * as i0 from "@angular/core";
interface InstalledSection {
    id: string;
    title: string;
    link: string | null;
    rows: InstalledRow[];
}
interface RowChip {
    label: string;
    icon: string;
    palette: string;
}
interface RowDetails {
    role?: string;
    where?: string;
    chip?: RowChip;
    kindLabel?: string;
    ops?: string[];
    severities?: AlarmSeverity[];
}
type InstalledRow = AggregatedEntityResult & {
    type: EntityType;
    icon: string;
    palette: string;
    details: RowDetails;
    progress?: 'wait' | 'now';
};
export declare class SolutionInstalledComponent {
    solution: import("@angular/core").InputSignal<SolutionCreatorInfo>;
    creating: import("@angular/core").InputSignal<boolean>;
    items: import("@angular/core").InputSignal<SolutionProgressItem[]>;
    stage: import("@angular/core").InputSignal<"CREATE" | "INSTALL">;
    createShare: import("@angular/core").InputSignal<number>;
    seconds: import("@angular/core").InputSignal<number>;
    startedAt: import("@angular/core").InputSignal<number>;
    openMain: EventEmitter<void>;
    private translate;
    private authService;
    bannerClosed: import("@angular/core").WritableSignal<boolean>;
    narrow: import("@angular/core").WritableSignal<boolean>;
    private shown;
    private elapsed;
    private planned;
    private target;
    constructor();
    installed: import("@angular/core").Signal<boolean>;
    sections: import("@angular/core").Signal<InstalledSection[]>;
    entityCount: import("@angular/core").Signal<number>;
    dashboardCount: import("@angular/core").Signal<number>;
    hasMain: import("@angular/core").Signal<boolean>;
    private plannedSections;
    private grouped;
    private row;
    private detailsOf;
    private entityOf;
    link(type: EntityType, row: AggregatedEntityResult): string | null;
    severityColor(severity: AlarmSeverity): string;
    severityLabel(severity: AlarmSeverity): string;
    statusIcon(row: AggregatedEntityResult): string;
    statusTone(row: AggregatedEntityResult): string;
    statusTip(row: AggregatedEntityResult): string;
    severityTone(severity: AlarmSeverity): string;
    canViewAs(row: AggregatedEntityResult): boolean;
    viewAs(row: AggregatedEntityResult): void;
    private findUser;
    static ɵfac: i0.ɵɵFactoryDeclaration<SolutionInstalledComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SolutionInstalledComponent, "tb-solution-installed", never, { "solution": { "alias": "solution"; "required": true; "isSignal": true; }; "creating": { "alias": "creating"; "required": false; "isSignal": true; }; "items": { "alias": "items"; "required": false; "isSignal": true; }; "stage": { "alias": "stage"; "required": false; "isSignal": true; }; "createShare": { "alias": "createShare"; "required": false; "isSignal": true; }; "seconds": { "alias": "seconds"; "required": false; "isSignal": true; }; "startedAt": { "alias": "startedAt"; "required": false; "isSignal": true; }; }, { "openMain": "openMain"; }, never, never, false, never>;
}
export {};
