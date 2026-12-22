import { MatDialog } from '@angular/material/dialog';
import { Observable } from 'rxjs';
import { AgentAppInstallWizardData, AgentAppInstallWizardResult } from '@home/components/agent/wizard/agent-app-install-wizard.component';
export declare function openAgentAppInstallWizard(dialog: MatDialog, data: AgentAppInstallWizardData): Observable<AgentAppInstallWizardResult>;
