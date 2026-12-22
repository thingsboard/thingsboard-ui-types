import { DestroyRef } from '@angular/core';
import { EntityType } from '@shared/models/entity-type.models';
import { KeyFilter } from '@shared/models/query/query.models';
import * as i0 from "@angular/core";
export declare class HomeCountService {
    private telemetryWsService;
    private zone;
    private counts;
    watchEntityCount(entityType: EntityType, onCount: (count: number) => void, destroyRef: DestroyRef, keyFilters?: KeyFilter[]): () => void;
    reread(entityType: EntityType, keyFilters?: KeyFilter[]): void;
    private start;
    private key;
    static ɵfac: i0.ɵɵFactoryDeclaration<HomeCountService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<HomeCountService>;
}
