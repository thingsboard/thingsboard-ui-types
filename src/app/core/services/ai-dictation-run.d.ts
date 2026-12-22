export type AiDictationFailure = 'not-allowed' | 'audio-capture' | 'busy' | 'network' | 'no-credits' | 'unauthorized' | 'running' | 'disabled' | 'dismissed' | 'error';
export interface AiDictationHandlers {
    ready(): void;
    words(text: string, final: boolean): void;
    ended(reason: string): void;
    failed(failure: AiDictationFailure, message?: string): void;
}
export interface AiDictationLevels {
    level: number;
    bands: [number, number, number];
}
export interface AiDictationOptions {
    url: string;
    token: () => Promise<string>;
    language: string;
    deviceId?: string | null;
}
export declare const aiMicFailure: (error: unknown) => AiDictationFailure;
export declare const aiMicConstraints: (deviceId?: string | null) => MediaStreamConstraints;
export declare class AiDictationMeter {
    private context;
    private analyser;
    private freq;
    private wave;
    constructor(context: AudioContext, source: AudioNode);
    read(): AiDictationLevels;
}
export declare const aiFollower: () => (x: number) => number;
export declare class AiMicInput {
    readonly context: AudioContext;
    readonly source: MediaStreamAudioSourceNode;
    private stream;
    private meter;
    readonly label: string;
    private constructor();
    static open(deviceId?: string | null, context?: AudioContext | null): Promise<AiMicInput>;
    levels(): AiDictationLevels;
    close(): void;
}
export declare class AiDictationRun {
    private options;
    private handlers;
    private socket;
    private input;
    private context;
    private worklet;
    private queued;
    private pending;
    private micOpen;
    private serverReady;
    private authed;
    private announced;
    private stopping;
    private over;
    private stopTimer;
    private words;
    deviceLabel: string;
    constructor(options: AiDictationOptions, handlers: AiDictationHandlers);
    start(): void;
    levels(): AiDictationLevels | null;
    get heardAnything(): boolean;
    stop(): void;
    abort(): void;
    private openSocket;
    private openMic;
    private onChunk;
    private onEvent;
    private announceReady;
    private finish;
    private fail;
    private teardown;
    private releaseMic;
    private socketOpen;
    private sendText;
    private closeSocket;
}
