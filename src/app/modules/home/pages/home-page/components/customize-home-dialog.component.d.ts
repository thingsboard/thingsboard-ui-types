import { MatDialogRef } from '@angular/material/dialog';
import { HomeCardId } from '@shared/models/user-settings.models';
import * as i0 from "@angular/core";
export interface CustomizeHomeDialogData {
    cards: HomeCardId[];
}
export declare class CustomizeHomeDialogComponent {
    readonly dialogRef: MatDialogRef<any, any>;
    private data;
    private store;
    private settings;
    readonly rows: import("@angular/core").Signal<{
        card: import("@home/pages/home-page/home-cards.models").HomeCardDefinition;
        shown: boolean;
    }[]>;
    readonly anyHidden: import("@angular/core").Signal<boolean>;
    toggle(id: HomeCardId, shown: boolean): void;
    showAll(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<CustomizeHomeDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<CustomizeHomeDialogComponent, "tb-customize-home-dialog", never, {}, {}, never, never, false, never>;
}
