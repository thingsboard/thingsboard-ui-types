import { AiAssistantPanelConfig, AiAssistantViewType } from '@shared/models/ai-chat.models';
import { EntityId } from '@shared/models/id/entity-id';
import { HeaderActionDescriptor } from '@home/models/entity/entities-table-config.models';
import * as i0 from "@angular/core";
export declare class AiAssistantConfigService {
    private userPermissionsService;
    private translate;
    configureAction(onAction: ($event: MouseEvent) => void): HeaderActionDescriptor[];
    tableConfig(listView: AiAssistantViewType, entityView?: AiAssistantViewType, listEntityId?: EntityId): AiAssistantPanelConfig | null;
    static ɵfac: i0.ɵɵFactoryDeclaration<AiAssistantConfigService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<AiAssistantConfigService>;
}
