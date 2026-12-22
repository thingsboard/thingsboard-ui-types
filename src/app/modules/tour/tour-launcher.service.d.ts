import { TourLauncherApi } from '@core/services/tour.service';
import * as i0 from "@angular/core";
export declare class TourLauncher implements TourLauncherApi {
    private dialog;
    private store;
    private router;
    private translate;
    private tourService;
    private tourPopup;
    private appRef;
    private environmentInjector;
    welcome(): void;
    assistantTour(): Promise<void>;
    private composerHasMic;
    private play;
    private spotlight;
    private destroy;
    private chatsList;
    private chatsButton;
    private newSolution;
    private composer;
    private openGetStarted;
    private until;
    private person;
    private markSeen;
    static ɵfac: i0.ɵɵFactoryDeclaration<TourLauncher, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<TourLauncher>;
}
