import { AiQuestion } from '@shared/models/solution-creator.models';
import { TranslateService } from '@ngx-translate/core';
import type { AiAction } from '@shared/models/ai-chat.models';
export type { AiAction, AiActionStatus } from '@shared/models/ai-chat.models';
export type AiSpinKind = 'think' | 'gen' | 'install' | 'listen' | 'stop';
export interface AiActionWords {
    key: string;
    params?: Record<string, string | AiWordList>;
    kind: AiSpinKind;
}
export type AiWorkMoment = 'reading-request' | 'going-through-results' | 'applying-change' | 'reading-what-to-change' | 'preparing-next-step' | 'reconnecting';
export interface AiWorkState {
    moment: AiWorkMoment;
    since: number;
    headline?: string;
}
export declare const isHiddenAiAction: (tool: string) => boolean;
export declare function aiGroupableRead(action: AiAction): boolean;
export declare const SUGGEST_PROMPTS_TOOL = "suggest_next_prompts";
export declare const ASK_USER_TOOL = "ask_user";
export declare const PROPOSE_PLAN_TOOL = "propose_plan";
export declare const CITE_SOURCES_TOOL = "cite_sources";
export declare const HUB_INSTALL_TOOLS: ReadonlySet<string>;
export interface AiSource {
    url: string;
    title: string;
    from: string;
    quote?: string;
    icon: string;
    external: boolean;
}
export declare function aiSourcesOf(args: unknown): AiSource[];
export declare const UPDATE_PLAN_TOOL = "update_plan";
export declare const HAND_OVER_TOOL = "hand_over";
export declare const CHECK_CONNECTION_TOOL = "check_connection";
export interface AiHandOverValue {
    label: string;
    value: string;
    secret: boolean;
    icon: string;
}
export interface AiHandOverStep {
    title: string;
    detail?: string;
    markdown?: string;
    values: AiHandOverValue[];
    file?: string;
    done: boolean;
}
export interface AiHandOverOption {
    id: string;
    label: string;
    icon?: string;
    text: string;
    steps?: AiHandOverStep[];
}
export interface AiHandOver {
    title: string;
    text?: string;
    choice?: {
        question: string;
        icon: string;
        value: string;
        options: AiHandOverOption[];
    };
    steps: AiHandOverStep[];
    waitFor?: 'message' | 'uplink' | 'gateway';
    intervalSeconds?: number;
    test?: AiHandOverTest;
    paste?: {
        label: string;
        icon: string;
        intro: string;
    };
}
export interface AiHandOverTest {
    hint?: string;
    commands: {
        os: 'macos' | 'windows' | 'linux';
        command: string;
    }[];
    sample?: Record<string, unknown>;
    accessToken?: string;
}
export declare function aiHandOverOf(args: unknown): AiHandOver | null;
export interface AiReading {
    key: string;
    value: string;
}
export interface AiConnectionCheck {
    dataArriving: boolean;
    failedStep?: string;
    name?: string;
    note?: string;
    readings: AiReading[];
    keyCount: number;
    gateway: boolean;
    test?: AiTestValue;
    since?: number;
    arrivedAt?: number;
}
export interface AiTestValue {
    at: number;
    readings: AiReading[];
}
export declare const AI_TEST_MARKER = "aiTestValue";
export declare function aiFreshReadings(data: Record<string, Array<{
    ts: number;
    value: unknown;
}>> | null | undefined, since: number): AiTestValue;
export declare function aiTestReadings(values: unknown): AiReading[];
export declare function aiConnectionCheckOf(result: unknown): AiConnectionCheck | null;
export declare const isKitCardTool: (tool: string) => boolean;
export interface AiPlanStep {
    text: string;
    by: 'agent' | 'user';
    needs?: string;
    optional?: boolean;
    makes?: {
        type: string;
        name: string;
    }[];
}
export interface AiPlanProgress {
    done: number[];
    now?: number;
    skipped: number[];
}
export type AiPlanMark = 'todo' | 'now' | 'done' | 'off';
export interface AiPlanStatus {
    marks: AiPlanMark[];
    done: number;
    counted: number;
    now: number;
    finished: boolean;
}
export declare function aiPlanStatus(steps: AiPlanStep[], progress: AiPlanProgress | null): AiPlanStatus;
export declare function aiPlanOf(args: unknown): AiPlanStep[];
export declare function aiPlanProgressOf(args: unknown): AiPlanProgress;
export type AiSeverityWord = (severity: string) => string;
export declare function aiQuestionsOf(args: unknown, word?: AiSeverityWord): AiQuestion[];
export declare function aiSeverityWords(text: string, word?: AiSeverityWord): string;
export interface AiPrompt {
    text: string;
    icon?: string;
}
export declare function aiTurnPrompts(messages: Array<{
    from: string;
    data?: any;
}>): AiPrompt[];
export declare function aiPromptsOf(args: unknown): AiPrompt[];
export declare const alarmUpdateAction: (action: unknown) => string;
export interface AiWordList {
    words: string[];
    commas?: boolean;
}
export declare const aiPartWord: (part: string) => string;
export declare const aiPartTitle: (part: string) => string;
export declare const aiWordList: (words: string[], commas?: boolean) => AiWordList;
export declare const isAiWordList: (value: unknown) => value is AiWordList;
export declare function aiJoinWords(translate: TranslateService, list: AiWordList): string;
export declare function aiThingWord(translate: TranslateService, entityType: string | undefined, fallback: string): string;
export declare function aiActionText(translate: TranslateService, words: AiActionWords, phase: 'run' | 'done'): string;
export declare function aiActionMidText(translate: TranslateService, words: AiActionWords): string | null;
export declare function widgetParts(values: Record<string, any>): string[];
export declare function aiActionWords(tool: string, args: unknown): AiActionWords;
export declare function aiActionDuration(translate: TranslateService, ms: number): string;
export declare function aiWorkClock(ms: number): string;
export type AiEntityPalette = 'device' | 'path' | 'chain' | 'rule' | 'view' | 'people' | 'solution' | 'none';
export interface AiEntityKind {
    icon: string;
    palette: AiEntityPalette;
}
export declare function aiEntityKind(entityType: string, alarmRule?: boolean, groupType?: string | null): AiEntityKind;
