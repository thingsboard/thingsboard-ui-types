import { ChatLevel } from '@shared/models/ai-chat.models';
import { AiChatsService } from '@core/services/ai-chats.service';
import * as i0 from "@angular/core";
interface WaitingItem {
    id: string;
    title: string;
    level: ChatLevel;
    tip: string;
    updatedTime?: number;
    recency: number;
    queryParams: {
        chatId?: string;
        solutionId?: string;
    };
}
export declare class WaitingAIChatsHomeComponent {
    readonly chats: AiChatsService;
    private readonly translate;
    private readonly now;
    private readonly solutions;
    readonly resolved: import("@angular/core").Signal<boolean>;
    readonly waiting: import("@angular/core").Signal<WaitingItem[]>;
    readonly shown: import("@angular/core").Signal<WaitingItem[]>;
    private readonly shownKey;
    readonly reserved: number;
    readonly reservedPills: number[];
    constructor();
    elapsedOf(item: WaitingItem): string | null;
    agoOf(item: WaitingItem): string;
    private readShown;
    private writeShown;
    static ɵfac: i0.ɵɵFactoryDeclaration<WaitingAIChatsHomeComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<WaitingAIChatsHomeComponent, "tb-waiting-ai-chats-home", never, {}, {}, never, never, false, never>;
}
export {};
