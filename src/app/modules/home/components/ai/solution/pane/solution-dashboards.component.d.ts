import { AfterViewInit, OnDestroy } from '@angular/core';
import { DashboardsOverview } from '@shared/models/solution-creator.models';
import * as i0 from "@angular/core";
export declare class SolutionDashboardsComponent implements AfterViewInit, OnDestroy {
    dashboards: DashboardsOverview[];
    readonly markdownStyles: string[];
    active: import("@angular/core").WritableSignal<number>;
    wide: import("@angular/core").WritableSignal<boolean>;
    private host;
    private resize;
    private scroller;
    private scrollListener;
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    details(dashboard: DashboardsOverview): string;
    goTo(index: number): void;
    private onScroll;
    static ɵfac: i0.ɵɵFactoryDeclaration<SolutionDashboardsComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SolutionDashboardsComponent, "tb-solution-dashboards", never, { "dashboards": { "alias": "dashboards"; "required": true; }; }, {}, never, never, false, never>;
}
