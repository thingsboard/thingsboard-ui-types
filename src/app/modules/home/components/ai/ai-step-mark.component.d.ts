import { AiPlanMark } from '@home/components/ai/ai-action.models';
import * as i0 from "@angular/core";
export type AiStepMark = AiPlanMark | 'listen' | 'run' | 'stopped';
export declare class AiStepMarkComponent {
    mark: import("@angular/core").InputSignal<AiStepMark>;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiStepMarkComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AiStepMarkComponent, "tb-ai-step-mark", never, { "mark": { "alias": "mark"; "required": true; "isSignal": true; }; }, {}, never, never, false, never>;
}
