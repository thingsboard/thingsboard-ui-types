import { AfterViewInit, ElementRef } from '@angular/core';
import * as i0 from "@angular/core";
export type TourPerson = 'before' | 'new';
export interface WelcomeInvitationData {
    person: TourPerson;
}
export type WelcomeInvitationResult = 'tour' | 'later';
export declare class WelcomeInvitationComponent implements AfterViewInit {
    scenesRef: ElementRef<HTMLElement>;
    goRef: ElementRef<HTMLElement>;
    private data;
    private dialogRef;
    private translate;
    private dictation;
    readonly cards = 5;
    readonly cardNumbers: number[];
    readonly person: TourPerson;
    readonly step: import("@angular/core").WritableSignal<number>;
    readonly steps: import("@angular/core").Signal<number[]>;
    private frames;
    private context;
    private readonly coverWords;
    ngAfterViewInit(): void;
    show(k: number): void;
    next(): void;
    back(): void;
    later(): void;
    onKey(event: KeyboardEvent): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<WelcomeInvitationComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<WelcomeInvitationComponent, "tb-welcome-invitation", never, {}, {}, never, never, false, never>;
}
