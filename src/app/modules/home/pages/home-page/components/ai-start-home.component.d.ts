import * as i0 from "@angular/core";
export declare class AiStartHomeComponent {
    readonly newSolutionId = "new";
    private chats;
    private solutions;
    private panelService;
    private translate;
    private readonly devices;
    readonly resolved: import("@angular/core").Signal<boolean>;
    readonly show: import("@angular/core").Signal<boolean>;
    private readonly shownKey;
    readonly reserved: boolean;
    constructor();
    connectDevice(event: MouseEvent): void;
    private readShown;
    private writeShown;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiStartHomeComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AiStartHomeComponent, "tb-ai-start-home", never, {}, {}, never, never, false, never>;
}
