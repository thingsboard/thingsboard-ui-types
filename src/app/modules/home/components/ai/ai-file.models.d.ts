import { AiResourceInfo } from '@shared/models/ai-chat.models';
export declare const WRITE_FILE_TOOL = "write_file";
export declare const CREATE_FILE_TOOL = "create_file";
export declare const FILE_MAKING_TOOLS: Set<string>;
export interface AiMadeFile {
    executionId: string;
    resource: AiResourceInfo;
    label: string;
    icon: string;
    size: string;
    preview: 'image' | null;
    download: boolean;
}
export declare function aiMadeFileOf(executionId: string, result: unknown): AiMadeFile | null;
export interface AiFile {
    executionId: string;
    name: string;
    content: string;
    summary?: string;
    lang: string;
    label: string;
    icon: string;
    lines: number;
    size: string;
    markdown: boolean;
    image: boolean;
    previewed: boolean;
    edited: boolean;
}
export interface AiFileName {
    base: string;
    ext: string;
}
export declare function aiFileName(name: string): AiFileName;
export declare function aiFileMark(file: AiFile): string;
export declare function aiFileDraftKey(executionId: string): string;
export declare function aiImageSrc(file: AiFile): string;
export declare function downloadAiFile(file: AiFile): void;
export declare function downloadAiFileAsPng(file: AiFile): Promise<void>;
export declare function aiFileOf(executionId: string, args: unknown, edited?: boolean): AiFile | null;
