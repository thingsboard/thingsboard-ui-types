import { aiFileName } from '@home/components/ai/ai-file.models';
import { EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Observable } from 'rxjs';
import { AiResourceInfo } from '@shared/models/ai-chat.models';
import { AiResourceService } from '@core/http/ai-resource.service';
import { TranslateService } from '@ngx-translate/core';
import * as i0 from "@angular/core";
interface AiAttachmentItem {
    resource: AiResourceInfo;
    image: boolean;
    icon: string;
    extension: string;
    url$?: Observable<string | null>;
}
export declare class AiAttachmentsComponent implements OnChanges {
    private aiResourceService;
    private dialog;
    private translateService;
    readonly fileName: typeof aiFileName;
    resources: AiResourceInfo[];
    resourceError: EventEmitter<any>;
    shown: AiAttachmentItem[];
    factOf(item: AiAttachmentItem): string | null;
    constructor(aiResourceService: AiResourceService, dialog: MatDialog, translateService: TranslateService);
    ngOnChanges(changes: SimpleChanges): void;
    open(item: AiAttachmentItem): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiAttachmentsComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AiAttachmentsComponent, "tb-ai-attachments", never, { "resources": { "alias": "resources"; "required": false; }; }, { "resourceError": "resourceError"; }, never, never, false, never>;
}
export {};
