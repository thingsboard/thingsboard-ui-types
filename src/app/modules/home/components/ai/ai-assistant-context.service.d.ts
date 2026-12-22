import { AiChatClientContext } from '@shared/models/ai-chat.models';
import * as i0 from "@angular/core";
export declare class AiAssistantContextService {
    private panelService;
    private translate;
    private utils;
    private router;
    private pageTitle;
    readonly pagePath: import("@angular/core").Signal<string>;
    readonly clientContext: import("@angular/core").Signal<AiChatClientContext>;
    readonly welcome: import("@angular/core").Signal<import("@home/components/ai/ai-welcome.models").AiWelcome>;
    private crumbLabel;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiAssistantContextService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<AiAssistantContextService>;
}
