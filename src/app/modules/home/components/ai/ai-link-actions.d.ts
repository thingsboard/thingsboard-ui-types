import { InjectionToken } from '@angular/core';
/**
 * An action a reply can offer as a button: a link in the reply to `path?param=true` (for example
 * `/billing?cancelSubscription=true`), alone in its paragraph, shows as a button that runs the action in place.
 * Elsewhere, or when the user may not run it, the link stays a plain link to the page, which handles the parameter
 * itself.
 *
 * `available()` must answer synchronously; it is checked when the reply renders and again on click. A `destructive`
 * action (one that deletes something, even after a confirmation) shows in a warning style.
 *
 * Register each action as its own multi provider:
 * `{provide: AI_LINK_ACTIONS, multi: true, useFactory: (): AiLinkAction => ({path: '/billing', ...})}`
 */
export interface AiLinkAction {
    path: string;
    param: string;
    icon: string;
    destructive?: boolean;
    available(): boolean;
    run(): void;
}
export declare const AI_LINK_ACTIONS: InjectionToken<AiLinkAction[]>;
export declare function aiLinkActionOf(link: HTMLAnchorElement, actions: readonly AiLinkAction[]): AiLinkAction | null;
export declare function decorateLinkActions(root: HTMLElement, actions: readonly AiLinkAction[]): void;
