import { EventEmitter } from '@angular/core';
import * as i0 from "@angular/core";
export declare class TourPopupComponent {
    private static count;
    readonly titleId: string;
    title: string;
    text: string;
    count: string | null;
    skipLabel: string | null;
    nextLabel: string;
    closable: boolean;
    hint: boolean;
    foot: string | null;
    next: EventEmitter<void>;
    skip: EventEmitter<void>;
    closed: EventEmitter<void>;
    static ɵfac: i0.ɵɵFactoryDeclaration<TourPopupComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<TourPopupComponent, "tb-tour-popup", never, { "title": { "alias": "title"; "required": false; }; "text": { "alias": "text"; "required": false; }; "count": { "alias": "count"; "required": false; }; "skipLabel": { "alias": "skipLabel"; "required": false; }; "nextLabel": { "alias": "nextLabel"; "required": false; }; "closable": { "alias": "closable"; "required": false; }; "hint": { "alias": "hint"; "required": false; }; "foot": { "alias": "foot"; "required": false; }; }, { "next": "next"; "skip": "skip"; "closed": "closed"; }, never, never, false, never>;
}
