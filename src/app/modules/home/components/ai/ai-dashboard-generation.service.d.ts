import { AiNoTelemetryModalData } from '@home/components/ai/ai-no-telemetry-modal.component';
import { EntityService } from '@core/http/entity.service';
import { DeviceService } from '@core/http/device.service';
import { AiAssistantPanelService } from '@core/services/ai-assistant-panel.service';
import { MatDialog } from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';
import { UserPermissionsService } from '@core/http/user-permissions.service';
import { EntityGroupInfo } from '@shared/models/entity-group.models';
import * as i0 from "@angular/core";
interface GenerateDashboardOptions {
    deviceId: string;
    deviceName?: string;
    keys?: string[];
    checkTelemetry?: boolean;
    noTelemetry?: AiNoTelemetryModalData;
    beforeCompose?: () => void;
}
interface AllowDashboardGenerateOptions {
    entityGroup?: EntityGroupInfo;
    requireTelemetry?: boolean;
}
export declare class AiDashboardGenerationService {
    private entityService;
    private deviceService;
    private dialog;
    private panelService;
    private translate;
    private userPermissionsService;
    constructor(entityService: EntityService, deviceService: DeviceService, dialog: MatDialog, panelService: AiAssistantPanelService, translate: TranslateService, userPermissionsService: UserPermissionsService);
    askInChat(opts: GenerateDashboardOptions): void;
    openNoTelemetryModal(data: AiNoTelemetryModalData): void;
    isAllowedDashboardGenerate(opts?: AllowDashboardGenerateOptions): boolean;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiDashboardGenerationService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<AiDashboardGenerationService>;
}
export {};
