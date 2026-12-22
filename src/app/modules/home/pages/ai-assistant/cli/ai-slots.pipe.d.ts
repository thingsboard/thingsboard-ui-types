import { PipeTransform } from '@angular/core';
import * as i0 from "@angular/core";
export interface AiSlotPart {
    text?: string;
    slot?: string;
}
export declare function aiSlotParts(text: string): AiSlotPart[];
export declare class AiSlotsPipe implements PipeTransform {
    private translate;
    private cacheKey;
    private cached;
    transform(key: string): AiSlotPart[];
    static ɵfac: i0.ɵɵFactoryDeclaration<AiSlotsPipe, never>;
    static ɵpipe: i0.ɵɵPipeDeclaration<AiSlotsPipe, "tbAiSlots", false>;
}
