import * as i0 from "@angular/core";
export interface TourLauncherApi {
    welcome(): void;
    assistantTour(): Promise<void>;
}
export declare class TourService {
    readonly active: import("@angular/core").WritableSignal<boolean>;
    private store;
    private injector;
    private userPermissions;
    private chats;
    private dialog;
    private launcher;
    private offered;
    aiAvailable(): boolean;
    offerWelcome(): void;
    playAssistantTour(): void;
    private seen;
    private load;
    static ɵfac: i0.ɵɵFactoryDeclaration<TourService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<TourService>;
}
