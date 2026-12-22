import { Observable } from 'rxjs';
import * as i0 from "@angular/core";
export declare class HomeRead<T> {
    private load;
    private card;
    private request;
    private apply;
    readonly reading: import("@angular/core").WritableSignal<boolean>;
    readonly failed: import("@angular/core").WritableSignal<boolean>;
    readonly fresh: import("@angular/core").WritableSignal<boolean>;
    readonly readAt: import("@angular/core").WritableSignal<number>;
    readonly last: T | null;
    constructor(load: HomeLoadService, card: string, request: () => Observable<T>, apply: (data: T) => void);
    start(): void;
    read(): void;
    keep(data: T): void;
}
/**
 * What Home keeps between visits, per user: each card's height at its width, so a skeleton takes the room the card had and
 * the read lands without moving the page; when each card was last read, for the foot of a failed refresh; and the last read
 * itself for the cards that show it at once (the person's own and slow-changing things).
 */
export declare class HomeLoadService {
    private store;
    private kept;
    private persistTimer;
    height(card: string, width: number): number | null;
    keepHeight(card: string, width: number, height: number): void;
    readAt(card: string): number | null;
    markRead(card: string): void;
    lastRead<T>(card: string): T | null;
    keepRead<T>(card: string, data: T): void;
    reader<T>(card: string, request: () => Observable<T>, apply: (data: T) => void): HomeRead<T>;
    private cardKey;
    private heightKey;
    private readKept;
    private persist;
    static ɵfac: i0.ɵɵFactoryDeclaration<HomeLoadService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<HomeLoadService>;
}
