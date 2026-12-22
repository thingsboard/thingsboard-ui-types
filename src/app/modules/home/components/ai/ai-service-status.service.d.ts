import * as i0 from "@angular/core";
export declare class AiServiceStatusService {
    private static readonly RETRY_MS;
    private readonly chats;
    private readonly downState;
    readonly down: import("@angular/core").Signal<boolean>;
    private retry;
    private probing;
    report(error: unknown): boolean;
    private probe;
    private back;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiServiceStatusService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<AiServiceStatusService>;
}
