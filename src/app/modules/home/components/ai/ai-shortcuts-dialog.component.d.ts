import * as i0 from "@angular/core";
interface ShortcutRow {
    label: string;
    keys: string[][];
}
export declare class AiShortcutsDialogComponent {
    private dictation;
    readonly groups: Array<{
        title: string;
        rows: ShortcutRow[];
    }>;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiShortcutsDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AiShortcutsDialogComponent, "tb-ai-shortcuts-dialog", never, {}, {}, never, never, false, never>;
}
export {};
