import { ControlValueAccessor } from '@angular/forms';
import { DeviceInfoFilter } from '@shared/models/device.models';
import * as i0 from "@angular/core";
export declare class DeviceInfoFilterComponent implements ControlValueAccessor {
    private fb;
    private destroyRef;
    deviceInfoFilterForm: import("@angular/forms").FormGroup<{
        deviceProfileId: import("@angular/forms").FormControl<import("../../../../shared/public-api").DeviceProfileId>;
        active: import("@angular/forms").FormControl<boolean>;
    }>;
    private propagateChange;
    constructor();
    registerOnChange(fn: any): void;
    registerOnTouched(_fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    writeValue(deviceInfoFilter?: DeviceInfoFilter): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<DeviceInfoFilterComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<DeviceInfoFilterComponent, "tb-device-info-filter", never, {}, {}, never, never, false, never>;
}
