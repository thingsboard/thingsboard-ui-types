import { AfterViewInit, EventEmitter } from '@angular/core';
import { MatCalendar } from '@angular/material/datepicker';
import { TbPopoverComponent } from '@shared/components/popover.component';
import * as i0 from "@angular/core";
export interface AiPickedDay {
    date: Date;
    time: string;
}
export declare class AiDatePanelComponent implements AfterViewInit {
    calendar: MatCalendar<Date>;
    selected: Date;
    time: string;
    popover: TbPopoverComponent;
    readonly minDate: Date;
    readonly applied: EventEmitter<AiPickedDay>;
    timeWrong: boolean;
    private cd;
    private host;
    ngAfterViewInit(): void;
    hasFocus(): boolean;
    select(date: Date): void;
    typeTime(field: HTMLInputElement): void;
    settleTime(field: HTMLInputElement): void;
    stepTime(field: HTMLInputElement, minutes: number): void;
    apply(field: HTMLInputElement): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiDatePanelComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AiDatePanelComponent, "tb-ai-date-panel", never, {}, {}, never, never, false, never>;
}
