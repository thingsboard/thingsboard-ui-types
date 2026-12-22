export interface SceneContext {
    t: (key: string, params?: Record<string, unknown>) => string;
    locale: string;
    still: boolean;
    mic?: boolean;
}
export interface CoverWords {
    pill: string;
    news: string;
    title: string;
}
export declare const WELCOME_CARDS = 5;
export declare function buildScene(n: number, ctx: SceneContext, words: CoverWords): HTMLElement;
