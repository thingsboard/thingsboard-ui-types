import { UserDashboardsInfo } from '@shared/models/user-settings.models';
import { HomeToggleOption } from '@home/pages/home-page/components/home-toggle.component';
import * as i0 from "@angular/core";
type DashboardsTab = 'last' | 'starred';
export interface DashboardHomeRow {
    id: string;
    title: string;
    starred: boolean;
    lastVisited: number | null;
    ago: string;
    url: string;
}
interface StarCandidate {
    id: string;
    title: string;
    ago: string | null;
}
interface DashboardsRead {
    info: UserDashboardsInfo;
    others: {
        id: string;
        title: string;
    }[];
    total: number;
}
export declare class DashboardsHomeComponent {
    readonly card: import("@home/pages/home-page/home-cards.models").HomeCardDefinition;
    readonly tabOptions: HomeToggleOption<DashboardsTab>[];
    readonly howToLink: string;
    private store;
    private router;
    private translate;
    private userSettingsService;
    private dashboardService;
    private toast;
    private readonly authUser;
    private readonly fullscreen;
    readonly canAdd: boolean;
    readonly dashboardsLink: string;
    readonly canUseIotHub: boolean;
    readonly tab: import("@angular/core").WritableSignal<DashboardsTab>;
    readonly expanded: import("@angular/core").WritableSignal<boolean>;
    readonly total: import("@angular/core").WritableSignal<number>;
    private readonly info;
    private readonly others;
    private readonly now;
    readonly picking: import("@angular/core").WritableSignal<boolean>;
    readonly query: import("@angular/core").WritableSignal<string>;
    readonly active: import("@angular/core").WritableSignal<number>;
    private readonly searchResults;
    private readonly search$;
    private readonly searchInput;
    readonly loaded: import("@angular/core").Signal<boolean>;
    private readonly load;
    readonly state: import("@home/pages/home-page/home-load.service").HomeRead<DashboardsRead>;
    private readonly starredIds;
    private readonly visits;
    private readonly allRows;
    readonly listed: import("@angular/core").Signal<number>;
    readonly rows: import("@angular/core").Signal<DashboardHomeRow[]>;
    readonly allStarred: import("@angular/core").Signal<boolean>;
    readonly candidates: import("@angular/core").Signal<StarCandidate[]>;
    constructor();
    private request;
    setTab(tab: DashboardsTab): void;
    open(row: DashboardHomeRow): void;
    toggleStar(row: DashboardHomeRow, $event: Event): void;
    openPicker(): void;
    closePicker(): void;
    onQuery(value: string): void;
    onPickerKeydown(event: KeyboardEvent): void;
    onPickerBlur(): void;
    pick(candidate: StarCandidate): void;
    private star;
    private toRow;
    static ɵfac: i0.ɵɵFactoryDeclaration<DashboardsHomeComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<DashboardsHomeComponent, "tb-dashboards-home", never, {}, {}, never, never, false, never>;
}
export {};
