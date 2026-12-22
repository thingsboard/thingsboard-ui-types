import { NotificationMessage } from '@core/notification/notification.models';
export type AiToastKind = 'success' | 'info' | 'error';
export declare const aiToast: (message: string, kind: AiToastKind, target?: string, action?: {
    label: string;
    run: () => void;
}) => NotificationMessage;
export declare const AI_SERVICE_FAILURES: readonly ["connection", "timed-out", "unavailable"];
export type AiServiceFailure = typeof AI_SERVICE_FAILURES[number];
export declare const aiServiceFailureOf: (error: unknown) => AiServiceFailure | null;
export declare const aiServiceUnreachable: (error: unknown) => boolean;
export declare const aiServiceFailureNotice: (failure: AiServiceFailure, action: "send" | "answer" | "again") => {
    icon: string;
    key: string;
};
export declare const aiServiceSendStillKey: (key: string) => string;
export declare const AI_SERVICE_SEND_FAILURE_KEYS: readonly string[];
