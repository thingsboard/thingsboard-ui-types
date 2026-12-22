import { ElementRef, TemplateRef } from '@angular/core';
import { ControlValueAccessor } from '@angular/forms';
import * as i0 from "@angular/core";
export type NgxHmCarouselAlign = 'left' | 'center' | 'right';
export type NgxHmCarouselDirection = 'left' | 'right';
export interface NgxHmCarouselDotContext {
    $implicit: {
        index: number;
        currentIndex: number;
    };
}
export declare class NgxHmCarouselItemDirective {
    static ɵfac: i0.ɵɵFactoryDeclaration<NgxHmCarouselItemDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<NgxHmCarouselItemDirective, "[ngx-hm-carousel-item]", never, {}, {}, never, never, true, never>;
}
/** @deprecated Renders its content right away. */
export declare class NgxHmCarouselDynamicDirective {
    index: import("@angular/core").InputSignal<number>;
    length: import("@angular/core").InputSignal<number>;
    show: import("@angular/core").InputSignal<number>;
    currentI: import("@angular/core").InputSignal<number>;
    constructor();
    static ɵfac: i0.ɵɵFactoryDeclaration<NgxHmCarouselDynamicDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<NgxHmCarouselDynamicDirective, "[ngxHmCarouselDynamic]", never, { "index": { "alias": "ngxHmCarouselDynamic"; "required": false; "isSignal": true; }; "length": { "alias": "ngxHmCarouselDynamicLength"; "required": false; "isSignal": true; }; "show": { "alias": "ngxHmCarouselDynamicShow"; "required": false; "isSignal": true; }; "currentI": { "alias": "ngxHmCarouselDynamicIndex"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
export declare class NgxHmCarouselComponent implements ControlValueAccessor {
    private zone;
    private host;
    /** @deprecated No effect. */
    data: import("@angular/core").InputSignal<unknown[]>;
    /** @deprecated No effect. */
    aniTime: import("@angular/core").InputSignal<number>;
    /** Added to the slides container when it moves to another slide; the consumer styles the transition. */
    aniClass: import("@angular/core").InputSignal<string>;
    /** Replaces `aniClass` when autoplay moves the slides. */
    aniClassAuto: import("@angular/core").InputSignal<string>;
    /** Share of the slide width a drag must cover to change the slide; `false` leaves it to the swipe speed. */
    panBoundary: import("@angular/core").InputSignal<number | false>;
    align: import("@angular/core").InputSignal<NgxHmCarouselAlign>;
    notDrag: import("@angular/core").InputSignal<boolean>;
    /** Autoplay pauses while the mouse is over the carousel. */
    mouseEnable: import("@angular/core").InputSignal<boolean>;
    /** Added to `autoplay-speed` between autoplay steps, in ms. */
    delay: import("@angular/core").InputSignal<number>;
    direction: import("@angular/core").InputSignal<NgxHmCarouselDirection>;
    scrollNum: import("@angular/core").InputSignal<number>;
    isDragMany: import("@angular/core").InputSignal<boolean>;
    /** In px/ms. */
    swipeVelocity: import("@angular/core").InputSignal<number>;
    /** @deprecated No effect; `show-num="auto"` shows one slide. */
    breakpoint: import("@angular/core").InputSignal<unknown[]>;
    disableDrag: import("@angular/core").InputSignal<boolean>;
    infinite: import("@angular/core").InputSignal<boolean>;
    speed: import("@angular/core").InputSignal<number>;
    /** @deprecated No effect. */
    recognizers: import("@angular/core").InputSignal<unknown[]>;
    stopPanListener: import("@angular/core").InputSignal<boolean>;
    showNum: import("@angular/core").InputSignal<number | "auto">;
    autoplay: import("@angular/core").InputSignal<boolean>;
    protected root: import("@angular/core").Signal<ElementRef<HTMLElement>>;
    protected itemElms: import("@angular/core").Signal<readonly ElementRef<any>[]>;
    protected contentPrev: import("@angular/core").Signal<TemplateRef<any>>;
    protected contentNext: import("@angular/core").Signal<TemplateRef<any>>;
    protected contentDot: import("@angular/core").Signal<TemplateRef<NgxHmCarouselDotContext>>;
    protected index: import("@angular/core").WritableSignal<number>;
    protected grabbing: import("@angular/core").WritableSignal<boolean>;
    protected count: import("@angular/core").Signal<number>;
    protected dragEnabled: import("@angular/core").Signal<boolean>;
    private shown;
    /** Slides between the left edge of the viewport and the selected slide. */
    private alignShift;
    private loop;
    private maxIndex;
    private rendered;
    private animation;
    private labelledItems;
    private hovered;
    private focused;
    private autoplayTimer;
    private pointerId;
    private dragging;
    private startX;
    private startY;
    private samples;
    private suppressClick;
    private onChange;
    private onTouched;
    constructor();
    get currentIndex(): number;
    set currentIndex(index: number);
    writeValue(value: number): void;
    registerOnChange(fn: (index: number) => void): void;
    registerOnTouched(fn: () => void): void;
    goTo(index: number, fromAutoplay?: boolean): void;
    protected step(direction: number): void;
    /** Handles the prev/next areas and the dots; keyboard users switch slides with the arrow keys. */
    protected onClick(event: Event): void;
    protected onArrowKey(event: Event, direction: number): void;
    protected onHover(hovered: boolean): void;
    /** Autoplay pauses while the keyboard focus is inside; a mouse click on a slide does not pause it. */
    protected onFocusIn(event: FocusEvent): void;
    protected onFocusOut(): void;
    private select;
    private get container();
    private layout;
    /** Moves the slides to the selected one, shifted by `dragOffset` px while dragging. */
    private move;
    private restartAutoplay;
    private stopAutoplay;
    private listenPointer;
    private onPointerDown;
    private onPointerMove;
    private onPointerUp;
    /** Slides to move on release: by the covered distance, otherwise by the release speed. */
    private swipeSteps;
    static ɵfac: i0.ɵɵFactoryDeclaration<NgxHmCarouselComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<NgxHmCarouselComponent, "ngx-hm-carousel", never, { "data": { "alias": "data"; "required": false; "isSignal": true; }; "aniTime": { "alias": "aniTime"; "required": false; "isSignal": true; }; "aniClass": { "alias": "aniClass"; "required": false; "isSignal": true; }; "aniClassAuto": { "alias": "aniClassAuto"; "required": false; "isSignal": true; }; "panBoundary": { "alias": "pan-boundary"; "required": false; "isSignal": true; }; "align": { "alias": "align"; "required": false; "isSignal": true; }; "notDrag": { "alias": "not-follow-pan"; "required": false; "isSignal": true; }; "mouseEnable": { "alias": "mouse-enable"; "required": false; "isSignal": true; }; "delay": { "alias": "between-delay"; "required": false; "isSignal": true; }; "direction": { "alias": "autoplay-direction"; "required": false; "isSignal": true; }; "scrollNum": { "alias": "scroll-num"; "required": false; "isSignal": true; }; "isDragMany": { "alias": "drag-many"; "required": false; "isSignal": true; }; "swipeVelocity": { "alias": "swipe-velocity"; "required": false; "isSignal": true; }; "breakpoint": { "alias": "breakpoint"; "required": false; "isSignal": true; }; "disableDrag": { "alias": "disable-drag"; "required": false; "isSignal": true; }; "infinite": { "alias": "infinite"; "required": false; "isSignal": true; }; "speed": { "alias": "autoplay-speed"; "required": false; "isSignal": true; }; "recognizers": { "alias": "recognizers"; "required": false; "isSignal": true; }; "stopPanListener": { "alias": "stopPanListener"; "required": false; "isSignal": true; }; "showNum": { "alias": "show-num"; "required": false; "isSignal": true; }; "autoplay": { "alias": "autoplay"; "required": false; "isSignal": true; }; }, {}, ["itemElms", "contentPrev", "contentNext", "contentDot"], ["[ngx-hm-carousel-container]"], true, never>;
}
