import { NgZone } from '@angular/core';
import { TelemetryWebsocketService } from '@core/ws/telemetry-websocket.service';
import { TelemetrySubscriber } from '@shared/models/telemetry/telemetry.models';
export type AiCreditsLimitType = 'TENANT' | 'POOL';
export interface AiCreditsUpdate {
    count?: number;
    limit?: number;
    state?: string;
}
export declare const watchAiCredits: (telemetryWsService: TelemetryWebsocketService, zone: NgZone, onUpdate: (update: AiCreditsUpdate) => void) => TelemetrySubscriber;
export declare const aiCreditsResetDate: () => Date;
export declare const aiCreditsLimitOf: (error: any) => AiCreditsLimitType | null;
