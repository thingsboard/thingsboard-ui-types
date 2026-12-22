import { DeviceService } from '@core/http/device.service';
import { AiAssistantPanelService } from '@core/services/ai-assistant-panel.service';
import { TranslateService } from '@ngx-translate/core';
import { UserPermissionsService } from '@core/http/user-permissions.service';
import { EntityGroupInfo } from '@shared/models/entity-group.models';
import * as i0 from "@angular/core";
interface GenerateDashboardOptions {
    deviceId: string;
    deviceName?: string;
    keys?: string[];
    beforeCompose?: () => void;
}
interface AllowDashboardGenerateOptions {
    entityGroup?: EntityGroupInfo;
    requireTelemetry?: boolean;
}
export declare class AiDashboardGenerationService {
    private deviceService;
    private panelService;
    private translate;
    private userPermissionsService;
    constructor(deviceService: DeviceService, panelService: AiAssistantPanelService, translate: TranslateService, userPermissionsService: UserPermissionsService);
    askInChat(opts: GenerateDashboardOptions): void;
    isAllowedDashboardGenerate(opts?: AllowDashboardGenerateOptions): boolean;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiDashboardGenerationService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<AiDashboardGenerationService>;
}
export {};
