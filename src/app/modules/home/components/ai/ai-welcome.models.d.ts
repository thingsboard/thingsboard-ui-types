import { TranslateService } from '@ngx-translate/core';
import { AiAssistantPanelConfig, AiAssistantPromptExample, AiChatView } from '@shared/models/ai-chat.models';
export type AiWelcomePlace = 'dashboard' | 'list' | 'page';
export interface AiWelcome {
    place: AiWelcomePlace;
    title?: string;
    line?: string;
    examples: AiAssistantPromptExample[];
    suggestion: string | null;
}
export declare function aiWelcome(view: AiChatView | undefined, name: string | null, config: AiAssistantPanelConfig | null, translate: TranslateService): AiWelcome;
