import { AbstractControl, UntypedFormArray } from '@angular/forms';
import { CdkDrag, CdkDragDrop, CdkDropList } from '@angular/cdk/drag-drop';
import { MenuItem } from '@shared/models/custom-menu.models';
import * as i0 from "@angular/core";
export interface CMContainer {
    id: string;
    parentControl: AbstractControl | null;
    depth: number;
    array: () => UntypedFormArray;
    visible: () => AbstractControl[];
}
export interface CMMoveTarget {
    container: CMContainer;
    current: boolean;
}
export declare const CM_ROOT_CONTAINER_ID = "cm-root";
export declare class CustomMenuEditorService {
    private translate;
    private utils;
    private announcer;
    private document;
    private root;
    private registry;
    private collapseMode;
    private collapseExceptions;
    private nextId;
    private pointer;
    private dragStarting;
    private announceTimer;
    readonly containers: import("@angular/core").Signal<CMContainer[]>;
    readonly dropListIds: import("@angular/core").Signal<string[]>;
    readonly dragging: import("@angular/core").WritableSignal<{
        control: AbstractControl;
        source: CMContainer;
    }>;
    readonly dragHeight: import("@angular/core").WritableSignal<number>;
    readonly pendingFocus: import("@angular/core").WritableSignal<AbstractControl<any, any, any>>;
    constructor();
    init(root: UntypedFormArray, rootVisible: () => AbstractControl[]): void;
    rootContainer(): CMContainer;
    private notRendered;
    hideNotRendered(container: CMContainer): void;
    hasNotRenderedErrors(container: CMContainer): boolean;
    listId(container: CMContainer): string | null;
    collapsedListId(container: CMContainer): string;
    drop(event: CdkDragDrop<CMContainer, CMContainer, AbstractControl>): void;
    dropToEnd(event: CdkDragDrop<CMContainer, CMContainer, AbstractControl>): void;
    newContainerId(): string;
    register(container: CMContainer): void;
    unregister(id: string): void;
    measureDrag(event: PointerEvent): void;
    isCollapsed(control: AbstractControl): boolean;
    toggle(control: AbstractControl): void;
    expand(control: AbstractControl): void;
    expandAll(): void;
    collapseAll(): void;
    canEnter(control: AbstractControl, source: CMContainer, target: CMContainer): boolean;
    startDrag(control: AbstractControl, source: CMContainer): void;
    readonly enterPredicate: (drag: CdkDrag<AbstractControl>, drop: CdkDropList<CMContainer>) => boolean;
    readonly sortPredicate: (_index: number, drag: CdkDrag<AbstractControl>, drop: CdkDropList<CMContainer>) => boolean;
    canDropInto(container: CMContainer | null): boolean;
    move(control: AbstractControl, source: CMContainer, target: CMContainer, toVisibleIndex: number): boolean;
    private reorder;
    canMoveBy(control: AbstractControl, container: CMContainer, step: -1 | 1): boolean;
    moveBy(control: AbstractControl, container: CMContainer, step: -1 | 1): void;
    moveToEnd(control: AbstractControl, source: CMContainer, target: CMContainer): void;
    moveTargets(control: AbstractControl, source: CMContainer): CMMoveTarget[];
    itemName(item: MenuItem | null): string;
    private applyMove;
    private afterMove;
    private nestedListTakes;
    private containerOf;
    private parentOf;
    static ɵfac: i0.ɵɵFactoryDeclaration<CustomMenuEditorService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<CustomMenuEditorService>;
}
