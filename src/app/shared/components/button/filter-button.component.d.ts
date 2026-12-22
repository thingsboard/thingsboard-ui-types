import { TemplateRef } from '@angular/core';
import { ControlValueAccessor, FormControl } from '@angular/forms';
import { Observable } from 'rxjs';
import * as i0 from "@angular/core";
export type FilterButtonValueLabelFn<T> = (value: T) => string | Observable<string>;
export interface FilterButtonPanelContext<T> {
    $implicit: FormControl<T>;
}
/**
 * Filter button for entity table headers. Shows the current filter value on the button and
 * opens an overlay panel with Reset/Cancel/Update actions. The panel control is supplied
 * by the host as an <ng-template let-control> bound to the provided FormControl.
 */
export declare class FilterButtonComponent<T = any> implements ControlValueAccessor {
    private translate;
    private overlay;
    private elementRef;
    private viewContainerRef;
    private destroyRef;
    private focusMonitor;
    private inputModality;
    emptyLabel: import("@angular/core").InputSignal<string>;
    valueLabel: import("@angular/core").InputSignal<FilterButtonValueLabelFn<T>>;
    emptyValue: import("@angular/core").InputSignal<T>;
    panelContent: import("@angular/core").Signal<TemplateRef<FilterButtonPanelContext<T>>>;
    private panelTemplate;
    private filterButton;
    disabled: import("@angular/core").WritableSignal<boolean>;
    filterControl: FormControl<T>;
    private value;
    private valueText;
    buttonDisplayValue: import("@angular/core").Signal<any>;
    private overlayRef;
    private resizeWindows;
    private propagateChange;
    constructor();
    registerOnChange(fn: any): void;
    registerOnTouched(_fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    writeValue(value?: T): void;
    openPanel($event: Event): void;
    cancel(): void;
    update(): void;
    reset(): void;
    isChanged(): boolean;
    private closePanel;
    private normalize;
    private isEmpty;
    static ɵfac: i0.ɵɵFactoryDeclaration<FilterButtonComponent<any>, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<FilterButtonComponent<any>, "tb-filter-button", never, { "emptyLabel": { "alias": "emptyLabel"; "required": true; "isSignal": true; }; "valueLabel": { "alias": "valueLabel"; "required": false; "isSignal": true; }; "emptyValue": { "alias": "emptyValue"; "required": false; "isSignal": true; }; }, {}, ["panelContent"], never, false, never>;
}
