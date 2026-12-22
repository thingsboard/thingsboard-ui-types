import { Renderer2, ViewContainerRef } from '@angular/core';
import { TbPopoverService } from '@shared/components/popover.service';
import { PopoverPreferredPlacement } from '@shared/components/popover.models';
import * as i0 from "@angular/core";
export interface TourPopupConfig {
    target: Element;
    hostView: ViewContainerRef;
    renderer: Renderer2;
    placement: PopoverPreferredPlacement;
    title: string;
    text: string;
    nextLabel: string;
    count?: string | null;
    skipLabel?: string | null;
    closable?: boolean;
    hint?: boolean;
    foot?: string | null;
    onNext?: () => void;
    onSkip?: () => void;
    onClose?: () => void;
    onEscape?: () => void;
    onHidden?: () => void;
}
export declare const escapeTourText: (text: string) => string;
export interface TourPopupRef {
    close(): void;
}
export declare class TourPopupService {
    private popoverService;
    constructor(popoverService: TbPopoverService);
    show(config: TourPopupConfig): TourPopupRef;
    static ɵfac: i0.ɵɵFactoryDeclaration<TourPopupService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<TourPopupService>;
}
