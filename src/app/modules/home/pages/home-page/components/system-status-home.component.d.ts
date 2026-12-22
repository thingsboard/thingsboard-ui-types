import { UpdateMessage } from '@shared/models/settings.models';
import { HomeSkeletonShape } from '@home/pages/home-page/components/home-skeleton.component';
import * as i0 from "@angular/core";
type SystemMetric = 'cpu' | 'ram' | 'disk';
type SystemLevel = 'crit' | 'warn' | '';
type ServiceSortKey = 'serviceId' | 'serviceType' | SystemMetric;
interface MetricConfig {
    id: SystemMetric;
    key: string;
    label: string;
    color: string;
}
interface ClusterService {
    serviceId: string;
    serviceType: string;
    cpuUsage: number;
    cpuCount: number;
    memoryUsage: number;
    totalMemory: number;
    discUsage: number;
    totalDiscSpace: number;
}
interface SystemWorst {
    metric: SystemMetric;
    value: number;
    level: SystemLevel;
    services: string[];
}
export declare class SystemStatusHomeComponent {
    readonly metrics: MetricConfig[];
    private telemetryWsService;
    private zone;
    private renderer;
    private translate;
    private host;
    private sysAdminHome;
    private readonly latest;
    private readonly history;
    private readonly window;
    readonly servicesPreview = 8;
    readonly servicesSlack = 2;
    readonly servicesLimit = 20;
    readonly expanded: import("@angular/core").WritableSignal<boolean>;
    readonly update: import("@angular/core").WritableSignal<UpdateMessage>;
    readonly sort: import("@angular/core").WritableSignal<[ServiceSortKey, "desc" | "asc"]>;
    readonly cluster: import("@angular/core").Signal<boolean>;
    readonly loaded: import("@angular/core").Signal<boolean>;
    readonly card: import("@home/pages/home-page/home-cards.models").HomeCardDefinition;
    private readonly load;
    private readonly clusterKey;
    readonly skeleton: HomeSkeletonShape;
    private subscriber;
    readonly services: import("@angular/core").Signal<ClusterService[]>;
    readonly sortedServices: import("@angular/core").Signal<ClusterService[]>;
    readonly shownServices: import("@angular/core").Signal<ClusterService[]>;
    readonly scrolling: import("@angular/core").Signal<boolean>;
    readonly gauges: import("@angular/core").Signal<{
        value: number;
        level: SystemLevel;
        total: string;
        tooltip: string;
        id: SystemMetric;
        key: string;
        label: string;
        color: string;
    }[]>;
    readonly worst: import("@angular/core").Signal<SystemWorst>;
    readonly callout: import("@angular/core").Signal<{
        level: "warn" | "crit";
        title: any;
        text: string;
    }>;
    readonly releaseHidden: import("@angular/core").Signal<boolean>;
    private readonly chartElement;
    private chart;
    constructor();
    retry(): void;
    sortBy(key: ServiceSortKey): void;
    sortIcon(key: ServiceSortKey): string;
    ariaSort(key: ServiceSortKey): string;
    serviceValue(service: ClusterService, metric: SystemMetric): number;
    serviceLevel(service: ClusterService, metric: SystemMetric): SystemLevel;
    serviceTooltip(service: ClusterService, metric: SystemMetric): string;
    showRelease(): void;
    private subscribe;
    private render;
    private option;
    private tooltip;
    private xLabel;
    private valueTooltip;
    private levelText;
    private metricName;
    private number;
    static ɵfac: i0.ɵɵFactoryDeclaration<SystemStatusHomeComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SystemStatusHomeComponent, "tb-system-status-home", never, {}, {}, never, never, false, never>;
}
export {};
