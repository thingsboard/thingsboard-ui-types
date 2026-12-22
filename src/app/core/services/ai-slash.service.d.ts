import * as i0 from "@angular/core";
export interface AiSlashComposer {
    field(): HTMLTextAreaElement | undefined;
    focusEnd(): void;
}
export interface AiSlashOpener {
    canOpen(): boolean;
    open(): void;
}
export declare class AiSlashService {
    private zone;
    private dialog;
    private composers;
    private opener;
    private blocks;
    private listening;
    addComposer(composer: AiSlashComposer): () => void;
    setOpener(opener: AiSlashOpener): () => void;
    block(): () => void;
    private listen;
    private onKeydown;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiSlashService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<AiSlashService>;
}
