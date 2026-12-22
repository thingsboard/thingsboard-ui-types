import { HomeToggleOption } from '@home/pages/home-page/components/home-toggle.component';
import * as i0 from "@angular/core";
type UsageGroupId = 'entities' | 'api';
interface UsageRow {
    name: string;
    used: number;
    limit: number;
    percent: number;
    critical: boolean;
}
interface UsageGroup {
    id: UsageGroupId;
    label: string;
    rows: UsageRow[];
}
export declare class ApiUsageHomeComponent {
    readonly card: import("@home/pages/home-page/home-cards.models").HomeCardDefinition;
    readonly tabOptions: HomeToggleOption<UsageGroupId>[];
    private readonly apiRows;
    private readonly apiKeys;
    private readonly usage;
    private readonly apiUsage;
    private tabChosen;
    private readonly load;
    private readonly usageService;
    private readonly telemetryWsService;
    private readonly zone;
    private subscriber;
    private readonly usageRead;
    private readonly apiRead;
    readonly failed: import("@angular/core").WritableSignal<boolean>;
    readonly readAt: import("@angular/core").WritableSignal<number>;
    readonly reading: import("@angular/core").Signal<boolean>;
    readonly tab: import("@angular/core").WritableSignal<UsageGroupId>;
    readonly groups: import("@angular/core").Signal<UsageGroup[]>;
    constructor();
    read(): void;
    private subscribeApiUsage;
    private chooseTab;
    private toRow;
    static ɵfac: i0.ɵɵFactoryDeclaration<ApiUsageHomeComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ApiUsageHomeComponent, "tb-api-usage-home", never, {}, {}, never, never, false, never>;
}
export {};
