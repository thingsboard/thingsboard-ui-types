import { Observable } from 'rxjs';
import { AiPlatformLimit } from '@shared/models/ai-chat.models';
import * as i0 from "@angular/core";
type RequestState = 'idle' | 'sending' | 'sent' | 'failed';
type LimitAction = 'request' | 'license' | 'pricing' | 'none';
interface LimitView {
    icon: string;
    title: string;
    action: LimitAction;
    requestLabel?: string;
    storageKey: string;
    send?: () => Observable<void>;
}
export declare class AiLimitOutComponent {
    platformLimit: import("@angular/core").InputSignal<AiPlatformLimit>;
    dismissed: import("@angular/core").OutputEmitterRef<void>;
    private notificationService;
    private translate;
    private readonly store;
    private readonly user;
    private readonly authState;
    readonly pricingUrl = "https://thingsboard.io/pricing/";
    readonly state: import("@angular/core").WritableSignal<RequestState>;
    readonly view: import("@angular/core").Signal<LimitView>;
    readonly noticeText: import("@angular/core").Signal<string>;
    constructor();
    request(): void;
    private count;
    private viewOf;
    private entities;
    private say;
    private wasRequested;
    private rememberRequested;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiLimitOutComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AiLimitOutComponent, "tb-ai-limit-out", never, { "platformLimit": { "alias": "platformLimit"; "required": true; "isSignal": true; }; }, { "dismissed": "dismissed"; }, never, never, false, never>;
}
export {};
