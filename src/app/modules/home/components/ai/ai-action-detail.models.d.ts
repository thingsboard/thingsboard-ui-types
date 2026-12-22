import { AiAction } from '@shared/models/ai-chat.models';
import { AiWordList } from '@home/components/ai/ai-action.models';
export interface AiDetailEntity {
    id?: string;
    entityType?: string;
    name?: string;
}
export type AiDetailParam = string | number | AiDetailEntity | AiWordList;
export interface AiDetailText {
    key: string;
    params?: Record<string, AiDetailParam>;
}
export interface AiDetailRecord {
    entityType: string;
    groupType?: string;
    id?: string;
    name: string;
    meta?: string;
    severity?: string;
    status?: string;
    since?: string;
}
export interface AiDetailHubItem {
    id: string;
    name: string;
    vendor?: string;
    description?: string;
}
export interface AiDetailValue {
    key: string;
    value: string;
    time?: number;
}
export interface AiDetailSeries {
    key: string;
    points: number;
    min?: number;
    max?: number;
    last?: number;
    lastText?: string;
    changes?: number;
    from: number;
    to: number;
    path: string;
    dot: number;
}
export interface AiDetailFact {
    label: string;
    raw?: boolean;
    value?: string;
    say?: AiDetailText;
    entity?: AiDetailEntity;
    mono?: boolean;
    secret?: boolean;
    images?: {
        current?: string;
        value?: string;
        currentText?: string;
        valueText?: string;
    };
    chip?: {
        icon?: string;
        image?: string;
    };
    change?: boolean;
    was?: string;
    long?: boolean;
}
export interface AiDetailCommand {
    label: string;
    text: string;
}
export interface AiDetailLink {
    title: string;
    url: string;
    from: string;
    snippet?: string;
}
export type AiDetailBlock = {
    type: 'records';
    label?: AiDetailText;
    rows: AiDetailRecord[];
    total?: number;
} | {
    type: 'hub';
    rows: AiDetailHubItem[];
} | {
    type: 'values';
    label?: AiDetailText;
    entity?: AiDetailEntity;
    rows: AiDetailValue[];
} | {
    type: 'series';
    entity?: AiDetailEntity;
    rows: AiDetailSeries[];
} | {
    type: 'keys';
    label?: AiDetailText;
    keys: string[];
} | {
    type: 'facts';
    rows: AiDetailFact[];
} | {
    type: 'list';
    label?: AiDetailText;
    rows: Array<string | AiDetailText>;
} | {
    type: 'commands';
    rows: AiDetailCommand[];
} | {
    type: 'links';
    rows: AiDetailLink[];
} | {
    type: 'markdown';
    text: string;
} | {
    type: 'code';
    label: string;
    text: string;
    lang?: string;
    title?: string;
} | {
    type: 'note';
    text: AiDetailText;
} | {
    type: 'found';
    text: AiDetailText;
} | {
    type: 'text';
    text: string;
} | {
    type: 'json';
    label: string;
    text: string;
} | {
    type: 'images';
    rows: AiDetailImage[];
} | {
    type: 'warning';
    label?: AiDetailText;
    rows: Array<string | AiDetailText>;
};
export interface AiDetailImage {
    label?: AiDetailText;
    url: string;
}
export interface AiDetailView {
    hood?: AiDetailText;
    blocks: AiDetailBlock[];
}
export type AiDetailNames = ReadonlyMap<string, AiDetailEntity>;
export interface AiStepView {
    askedFor?: AiDetailText;
    blocks: AiDetailBlock[];
    under: AiDetailBlock[];
}
export declare function aiStepView(action: AiAction, names: AiDetailNames): AiStepView;
export declare function aiParse(value: unknown): unknown;
export declare function aiValueText(value: unknown): string;
export declare const aiHumanize: (key: string) => string;
export declare function aiActionDetailView(action: AiAction, names: AiDetailNames): AiDetailView;
export declare function aiDateText(date: Date, locale?: string): string;
export declare function aiDetailNames(messages: Array<{
    from: string;
    data?: any;
    references?: Array<{
        id: string;
        name: string;
        entityType: string;
    }>;
}>, previous?: AiDetailNames): AiDetailNames;
