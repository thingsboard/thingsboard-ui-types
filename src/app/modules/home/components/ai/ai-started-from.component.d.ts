import { AiStartedFrom } from '@shared/models/solution-creator.models';
import * as i0 from "@angular/core";
interface AiPage {
    name: string;
    url?: string;
}
export declare class AiStartedFromComponent {
    from: import("@angular/core").InputSignal<AiStartedFrom>;
    page: import("@angular/core").WritableSignal<AiPage>;
    kind: import("@angular/core").Signal<import("@home/components/ai/ai-action.models").AiEntityKind>;
    private entityService;
    private calculatedFieldsService;
    private translate;
    private destroyRef;
    private loading;
    constructor();
    private resolve;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiStartedFromComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AiStartedFromComponent, "tb-ai-started-from", never, { "from": { "alias": "from"; "required": true; "isSignal": true; }; }, {}, never, never, false, never>;
}
export {};
