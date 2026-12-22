export type CliOs = 'unix' | 'windows';
export type CliAgent = 'claude' | 'antigravity';
export type CliWay = 'terminal' | 'agent';
export type CliBuild = 'sensor' | 'solution' | 'change';
export declare const CLI_OS_GROUP = "cli-os";
export declare const CLI_AGENT_GROUP = "cli-agent";
export declare const CLI_DOCS = "https://thingsboard.io/docs/cli/";
export declare const CLI_INSTALL: Record<CliOs, string>;
export interface CliAgentInfo {
    id: CliAgent;
    name: string;
    run: string;
    restart: string;
    get: string;
    glow: string;
}
export declare const CLI_AGENTS: CliAgentInfo[];
export interface CliBuildInfo {
    id: CliBuild;
    prompt: string;
    link?: string;
}
export declare const CLI_BUILDS: CliBuildInfo[];
export interface CliDocsLink {
    key: string;
    icon: string;
    path: string;
}
export declare const CLI_DOCS_LINKS: CliDocsLink[];
export type CliTermKind = 'you' | 'pick' | 'tool' | 'out' | 'say' | 'ok' | 'ask' | 'done';
export interface CliTermRow {
    kind: CliTermKind;
    text?: string;
    tool?: string;
    arg?: string;
    ms?: number;
    options?: string[];
    seconds?: number;
}
export interface CliTermSession {
    tab: string;
    banner?: boolean;
    intro?: CliTermRow[];
    rows: CliTermRow[];
}
export declare const CLI_VERSION = "thingsboard-cli 4.4.0.2.post1";
export declare const CLI_ART: string;
export declare const CLI_TERM_WAIT: Record<string, number>;
export declare const CLI_TERM_HOLD = 6000;
export declare const CLI_TERM_SESSIONS: CliTermSession[];
export declare function cliOs(): CliOs;
export declare function asciiGlobe(rows: number, cols: number, cx: number, cy: number, radius: number): string;
