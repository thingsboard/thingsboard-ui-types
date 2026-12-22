import { RequestConfig } from '@core/http/http-utils';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { ApprovalResult, ChatConfiguration, ChatUpdate, ChatEvent, ChatInfo, SendChatMessageRequest, ToolApprovalResult } from '@shared/models/ai-chat.models';
import { ChatMessage } from '@shared/models/solution-creator.models';
import * as i0 from "@angular/core";
export declare class AiChatService {
    private http;
    constructor(http: HttpClient);
    listChats(config?: RequestConfig): Observable<Array<ChatInfo>>;
    listChatStatuses(config?: RequestConfig): Observable<Array<ChatInfo>>;
    createChat(chat: ChatConfiguration, config?: RequestConfig): Observable<string>;
    updatedChat(chatId: string, chat: ChatUpdate, config?: RequestConfig): Observable<void>;
    deleteChat(chatId: string, config?: RequestConfig): Observable<void>;
    getChatMessages(chatId: string, config?: RequestConfig): Observable<Array<ChatMessage>>;
    resolveToolApproval(result: ApprovalResult, config?: RequestConfig): Observable<ToolApprovalResult>;
    sendChatMessage(chatId: string, request: SendChatMessageRequest, config?: RequestConfig): Observable<ChatEvent>;
    stopChat(chatId: string, config?: RequestConfig): Observable<void>;
    stopWait(chatId: string, config?: RequestConfig): Observable<void>;
    /**
     * Follows the reply still running in the chat: a 'turnResumed' event, every event of the reply so far, then the
     * live ones. Completes with no events when nothing is running.
     */
    resumeChat(chatId: string, config?: RequestConfig): Observable<ChatEvent>;
    private streamEvents;
    private parseEventStrings;
    private parseSingleEvent;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiChatService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<AiChatService>;
}
