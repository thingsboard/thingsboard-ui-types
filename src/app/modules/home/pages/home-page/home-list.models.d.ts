import { TranslateService } from '@ngx-translate/core';
import { NotificationMessage } from '@core/notification/notification.models';
export declare const HOME_LIST_PREVIEW = 5;
export declare const HOME_LIST_SLACK = 2;
export declare const HOME_LIST_LIMIT = 10;
export declare const homeListPageSize: (expanded: boolean) => number;
export declare const homeListFew: (total: number) => boolean;
export declare const homeListShown: (total: number, expanded: boolean) => number;
export declare const homeAgo: (translate: TranslateService, ms: number) => string;
export declare const homeElapsed: (translate: TranslateService, ms: number) => string;
export declare const homeToast: (message: string, undo?: {
    label: string;
    action: () => void;
}) => NotificationMessage;
