import { TranslateService } from '@ngx-translate/core';
export interface CodeLanguage {
    lang: string;
    label: string;
    icon: string;
}
export declare function fileLanguage(name: string): CodeLanguage;
export declare function decorateCodeBlocks(root: HTMLElement, translate: TranslateService, copy: (text: string) => boolean): void;
export declare function aiFenceMeta(markdown: string): string;
export interface CodeTab {
    label: string;
    text: string;
    id?: string;
    lang?: string;
}
export interface CodeBlockOptions {
    group?: string;
    label?: string;
    icon?: boolean;
    check?: boolean;
    labelledCopy?: boolean;
    classes?: string;
}
export declare function codeTabGroup(group: string): string | null;
export declare function pickCodeTab(group: string, id: string, from?: HTMLElement): void;
export declare function onCodeTabGroup(group: string, picked: (id: string) => void): () => void;
export declare function codeTabsBlock(tabs: CodeTab[], lang: string, translate: TranslateService, copy: (text: string) => boolean, initial?: number, picked?: (tab: CodeTab) => void, options?: CodeBlockOptions): HTMLElement;
export declare function labelledCodeBlock(text: string, label: string, lang: string, translate: TranslateService, copy: (text: string) => boolean, options?: CodeBlockOptions): HTMLElement;
export declare function valueBlock(label: string, value: string, translate: TranslateService, copy: (text: string) => boolean, ariaLabel?: string): HTMLElement;
export declare function decorateLinkLines(root: HTMLElement, translate: TranslateService, copy: (text: string) => boolean): void;
export declare function commandRow(text: string, windows: boolean, translate: TranslateService, copy: (text: string) => boolean): HTMLElement;
export declare function announceCopied(words: string): void;
export declare function highlightCode(lang: string, text: string): HTMLElement[];
export declare function decorateTables(root: HTMLElement): void;
