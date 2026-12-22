import { Observable } from 'rxjs';
import { AiDictationHandlers, AiDictationRun } from '@core/services/ai-dictation-run';
import * as i0 from "@angular/core";
export interface AiDictationInfo {
    enabled: boolean;
    maxSeconds?: number;
}
export interface AiDictationComposer {
    element(): HTMLElement | undefined;
    hasFocus(): boolean;
    toggle(): void;
}
export interface AiDictationHandle {
    stop(): void;
}
export declare const AI_DICTATION_MOD: string;
export declare class AiDictationService {
    private http;
    private zone;
    private dialog;
    private translate;
    private auth;
    readonly enabled: import("@angular/core").WritableSignal<boolean>;
    private info$;
    private offSince;
    private composers;
    private active;
    private listening;
    getInfo(): Observable<AiDictationInfo>;
    refresh(): void;
    turnedOff(): void;
    addComposer(composer: AiDictationComposer): () => void;
    claim(handle: AiDictationHandle): void;
    release(handle: AiDictationHandle): void;
    open(handlers: AiDictationHandlers, deviceId?: string | null): AiDictationRun;
    private freshToken;
    private supported;
    private url;
    private listen;
    private onKeydown;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiDictationService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<AiDictationService>;
}
