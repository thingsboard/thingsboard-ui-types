import { OnDestroy, OnInit } from '@angular/core';
import { ControlValueAccessor, UntypedFormArray, UntypedFormBuilder, UntypedFormGroup, Validator, ValidationErrors } from '@angular/forms';
import { PageComponent } from '@shared/components/page.component';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { MatFormFieldAppearance, SubscriptSizing } from '@angular/material/form-field';
import * as i0 from "@angular/core";
export declare class KeyValMapComponent extends PageComponent implements ControlValueAccessor, OnInit, OnDestroy, Validator {
    protected store: Store<AppState>;
    private fb;
    disabled: boolean;
    isValueRequired: boolean;
    showRequiredErrors: boolean;
    titleText: string;
    keyPlaceholderText: string;
    valuePlaceholderText: string;
    noDataText: string;
    singlePredefinedKey: string;
    isStrokedButton: boolean;
    /** Renders values with tb-secret-key-input (Use secret picker) and shows the secret placeholder hint.
     *  Use for maps whose values the backend resolves ${secret:...} placeholders in. */
    secretValues: boolean;
    /** Shows only the secret placeholder hint, keeping plain value inputs.
     *  Use for maps that may hold secrets among non-secret values (e.g. Kafka properties). */
    secretHint: boolean;
    subscriptSizing: SubscriptSizing;
    appearance: MatFormFieldAppearance;
    kvListFormGroup: UntypedFormGroup;
    private destroy$;
    private propagateChange;
    constructor(store: Store<AppState>, fb: UntypedFormBuilder);
    ngOnInit(): void;
    ngOnDestroy(): void;
    keyValsFormArray(): UntypedFormArray;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState?(isDisabled: boolean): void;
    writeValue(keyValMap: {
        [key: string]: string;
    }): void;
    removeKeyVal(index: number): void;
    addKeyVal(): void;
    validate(): ValidationErrors | null;
    get isSingleMode(): boolean;
    get isSinglePredefinedKey(): boolean;
    private updateModel;
    static ɵfac: i0.ɵɵFactoryDeclaration<KeyValMapComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<KeyValMapComponent, "tb-key-val-map", never, { "disabled": { "alias": "disabled"; "required": false; }; "isValueRequired": { "alias": "isValueRequired"; "required": false; }; "showRequiredErrors": { "alias": "showRequiredErrors"; "required": false; }; "titleText": { "alias": "titleText"; "required": false; }; "keyPlaceholderText": { "alias": "keyPlaceholderText"; "required": false; }; "valuePlaceholderText": { "alias": "valuePlaceholderText"; "required": false; }; "noDataText": { "alias": "noDataText"; "required": false; }; "singlePredefinedKey": { "alias": "singlePredefinedKey"; "required": false; }; "isStrokedButton": { "alias": "isStrokedButton"; "required": false; }; "secretValues": { "alias": "secretValues"; "required": false; }; "secretHint": { "alias": "secretHint"; "required": false; }; "subscriptSizing": { "alias": "subscriptSizing"; "required": false; }; "appearance": { "alias": "appearance"; "required": false; }; }, {}, never, never, false, never>;
}
