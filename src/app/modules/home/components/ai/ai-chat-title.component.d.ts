import { EventEmitter } from '@angular/core';
import { ChatLevel } from '@shared/models/ai-chat.models';
import * as i0 from "@angular/core";
export declare class AiChatTitleComponent {
    title: import("@angular/core").InputSignal<string>;
    placeholder: import("@angular/core").InputSignal<string>;
    level: import("@angular/core").InputSignal<ChatLevel>;
    statusTip: import("@angular/core").InputSignal<string>;
    renamable: import("@angular/core").InputSignal<boolean>;
    compact: import("@angular/core").InputSignal<boolean>;
    renamed: EventEmitter<string>;
    private host;
    renaming: import("@angular/core").WritableSignal<boolean>;
    nameClipped: import("@angular/core").WritableSignal<boolean>;
    constructor();
    measure(): void;
    startRename(): void;
    cancelRename(): void;
    onRenameKeydown(event: KeyboardEvent): void;
    finishRename(value: string): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiChatTitleComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AiChatTitleComponent, "tb-ai-chat-title", never, { "title": { "alias": "title"; "required": false; "isSignal": true; }; "placeholder": { "alias": "placeholder"; "required": false; "isSignal": true; }; "level": { "alias": "level"; "required": false; "isSignal": true; }; "statusTip": { "alias": "statusTip"; "required": false; "isSignal": true; }; "renamable": { "alias": "renamable"; "required": false; "isSignal": true; }; "compact": { "alias": "compact"; "required": false; "isSignal": true; }; }, { "renamed": "renamed"; }, never, never, false, never>;
}
