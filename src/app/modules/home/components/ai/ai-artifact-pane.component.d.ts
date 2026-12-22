import { AfterViewInit, ElementRef, EventEmitter } from '@angular/core';
import * as i0 from "@angular/core";
export declare class AiArtifactPaneComponent implements AfterViewInit {
    dark: import("@angular/core").InputSignal<boolean>;
    closed: EventEmitter<void>;
    body: ElementRef<HTMLElement>;
    width: import("@angular/core").WritableSignal<number>;
    scrolled: import("@angular/core").WritableSignal<boolean>;
    more: import("@angular/core").WritableSignal<boolean>;
    leaving: import("@angular/core").WritableSignal<boolean>;
    narrow: import("@angular/core").WritableSignal<boolean>;
    private host;
    private destroyRef;
    ngAfterViewInit(): void;
    refreshEdges(): void;
    close(): void;
    onEscape(event: Event): void;
    onDocumentEscape(event: KeyboardEvent): void;
    private onColumnsEscape;
    private closeOnEscape;
    startResize(event: PointerEvent): void;
    resetWidth(): void;
    onEdgeKey(event: KeyboardEvent): void;
    private static storedWidth;
    private storeWidth;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiArtifactPaneComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AiArtifactPaneComponent, "tb-ai-artifact-pane", never, { "dark": { "alias": "dark"; "required": false; "isSignal": true; }; }, { "closed": "closed"; }, never, ["[artHead]", "*", "[artFoot]"], false, never>;
}
