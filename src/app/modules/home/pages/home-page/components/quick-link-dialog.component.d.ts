import { MatDialogRef } from '@angular/material/dialog';
import { DocumentationLink } from '@shared/models/user-settings.models';
import { HomeToggleOption } from '@home/pages/home-page/components/home-toggle.component';
import { QuickLinkPage } from '@home/pages/home-page/quick-links.models';
import * as i0 from "@angular/core";
export interface QuickLinkDialogData {
    pages: QuickLinkPage[];
    used: string[];
    editing?: DocumentationLink;
}
type QuickLinkKind = 'page' | 'web';
export declare class QuickLinkDialogComponent {
    readonly dialogRef: MatDialogRef<any, any>;
    readonly data: QuickLinkDialogData;
    private resources;
    private injector;
    private pageInput;
    private urlInput;
    private pageList;
    private iconGrid;
    readonly editing: boolean;
    readonly kindOptions: HomeToggleOption<QuickLinkKind>[];
    readonly kind: import("@angular/core").WritableSignal<QuickLinkKind>;
    readonly query: import("@angular/core").WritableSignal<string>;
    readonly active: import("@angular/core").WritableSignal<number>;
    private readonly used;
    readonly pageGroups: import("@angular/core").Signal<{
        groups: QuickLinkPage[][];
        more: number;
    }>;
    readonly freePages: import("@angular/core").Signal<QuickLinkPage[]>;
    readonly activePage: import("@angular/core").Signal<QuickLinkPage>;
    readonly url: import("@angular/core").WritableSignal<string>;
    readonly name: import("@angular/core").WritableSignal<string>;
    readonly icon: import("@angular/core").WritableSignal<string>;
    private nameTouched;
    private iconTouched;
    readonly parsed: import("@angular/core").Signal<{
        url?: URL;
        error?: "scheme" | "invalid";
    }>;
    readonly insecure: import("@angular/core").Signal<boolean>;
    readonly canSubmit: import("@angular/core").Signal<boolean>;
    readonly iconQuery: import("@angular/core").WritableSignal<string>;
    private readonly iconResults;
    private iconSubscription;
    readonly iconSearch: import("@angular/core").Signal<{
        icons: string[];
        total: number;
    }>;
    constructor();
    setKind(kind: QuickLinkKind): void;
    onQuery(value: string): void;
    clearQuery(): void;
    freeIndex(page: QuickLinkPage): number;
    onPageKeydown(event: KeyboardEvent): void;
    addPage(page: QuickLinkPage): void;
    onUrl(value: string): void;
    onName(value: string): void;
    onIconQuery(value: string): void;
    clearIconQuery(input: HTMLInputElement): void;
    private searchIcons;
    pick(icon: string): void;
    onIconQueryKeydown(event: KeyboardEvent): void;
    onIconGridKeydown(event: KeyboardEvent, queryInput: HTMLInputElement): void;
    iconLabel(icon: string): string;
    iconTabIndex(icon: string, index: number): number;
    submit(): void;
    onFieldKeydown(event: KeyboardEvent): void;
    private focusPane;
    private scrollActive;
    private focusChosenIcon;
    static ɵfac: i0.ɵɵFactoryDeclaration<QuickLinkDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<QuickLinkDialogComponent, "tb-quick-link-dialog", never, {}, {}, never, never, false, never>;
}
export {};
