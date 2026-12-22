import { Observable } from 'rxjs';
import { IModulesMap } from '@modules/common/modules-map.models';
declare class LazyModulesMap implements IModulesMap {
    private modulesMap$;
    init(): Observable<any>;
}
export declare const lazyModulesMap: LazyModulesMap;
export {};
