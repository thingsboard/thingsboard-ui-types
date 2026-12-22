export interface CliTerm {
    element: HTMLElement;
    destroy: () => void;
}
export declare function cliTerm(say: (key: string, params?: Record<string, unknown>) => string): CliTerm;
