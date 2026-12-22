import { ResourcesService } from '@core/services/resources.service';
import { Converter } from '@shared/models/converter.models';
import { IntegrationType } from '@shared/models/integration.models';
import { ScriptLanguage } from '@shared/models/rule-node.models';
/**
 * The uplink converter ThingsBoard creates for a new integration of this type, as a device package step with
 * "default": true installs it. Null when ThingsBoard has no default converter settings for the type.
 */
export declare const loadDefaultUplinkConverter: (resourcesService: ResourcesService, integrationType: IntegrationType, scriptLang: ScriptLanguage, name: string) => Promise<Partial<Converter> | null>;
