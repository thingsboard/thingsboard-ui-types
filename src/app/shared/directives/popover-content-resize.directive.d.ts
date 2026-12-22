import { AfterViewInit, OnDestroy } from '@angular/core';
import * as i0 from "@angular/core";
export declare class PopoverContentResizeDirective implements AfterViewInit, OnDestroy {
    private readonly elementRef;
    private readonly popover;
    private readonly resizeObserver;
    private readonly mutationObserver;
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    private observeChildren;
    static ɵfac: i0.ɵɵFactoryDeclaration<PopoverContentResizeDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<PopoverContentResizeDirective, "[tbPopoverContentResize]", never, {}, {}, never, never, false, never>;
}
