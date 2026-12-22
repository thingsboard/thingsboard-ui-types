import { WritableSignal } from '@angular/core';
import { Observable } from 'rxjs';
import { AnswerRatingEvent, AnswerReportEvent } from '@home/components/ai/ai-chat-messages.component';
import { AnswerFeedback, AnswerRating } from '@shared/models/ai-chat.models';
export interface AiLogScrollState {
    scrolled: WritableSignal<boolean>;
    atEnd: WritableSignal<boolean>;
    newTurns: WritableSignal<number>;
}
export declare function aiTrackLogScroll(area: HTMLElement, state: AiLogScrollState, reachedEnd: () => void): void;
export interface AiAnswerFeedback {
    patch: (patch: {
        rating?: Exclude<AnswerRating, 'NONE'>;
        reported?: boolean;
    }) => void;
    send: (feedback: Omit<AnswerFeedback, 'answer'>) => Observable<void>;
    failed: () => void;
}
export declare function aiRateAnswer(event: AnswerRatingEvent, before: Exclude<AnswerRating, 'NONE'> | undefined, feedback: AiAnswerFeedback): void;
export declare function aiReportAnswer(event: AnswerReportEvent, feedback: AiAnswerFeedback, reported: () => void): void;
