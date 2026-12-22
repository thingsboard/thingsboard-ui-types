import { Observable } from 'rxjs';
import { EntityId } from '@shared/models/id/entity-id';
import { MpItemVersionView } from '@shared/models/iot-hub/iot-hub-version.models';
import { AiRecordRef, AiRecordView } from '@home/components/ai/ai-record.models';
import * as i0 from "@angular/core";
export interface AiRecordLoadOptions {
    image?: boolean;
}
export declare class AiRecordLoaderService {
    private entityService;
    private calculatedFieldsService;
    private notificationService;
    private deviceService;
    private deviceProfileService;
    private dashboardService;
    private alarmService;
    private attributeService;
    private userService;
    private iotHubApi;
    private translate;
    private http;
    private reportTemplateService;
    loadAll(refs: AiRecordRef[], options?: AiRecordLoadOptions): Observable<AiRecordView[]>;
    load(ref: AiRecordRef, options?: AiRecordLoadOptions): Observable<AiRecordView | null>;
    hub(versionId: string): Observable<AiRecordView | null>;
    hubView(item: MpItemVersionView): AiRecordView;
    entity(entity: EntityId, options?: AiRecordLoadOptions): Observable<AiRecordView | null>;
    private device;
    private deviceState;
    private alarm;
    private hubImage;
    private simple;
    private onTarget;
    private meta;
    private typeLabel;
    private locale;
    private time;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiRecordLoaderService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<AiRecordLoaderService>;
}
