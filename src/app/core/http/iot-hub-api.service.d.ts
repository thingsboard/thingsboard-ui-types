import { HttpClient } from '@angular/common/http';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { PageData } from '@shared/models/page/page-data';
import { PageLink } from '@shared/models/page/page-link';
import { MpItemVersionQuery, MpItemVersionView } from '@shared/models/iot-hub/iot-hub-version.models';
import { CreatorView } from '@shared/models/iot-hub/iot-hub-creator.models';
import { DevicePackageEntityState, DevicePackageRequest, DevicePackageResult, IotHubInstalledItem, IotHubInstalledItemKeptEntities, InstallItemVersionResult, InstallPlan, InstallPlanResult, UpdateItemVersionResult, ItemPublishedVersionInfo } from '@shared/models/iot-hub/iot-hub-installed-item.models';
import { ItemType, ItemTypeFilterInfo, WidgetCategory } from '@shared/models/iot-hub/iot-hub-item.models';
import { AppState } from '@core/core.state';
import { ResolvedDeviceConnectivitySettings } from '@shared/models/settings.models';
import * as i0 from "@angular/core";
export declare function tbVersionToInt(version: string): number;
export declare function tbVersionIntToString(version: number): string;
export declare function iotHubResourceUrl(baseUrl: string, path: string): string;
export interface IotHubRequestConfig {
    ignoreLoading?: boolean;
    ignoreErrors?: boolean;
}
export declare class IotHubApiService {
    private http;
    private store;
    constructor(http: HttpClient, store: Store<AppState>);
    get baseUrl(): string;
    resolveResourceUrl(path: string): string;
    getPublishedVersions(query: MpItemVersionQuery, config?: IotHubRequestConfig): Observable<PageData<MpItemVersionView>>;
    /** What this platform can install: items of every edition, nothing built for a newer ThingsBoard. */
    private platformScope;
    /** Fills in the platform scope wherever the caller did not set it. */
    private applyPlatformFilters;
    private platformScopeParams;
    getFilterInfo(itemType: ItemType, config?: IotHubRequestConfig): Observable<ItemTypeFilterInfo>;
    getWidgetCategories(textSearch?: string, scadaFirst?: boolean, creatorVerified?: boolean, config?: IotHubRequestConfig): Observable<WidgetCategory[]>;
    getVersionInfo(versionId: string, config?: IotHubRequestConfig): Observable<MpItemVersionView>;
    getPublishedVersion(itemId: string, config?: IotHubRequestConfig): Observable<MpItemVersionView>;
    /**
     * Resolves the listing item-version that matches the caller's edition
     * and platform version.
     *
     * Backend: GET /api/listings/public/by-slug/{slug}/item-version
     *
     * On success → 200 with `MpItemVersionView`.
     * On miss   → 404 with a `ListingItemVersionNotFound` body shape
     *             (`noMatchingVersions`, `peRequired`, or
     *             `minTbVersionRequired`). Callers should inspect
     *             `HttpErrorResponse.error` to differentiate.
     */
    getListingItemVersion(slug: string, config?: IotHubRequestConfig): Observable<MpItemVersionView>;
    getVersionReadme(versionId: string, config?: IotHubRequestConfig): Observable<string>;
    getVersionFileData(versionId: string, config?: IotHubRequestConfig): Observable<Blob>;
    getConnectivitySettings(config?: IotHubRequestConfig): Observable<ResolvedDeviceConnectivitySettings>;
    installItemVersion(versionId: string, config?: IotHubRequestConfig, data?: any): Observable<InstallItemVersionResult>;
    resolveInstallPlan(versionId: string, config?: IotHubRequestConfig): Observable<InstallPlan>;
    installPlan(plan: InstallPlan, data?: any, config?: IotHubRequestConfig): Observable<InstallPlanResult>;
    updateItemVersion(installedItemId: string, versionId: string, config?: IotHubRequestConfig, force?: boolean): Observable<UpdateItemVersionResult>;
    getInstalledItemIds(config?: IotHubRequestConfig): Observable<string[]>;
    getInstalledItemCounts(itemType: string, config?: IotHubRequestConfig): Observable<Record<string, number>>;
    getInstalledItems(pageLink: PageLink, itemTypes?: string | string[], itemId?: string, config?: IotHubRequestConfig): Observable<PageData<IotHubInstalledItem>>;
    /** Body: published version id by item id; returns items installed in a different version. */
    getInstalledItemsWithUpdates(pageLink: PageLink, itemTypes: string[] | null, publishedVersionIds: Record<string, string>, config?: IotHubRequestConfig): Observable<PageData<IotHubInstalledItem>>;
    getInstalledItemsCount(itemType?: string, config?: IotHubRequestConfig): Observable<number>;
    deleteInstalledItem(installedItemId: string, config?: IotHubRequestConfig): Observable<void>;
    /** The entities of an installed device package as they are now: whether they exist, changed since, or are shared. */
    checkDeviceUpdate(installedItemId: string, config?: IotHubRequestConfig): Observable<DevicePackageEntityState[]>;
    /** Applies a device package update in one transaction: all of it, or nothing. */
    updateDevicePackage(installedItemId: string, request: DevicePackageRequest, config?: IotHubRequestConfig): Observable<DevicePackageResult>;
    /** Installs a device package in one transaction: all of its entities and the installed item, or nothing. */
    installDevicePackage(request: DevicePackageRequest, config?: IotHubRequestConfig): Observable<DevicePackageResult>;
    getInstalledItemKeptEntities(installedItemId: string, config?: IotHubRequestConfig): Observable<IotHubInstalledItemKeptEntities>;
    getItemsPublishedVersions(itemIds: string[], config?: IotHubRequestConfig): Observable<ItemPublishedVersionInfo[]>;
    getCreatorProfile(creatorId: string, config?: IotHubRequestConfig): Observable<CreatorView>;
    private installedItemsQuery;
    private buildParams;
    static ɵfac: i0.ɵɵFactoryDeclaration<IotHubApiService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<IotHubApiService>;
}
