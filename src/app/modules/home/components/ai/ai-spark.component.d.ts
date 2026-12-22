import * as i0 from "@angular/core";
interface SparkPart {
    d: string;
    values: string;
    keyTimes: string;
    keySplines: string;
    begin: string;
}
export declare class AiSparkComponent {
    readonly id: string;
    readonly fill: string;
    readonly still: boolean;
    readonly parts: SparkPart[];
    constructor();
    static ɵfac: i0.ɵɵFactoryDeclaration<AiSparkComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AiSparkComponent, "tb-ai-spark", never, {}, {}, never, never, false, never>;
}
export {};
