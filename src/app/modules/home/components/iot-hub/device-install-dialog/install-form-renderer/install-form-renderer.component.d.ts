import { OnChanges, SimpleChanges } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { FormFieldDefinition, FormFieldType } from '@shared/models/iot-hub/device-package.models';
import * as i0 from "@angular/core";
/**
 * Fields shown on one line. When one of them has a help popup (outside review mode), the row shows
 * the field's hint in a box under it, next to the popup trigger, and its fields don't reserve space
 * for a hint or an error, so the box sits right under them.
 */
interface FormRow {
    fields: FormFieldDefinition[];
    hasHintBox: boolean;
}
/** Consecutive rows of one group, shown in a panel with the group as its title; no title for ungrouped fields. */
interface FormSection {
    title?: string;
    rows: FormRow[];
}
/**
 * Reusable form renderer for the device install dialog's SHOW_FORM step. Consumes
 * the FormFieldDefinition[] parsed from the package's form.json directly — both
 * device-side and integration-side fields are merged into a single combined form
 * by the package author at export time.
 *
 * The renderer is presentation-only. The caller owns the FormGroup and supplies
 * the FormFieldDefinition[] array. Optional resolveImagePath callback maps
 * relative help-image paths to data URIs (the dialog supplies it from the parsed
 * package ZIP).
 */
export declare class InstallFormRendererComponent implements OnChanges {
    fields: FormFieldDefinition[];
    formGroup: UntypedFormGroup;
    resolveImagePath?: (path: string) => string;
    /** When true, PASSWORD inputs render unmasked by default (used by review mode). */
    reviewMode: boolean;
    /** Update: the fields the installed version's form didn't have, highlighted as new. */
    newFieldKeys?: Set<string>;
    passwordVisible: Record<string, boolean>;
    sections: FormSection[];
    advancedSections: FormSection[];
    private focusedControl;
    private keepFocusedError;
    /**
     * A new error shows only after the user leaves the field, so a value is not called wrong while it
     * is typed. An error already shown when the user enters the field stays until the value is valid.
     */
    readonly errorStateMatcher: ErrorStateMatcher;
    readonly FormFieldType: typeof FormFieldType;
    /** Render this field via the Secret picker widget (tb-secret-key-input). The picker
     *  itself accepts both plaintext and Secret references, so secretSupport=true means
     *  "this field MAY hold a Secret reference and the picker UI should be shown". */
    isSecretWidget(field: FormFieldDefinition): boolean;
    ngOnChanges(changes: SimpleChanges): void;
    private buildSections;
    /** The hint of a field that a defaultValueTemplate fills describes the filled value. */
    helpTextOf(field: FormFieldDefinition): string | undefined;
    togglePasswordVisible(key: string): void;
    regenerate(field: FormFieldDefinition): void;
    /** A resettable field the user changed shows a button that puts its defaultValue back. */
    canResetToDefault(field: FormFieldDefinition): boolean;
    resetToDefault(field: FormFieldDefinition): void;
    onFocus(field: FormFieldDefinition): void;
    onBlur(field: FormFieldDefinition): void;
    getPatternErrorMessage(field: FormFieldDefinition): string;
    /** True when the field fails a validator other than required and pattern (one the dialog added). */
    hasFieldError(field: FormFieldDefinition): boolean;
    imagePath(path: string): string;
    isNewField(field: FormFieldDefinition): boolean;
    static ɵfac: i0.ɵɵFactoryDeclaration<InstallFormRendererComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<InstallFormRendererComponent, "tb-install-form-renderer", never, { "fields": { "alias": "fields"; "required": false; }; "formGroup": { "alias": "formGroup"; "required": false; }; "resolveImagePath": { "alias": "resolveImagePath"; "required": false; }; "reviewMode": { "alias": "reviewMode"; "required": false; }; "newFieldKeys": { "alias": "newFieldKeys"; "required": false; }; }, {}, never, never, false, never>;
}
export {};
