import * as i0 from "@angular/core";
/**
 * Moves a tab opened before an upgrade to the new UI build: on the next page change once the update is noticed, or
 * when a page fails to load a chunk the upgrade removed. Nothing is reloaded while a page has unsaved changes.
 */
export declare class AppUpdateService {
    private router;
    private outletContexts;
    private location;
    private zone;
    private document;
    private window;
    private toast;
    private translate;
    private injector;
    private readonly buildId;
    private readonly indexUrl;
    private updateAvailable;
    private reloading;
    private lastCheck;
    private check;
    constructor();
    private loadUpdateOnNavigation;
    private handleNavigationError;
    private showUpdateToast;
    private canReload;
    private reloadAt;
    private isReportView;
    private checkInBackground;
    private checkBuild;
    private fetchBuildState;
    private hasUnsavedChanges;
    private hasDirtyRoutedComponent;
    static ɵfac: i0.ɵɵFactoryDeclaration<AppUpdateService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<AppUpdateService>;
}
