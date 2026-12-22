import { EntityId } from '@shared/models/id/entity-id';
import { AgentApplication, AgentAppEvent, AgentApplicationType, AgentInfo, AgentApplicationInfo } from '@shared/models/agent.models';
export interface AgentAppInstallWizardData {
    agentId?: string;
    agent?: AgentInfo | null;
    mode?: 'install' | 'update' | 'upgrade';
    application?: AgentApplicationInfo;
    lockedType?: AgentApplicationType;
    lockedRelatedEntity?: EntityId;
    navigateToAgentOnFinish?: boolean;
    selectAgent?: boolean;
    showBack?: boolean;
}
export interface AgentAppUpgradeResult {
    profileOnly: true;
}
export type AgentAppInstallWizardResult = AgentAppEvent | AgentAppUpgradeResult | null;
export declare function isAgentAppUpgradeResult(result: AgentAppInstallWizardResult): result is AgentAppUpgradeResult;
export interface AgentAppWizardFinish {
    event: AgentAppEvent | null;
    application?: AgentApplication | null;
    closeOnly?: boolean;
}
export type AgentAppInstallStepKey = 'agent' | 'type' | 'config' | 'summary' | 'deploy';
export declare const AGENT_APP_INSTALL_STEP_LABELS: Record<AgentAppInstallStepKey, string>;
export type AgentAppUpgradeStepKey = 'profile' | 'config' | 'summary';
export declare const AGENT_APP_UPGRADE_STEP_LABELS: Record<AgentAppUpgradeStepKey, string>;
export type AgentAppProfileStepKey = 'type' | 'config' | 'save';
export declare const AGENT_APP_PROFILE_STEP_LABELS: Record<AgentAppProfileStepKey, string>;
export interface AgentTypeCard {
    type: AgentApplicationType;
    icon: string;
    labelKey: string;
    descKey: string;
}
