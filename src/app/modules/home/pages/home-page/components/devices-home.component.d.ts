import { WritableSignal } from '@angular/core';
import * as i0 from "@angular/core";
type DeviceState = 'inactive' | 'active';
type DeviceSortKey = 'last' | 'name';
interface DeviceTile {
    state: DeviceState;
    count: number;
    pressed: boolean;
}
export interface DeviceHomeRow {
    id: string;
    name: string;
    profile: string;
    active: boolean;
    lastActivity: number | null;
    ago: string;
    url: string;
}
export declare class DevicesHomeComponent {
    readonly card: import("@home/pages/home-page/home-cards.models").HomeCardDefinition;
    readonly howToLink: string;
    private telemetryWsService;
    private zone;
    private store;
    private router;
    private translate;
    private permissions;
    private homeCounts;
    private destroyRef;
    readonly canAdd: boolean;
    readonly devicesLink: string;
    readonly filter: WritableSignal<DeviceState>;
    readonly expanded: WritableSignal<boolean>;
    readonly sortKey: WritableSignal<DeviceSortKey>;
    readonly sortDesc: WritableSignal<boolean>;
    readonly total: WritableSignal<number>;
    readonly inactive: WritableSignal<number>;
    readonly active: WritableSignal<number>;
    private readonly stateKeyType;
    private readonly lists;
    private readonly listTotals;
    private readonly now;
    private dataSubscribers;
    readonly tiles: import("@angular/core").Signal<DeviceTile[]>;
    readonly allActive: import("@angular/core").Signal<boolean>;
    readonly loaded: import("@angular/core").Signal<boolean>;
    private readonly settled;
    private readonly waiting;
    readonly ready: import("@angular/core").Signal<boolean>;
    readonly refreshing: import("@angular/core").Signal<boolean>;
    private readonly held;
    readonly listed: import("@angular/core").Signal<number>;
    private listQueries;
    readonly rows: import("@angular/core").Signal<DeviceHomeRow[]>;
    private readonly freshRows;
    readonly viewAllParams: import("@angular/core").Signal<{
        active: boolean;
    }>;
    private readonly queries;
    constructor();
    onPress(event: CustomEvent<string>): void;
    pick(tile: DeviceTile): void;
    sortBy(key: DeviceSortKey): void;
    ariaSort(key: DeviceSortKey): string;
    sortIcon(key: DeviceSortKey): string;
    refresh(): void;
    open(row: DeviceHomeRow): void;
    private subscribeLists;
    private setList;
    private merge;
    private subscribeCount;
    private activeFilter;
    private hasActivityFilter;
    private toRow;
    static ɵfac: i0.ɵɵFactoryDeclaration<DevicesHomeComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<DevicesHomeComponent, "tb-devices-home", never, {}, {}, never, never, false, never>;
}
export {};
