import { OnDestroy, OnInit, TemplateRef } from '@angular/core';
import * as i0 from "@angular/core";
export declare class AiTipDirective implements OnInit, OnDestroy {
    private popover;
    private elementRef;
    private renderer;
    readonly template: import("@angular/core").InputSignal<TemplateRef<void>>;
    readonly tbAiTipTap: import("@angular/core").InputSignal<boolean>;
    private pointerType;
    private visibleSubscription;
    private hideSubscription;
    private unlistenKeydown;
    private unlistenOutside;
    private get trigger();
    ngOnInit(): void;
    ngOnDestroy(): void;
    onPointerEnter(event: PointerEvent): void;
    onMouseEnter(event: MouseEvent): void;
    onFocus(): void;
    onBlur(): void;
    onPointerDown(event: PointerEvent): void;
    onClick(): void;
    private armTapClose;
    private onShown;
    private onHidden;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiTipDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<AiTipDirective, "[tbAiTip]", never, { "template": { "alias": "tbAiTip"; "required": false; "isSignal": true; }; "tbAiTipTap": { "alias": "tbAiTipTap"; "required": false; "isSignal": true; }; }, {}, never, never, false, never>;
}
