import { MpItemVersionView } from '@shared/models/iot-hub/iot-hub-version.models';
export declare const SHOW_RECORDS_TOOL = "show_records";
export declare const MAX_SHOWN_RECORDS = 20;
export interface AiRecordState {
    tone: 'ok' | 'off' | 'warn' | 'wait';
    label: string;
}
export interface AiAlarmState {
    severity: string;
    cleared: boolean;
    acknowledged: boolean;
    tip: string;
}
export interface AiHubMeta {
    type: string;
    creator?: string;
    verified?: boolean;
    installs?: string;
}
export interface AiRecordFact {
    label: string;
    value: string;
}
export interface AiRecordView {
    key: string;
    entityType: string;
    alarmRule: boolean;
    groupType?: string;
    name: string;
    meta: string;
    badge?: string;
    url?: string;
    state?: AiRecordState;
    alarm?: AiAlarmState;
    hub?: AiHubMeta;
    hubItem?: MpItemVersionView;
    description?: string;
    image?: string;
    imageUrl?: string;
    widgets?: number;
    square?: boolean;
    wide?: boolean;
}
export type AiRecordRef = {
    versionId: string;
} | {
    entityType: string;
    id: string;
};
export interface AiShownRecords {
    refs: AiRecordRef[];
    facts: AiRecordFact[];
    note?: string;
}
export declare function aiRecordKey(ref: AiRecordRef): string;
export declare function aiShownRecordsOf(args: unknown): AiShownRecords | null;
export declare function aiFactParts(value: string): Array<{
    text: string;
    code: boolean;
}>;
