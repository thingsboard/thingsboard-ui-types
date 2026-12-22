import * as i0 from "@angular/core";
export type HomeSkeletonShape = 'alarms' | 'devices' | 'notifications' | 'activity' | 'dashboards' | 'links' | 'usage' | 'system' | 'system-cluster' | 'install' | 'license' | 'get-started-sys-admin' | 'qr';
type Width = number | string;
type Part = {
    kind: 'bar';
    width: Width;
    end?: boolean;
} | {
    kind: 'dot';
    size: number;
    end?: boolean;
} | {
    kind: 'block';
    width: Width;
    height: Width;
} | {
    kind: 'stack';
    parts: Part[];
};
type Section = {
    kind: 'tiles';
    count: number;
} | {
    kind: 'rows';
    rows: Part[][];
    head?: Part[];
    look?: 'tall' | 'plain';
} | {
    kind: 'chart';
} | {
    kind: 'foot';
} | {
    kind: 'kicker';
    width: number;
} | {
    kind: 'part';
    part: Part;
};
export declare class HomeSkeletonComponent {
    shape: import("@angular/core").InputSignal<HomeSkeletonShape>;
    delay: import("@angular/core").InputSignal<number>;
    readonly sections: import("@angular/core").Signal<Section[]>;
    readonly chartLabels: number[];
    size(value: Width): string;
    tiles(section: Section): number[];
    rowsOf(section: Section): Part[][];
    head(section: Section): Part[] | null;
    look(section: Section): string | null;
    kickerWidth(section: Section): number;
    partOf(section: Section): Part | null;
    static ɵfac: i0.ɵɵFactoryDeclaration<HomeSkeletonComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<HomeSkeletonComponent, "tb-home-skeleton", never, { "shape": { "alias": "shape"; "required": true; "isSignal": true; }; "delay": { "alias": "delay"; "required": false; "isSignal": true; }; }, {}, never, never, false, never>;
}
export {};
