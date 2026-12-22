import { GettingStarted } from '@shared/models/user-settings.models';
import * as i0 from "@angular/core";
export interface GetStartedStep {
    key: string;
    doc: string;
    link?: string;
    page?: string;
    code?: string;
}
export declare class GetStartedHomeComponent {
    readonly card: import("@home/pages/home-page/home-cards.models").HomeCardDefinition;
    private userSettingsService;
    private translate;
    private clipboard;
    private toast;
    private host;
    private injector;
    private readonly docs;
    readonly steps: GetStartedStep[];
    private readonly settings;
    readonly loaded: import("@angular/core").Signal<boolean>;
    readonly state: import("@home/pages/home-page/home-load.service").HomeRead<GettingStarted>;
    readonly known: import("@angular/core").Signal<boolean>;
    readonly footText: import("@angular/core").Signal<any>;
    private readonly doneKeys;
    readonly done: import("@angular/core").Signal<number>;
    readonly allDone: import("@angular/core").Signal<boolean>;
    private readonly firstOpen;
    readonly open: import("@angular/core").Signal<number>;
    readonly progress: import("@angular/core").Signal<any>;
    constructor();
    docUrl(step: GetStartedStep): string;
    isDone(index: number): boolean;
    select(index: number): void;
    toggle(index: number): void;
    startOver(): void;
    private save;
    static ɵfac: i0.ɵɵFactoryDeclaration<GetStartedHomeComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<GetStartedHomeComponent, "tb-get-started-home", never, {}, {}, never, never, false, never>;
}
