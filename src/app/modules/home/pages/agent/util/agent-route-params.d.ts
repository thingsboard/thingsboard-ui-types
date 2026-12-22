import { ActivatedRouteSnapshot, Router } from '@angular/router';
export declare function resolveAgentIdParam(route: ActivatedRouteSnapshot): string | undefined;
export declare function agentEntityUrl(route: ActivatedRouteSnapshot, agentId: string, ...tail: Array<string>): string;
export declare function isAgentsSectionPath(path: string): boolean;
export declare function agentsListUrl(route: ActivatedRouteSnapshot, agentId: string): string;
export declare function agentTabsBackUrl(route: ActivatedRouteSnapshot): string | null;
export declare function currentAgentRouteSnapshot(router: Router): ActivatedRouteSnapshot;
