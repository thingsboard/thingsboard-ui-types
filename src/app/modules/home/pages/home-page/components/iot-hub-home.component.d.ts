import { ElementRef } from '@angular/core';
import { ItemType } from '@shared/models/iot-hub/iot-hub-item.models';
import { MpItemVersionView } from '@shared/models/iot-hub/iot-hub-version.models';
import * as i0 from "@angular/core";
export interface IotHubKind {
    type: ItemType;
    name: string;
    icon: string;
    route: string;
}
interface HubTile {
    item: MpItemVersionView;
    tint: string;
    image: string | null;
    meta: string;
}
export declare class IoTHubHomeComponent {
    readonly card: import("@home/pages/home-page/home-cards.models").HomeCardDefinition;
    readonly kinds: IotHubKind[];
    readonly skeleton: number[];
    readonly templates: import("@angular/core").WritableSignal<HubTile[]>;
    readonly devices: import("@angular/core").WritableSignal<HubTile[]>;
    readonly deviceTotal: import("@angular/core").WritableSignal<number>;
    readonly loaded: import("@angular/core").WritableSignal<boolean>;
    readonly failed: import("@angular/core").WritableSignal<boolean>;
    readonly reading: import("@angular/core").WritableSignal<boolean>;
    readonly readAt: import("@angular/core").WritableSignal<number>;
    readonly searching: import("@angular/core").WritableSignal<boolean>;
    readonly query: import("@angular/core").WritableSignal<string>;
    searchInput: ElementRef<HTMLInputElement>;
    searchOpener: ElementRef<HTMLElement>;
    private router;
    private api;
    private actions;
    private installedTemplates;
    private installedDeviceCounts;
    constructor();
    isInstalled(item: MpItemVersionView): boolean;
    open(item: MpItemVersionView): void;
    browse(route: string): void;
    openSearch(): void;
    closeSearch(focusOpener?: boolean): void;
    clearSearch(): void;
    search(): void;
    onSearchKeydown(event: KeyboardEvent): void;
    onSearchFocusOut(event: FocusEvent): void;
    read(): void;
    private apply;
    private loadInstalled;
    private tile;
    private deviceMeta;
    private preview;
    static ɵfac: i0.ɵɵFactoryDeclaration<IoTHubHomeComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IoTHubHomeComponent, "tb-iot-hub-home", never, {}, {}, never, never, false, never>;
}
export {};
