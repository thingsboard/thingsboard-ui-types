import { AiFile } from '@home/components/ai/ai-file.models';
export interface AiReference {
    name: string;
    entityType: string;
    id: string;
}
export declare function decorateReferences(root: HTMLElement, references: AiReference[] | undefined): void;
export declare function aiIconElement(name: string, className: string): HTMLElement;
export declare function chipChevron(): HTMLElement;
export declare function decorateLinks(root: HTMLElement, newTab: string): void;
export declare function decorateSeverities(root: HTMLElement, label: (severity: string) => string): void;
export declare function decorateHints(root: HTMLElement): void;
export declare function decorateValues(root: HTMLElement, readings: Array<{
    key: string;
    values: string[];
}> | undefined): void;
export declare function decorateFileChips(root: HTMLElement, files: ReadonlyMap<string, AiFile>, shown: string | null): void;
