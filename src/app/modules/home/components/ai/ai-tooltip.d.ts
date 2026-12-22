import { Provider } from '@angular/core';
import { MatTooltipDefaultOptions } from '@angular/material/tooltip';
import * as i0 from "@angular/core";
export declare const AI_TOOLTIP_OPTIONS: MatTooltipDefaultOptions;
export declare const AI_TOOLTIP_PROVIDERS: Provider[];
export declare class AiTooltipChainDirective {
    private tooltip;
    private host;
    private inChat;
    onEnter(): void;
    onLeave(): void;
    onFocus(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiTooltipChainDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<AiTooltipChainDirective, "[matTooltip]", never, {}, {}, never, never, false, never>;
}
export declare class AiTipIfCutDirective {
    private tooltip;
    private host;
    check(): void;
    onFocus(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiTipIfCutDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<AiTipIfCutDirective, "[aiTipIfCut]", never, {}, {}, never, never, false, never>;
}
